import { createHash } from 'node:crypto';
import { Actor, BillingError } from './billing-contracts';
import { BillingService } from './billing-service';
import { E } from './generated/E';
import { Q } from './generated/Q';
import { UsageOperation } from './generated/models/UsageOperation';
import { UserContext } from './teaql-ts';
import { allowanceFor, confirmPaidUsageOpen, persistedUnits, readStorageAccount, readUsageWindow, stableUsageKey } from './usage-accounting';
import { units, UsagePolicy } from './usage-policy';
import { StorageAllowanceService } from './storage-allowance';

export interface UsageCommand {
  readonly operationKey: string;
  readonly kind: 'ASSESS' | 'GENERATE';
  /** Trusted SHA-256 of the selected model revision and processor configuration. */
  readonly workFingerprint: string;
  readonly inputUnits: number;
  readonly maxOutputUnits: number;
}

export type WorkResult<T> =
  | { outcome: 'COMPLETED'; result: T; outputUnits: number }
  | { outcome: 'REJECTED_INPUT' | 'FAILED' };

type OperationStatus = 'RESERVED' | 'CHARGED' | 'RELEASED';
interface UsageReceipt {
  operationKey: string;
  status: OperationStatus;
  resultCode: 'AWAITING_ENGINE' | 'COMPLETED' | 'REJECTED_INPUT' | 'FAILED';
  chargedUnits: number;
}

function weight(input: number, output: number, inputWeight: number, outputWeight: number) {
  const total = BigInt(input) * BigInt(inputWeight) + BigInt(output) * BigInt(outputWeight);
  if (total > BigInt(Number.MAX_SAFE_INTEGER)) throw new BillingError(400, 'INVALID_USAGE_MEASUREMENT');
  return Number(total);
}

function fingerprint(command: UsageCommand) {
  if (!stableUsageKey(command.operationKey) || !['ASSESS', 'GENERATE'].includes(command.kind) ||
      !/^[a-f0-9]{64}$/.test(command.workFingerprint) || !units(command.inputUnits) || !units(command.maxOutputUnits) ||
      (command.inputUnits === 0 && command.maxOutputUnits === 0)) {
    throw new BillingError(400, 'INVALID_USAGE_COMMAND');
  }
  return createHash('sha256').update(JSON.stringify([
    command.kind, command.workFingerprint, command.inputUnits, command.maxOutputUnits,
  ])).digest('hex');
}

function receipt(operation: UsageOperation): UsageReceipt {
  const value = E.usageOperation(operation);
  const operationKey = value.operationKey().eval();
  const status = value.operationStatus().eval();
  const resultCode = value.resultCode().eval();
  const chargedUnits = persistedUnits(value.chargedUnits().eval());
  if (typeof operationKey !== 'string') throw new BillingError(503, 'INVALID_USAGE_LEDGER');
  if (status === 'RESERVED' && resultCode === 'AWAITING_ENGINE' && chargedUnits === 0) {
    return { operationKey, status, resultCode, chargedUnits };
  }
  if (status === 'CHARGED' && resultCode === 'COMPLETED') {
    return { operationKey, status, resultCode, chargedUnits };
  }
  if (status === 'RELEASED' && (resultCode === 'REJECTED_INPUT' || resultCode === 'FAILED') && chargedUnits === 0) {
    return { operationKey, status, resultCode, chargedUnits };
  }
  throw new BillingError(503, 'INVALID_USAGE_LEDGER');
}

function readOperation(context: UserContext, organization: string, operationKey: string) {
  return Q.usageOperations().withIamTeamKeyIs(organization).withOperationKeyIs(operationKey).limit(1)
    .comment('Look up an Organization processing operation').purpose('Deduplicate a trusted assessment or generation request')
    .executeForOne(context);
}

/** Server-side entry point. A trusted processor supplies measurements and enforces its output bound. */
export class UsageService {
  readonly storage: StorageAllowanceService;

  constructor(readonly billing: BillingService, readonly policy: UsagePolicy,
    private readonly fault: (stage: string) => void = () => {}) {
    this.storage = new StorageAllowanceService(billing, policy);
  }

  async view(request: Request, organization: string) {
    const actor = await this.billing.authorize(request, organization, 'developer.requests.execute');
    return this.billing.runtime.context(actor.userId).transaction(async context => {
      const allowance = await allowanceFor(context, this.billing, this.policy, organization);
      const window = await readUsageWindow(context, organization, allowance.window.key);
      const storage = await readStorageAccount(context, organization);
      const usedUnits = window ? persistedUnits(E.usageWindow(window).chargedUnits().eval()) : 0;
      const reservedUnits = window ? persistedUnits(E.usageWindow(window).reservedUnits().eval()) : 0;
      const storageUsedBytes = storage ? persistedUnits(E.storageAccount(storage).occupiedBytes().eval()) : 0;
      return {
        organizationId: organization,
        plan: allowance.plan,
        validUntil: allowance.validUntil,
        environment: 'sandbox' as const,
        allowance: {
          revision: this.policy.revision,
          limitUnits: allowance.limit.units,
          usedUnits,
          reservedUnits,
          remainingUnits: Math.max(0, allowance.limit.units - usedUnits - reservedUnits),
          resetsAt: allowance.window.resetsAt,
          storageLimitBytes: allowance.limit.storageBytes,
          storageUsedBytes,
          storageOverLimit: storageUsedBytes > allowance.limit.storageBytes,
        },
      };
    });
  }

  async execute<T>(
    request: Request,
    organization: string,
    command: UsageCommand,
    processor: (budget: Readonly<Pick<UsageCommand, 'inputUnits' | 'maxOutputUnits'>>) => Promise<WorkResult<T>>,
  ): Promise<{ receipt: UsageReceipt; processed: boolean; result?: T }> {
    const actor = await this.billing.authorize(request, organization, 'developer.requests.execute');
    const { operationKey, kind, workFingerprint, inputUnits, maxOutputUnits } = command;
    const operation = Object.freeze({ operationKey, kind, workFingerprint, inputUnits, maxOutputUnits });
    const identity = fingerprint(operation);
    const reserved = await this.reserve(actor, organization, operation, identity);
    if (!reserved.created) return { receipt: reserved.receipt, processed: false };

    let response: WorkResult<T>;
    try {
      // Assessment diagnostics are COMPLETED. Input rejection, platform failure and
      // malformed processor accounting release the reservation without charging.
      const result = await processor(Object.freeze({ inputUnits, maxOutputUnits }));
      if (result?.outcome === 'COMPLETED' && (!units(result.outputUnits) || result.outputUnits > maxOutputUnits)) {
        response = { outcome: 'FAILED' };
      } else if (result?.outcome === 'COMPLETED' || result?.outcome === 'REJECTED_INPUT' || result?.outcome === 'FAILED') {
        response = result;
      } else {
        response = { outcome: 'FAILED' };
      }
    } catch {
      response = { outcome: 'FAILED' };
    }
    const settled = await this.settle(actor, organization, operation, response);
    const current = await this.billing.authorize(request, organization, 'developer.requests.execute');
    if (current.userId !== actor.userId) throw new BillingError(403, 'FORBIDDEN');
    return response.outcome === 'COMPLETED'
      ? { receipt: settled, processed: true, result: response.result }
      : { receipt: settled, processed: true };
  }

  private reserve(actor: Actor, organization: string, command: UsageCommand, identity: string) {
    return this.billing.runtime.context(actor.userId).transaction(async context => {
      const previous = await readOperation(context, organization, command.operationKey);
      if (previous) {
        if (E.usageOperation(previous).requestFingerprint().eval() !== identity) {
          throw new BillingError(409, 'USAGE_OPERATION_CONFLICT');
        }
        return { created: false, receipt: receipt(previous) };
      }
      const allowance = await allowanceFor(context, this.billing, this.policy, organization);
      await confirmPaidUsageOpen(context, allowance);
      const { limit, window } = allowance;
      const amount = weight(command.inputUnits, command.maxOutputUnits, limit.inputWeight, limit.outputWeight);
      let balance = await readUsageWindow(context, organization, window.key);
      const charged = balance ? persistedUnits(E.usageWindow(balance).chargedUnits().eval()) : 0;
      const reserved = balance ? persistedUnits(E.usageWindow(balance).reservedUnits().eval()) : 0;
      if (amount > limit.units - charged - reserved) throw new BillingError(409, 'USAGE_LIMIT_REACHED');
      if (!balance) {
        balance = await Q.usageWindows().comment('Initialize service-month balance')
          .purpose('Record the immutable month used for metering this Organization').newEntity(context);
        balance.updateBillingPlatform('1');
        balance.updateIamTeamKey(organization);
        balance.updateWindowKey(window.key);
        balance.updatePeriodStart(window.startsAt);
        balance.updatePeriodEnd(window.resetsAt);
        balance.updateChargedUnits(0);
      }
      balance.updateReservedUnits(reserved + amount);
      await balance.auditAs('Reserve weighted allowance before starting processing').save(context);
      this.fault('allowance-reserved');

      const operation = await Q.usageOperations().comment('Initialize metered operation')
        .purpose('Bind a single dispatch and locked rates to the Organization monthly allowance').newEntity(context);
      operation.updateUsageWindow(String(balance.id));
      operation.updateBillingPlatform('1');
      operation.updateIamTeamKey(organization);
      operation.updateOperationKey(command.operationKey);
      operation.updateRequestFingerprint(identity);
      operation.updateOperationKind(command.kind);
      operation.updateOperationStatus('RESERVED');
      operation.updatePolicyRevision(this.policy.revision);
      operation.updateInputWeight(limit.inputWeight);
      operation.updateOutputWeight(limit.outputWeight);
      operation.updateReservedUnits(amount);
      operation.updateChargedUnits(0);
      operation.updateInputUnits(0);
      operation.updateOutputUnits(0);
      operation.updateResultCode('AWAITING_ENGINE');
      await operation.auditAs('Persist idempotent dispatch reservation and rate evidence').save(context);
      return { created: true, receipt: receipt(operation) };
    });
  }

  private settle<T>(actor: Actor, organization: string, command: UsageCommand, response: WorkResult<T>) {
    return this.billing.runtime.context(actor.userId).transaction(async context => {
      const operation = await readOperation(context, organization, command.operationKey);
      if (!operation || receipt(operation).status !== 'RESERVED') throw new BillingError(503, 'USAGE_RESERVATION_MISSING');
      const saved = E.usageOperation(operation);
      const balance = await Q.usageWindows().withIdIs(String(saved.usageWindowId().eval())).withIamTeamKeyIs(organization).limit(1)
        .comment('Load the balance pinned at reservation').purpose('Settle into the original service month even if the clock or plan changed')
        .executeForOne(context);
      if (!balance) throw new BillingError(503, 'USAGE_RESERVATION_MISSING');

      const reservedAmount = persistedUnits(saved.reservedUnits().eval());
      const reservedTotal = persistedUnits(E.usageWindow(balance).reservedUnits().eval());
      const chargedTotal = persistedUnits(E.usageWindow(balance).chargedUnits().eval());
      const charged = response.outcome === 'COMPLETED'
        ? weight(command.inputUnits, response.outputUnits, persistedUnits(saved.inputWeight().eval()), persistedUnits(saved.outputWeight().eval()))
        : 0;
      if (reservedTotal < reservedAmount || charged > reservedAmount || !units(chargedTotal + charged)) {
        throw new BillingError(503, 'INVALID_USAGE_LEDGER');
      }
      balance.updateReservedUnits(reservedTotal - reservedAmount);
      balance.updateChargedUnits(chargedTotal + charged);
      await balance.auditAs('Release the reservation and apply only successful measured usage').save(context);
      this.fault('allowance-settled');
      operation.updateOperationStatus(response.outcome === 'COMPLETED' ? 'CHARGED' : 'RELEASED');
      operation.updateChargedUnits(charged);
      operation.updateInputUnits(response.outcome === 'COMPLETED' ? command.inputUnits : 0);
      operation.updateOutputUnits(response.outcome === 'COMPLETED' ? response.outputUnits : 0);
      operation.updateResultCode(response.outcome);
      await operation.auditAs('Finalize one usage receipt without retaining model inputs or results').save(context);
      return receipt(operation);
    });
  }
}
