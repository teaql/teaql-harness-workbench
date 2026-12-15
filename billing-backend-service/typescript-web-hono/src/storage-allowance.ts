import { BillingError } from './billing-contracts';
import { BillingService } from './billing-service';
import { E } from './generated/E';
import { Q } from './generated/Q';
import { StoredAsset } from './generated/models/StoredAsset';
import { UserContext } from './teaql-ts';
import { confirmPaidUsageOpen, persistedUnits, planAllowance, readStorageAccount, stableUsageKey } from './usage-accounting';
import { units, UsagePolicy } from './usage-policy';

export type ContentKind = 'MODEL' | 'DERIVED' | 'VERSION';
const dayMs = 24 * 60 * 60 * 1000;

function assetView(asset: StoredAsset) {
  const selected = E.storedAsset(asset);
  const recovery = selected.recoverUntil().eval();
  const state = selected.retentionState().eval();
  if (state !== 'ACTIVE' && state !== 'RECOVERABLE' && state !== 'CLEARED') {
    throw new BillingError(503, 'INVALID_STORAGE_LEDGER');
  }
  if (state === 'RECOVERABLE' && (typeof recovery !== 'string' || !Number.isFinite(Date.parse(recovery)))) {
    throw new BillingError(503, 'INVALID_STORAGE_LEDGER');
  }
  return {
    objectKey: selected.objectKey().eval(),
    contentKind: selected.contentKind().eval(),
    bytes: persistedUnits(selected.byteCount().eval()),
    state,
    recoverUntil: state === 'RECOVERABLE' ? recovery : null,
  };
}

function readAsset(context: UserContext, accountId: string, key: string) {
  return Q.storedAssets().filterByStorageAccount(accountId).withObjectKeyIs(key).limit(1)
    .comment('Load stored asset accounting').purpose('Check content ownership and lifecycle without retrieving its contents')
    .executeForOne(context);
}

/** Server-side accounting for an immutable, measured object. Payload storage remains with the product adapter. */
export class StorageAllowanceService {
  constructor(readonly billing: BillingService, readonly policy: UsagePolicy) {}

  async register(request: Request, organization: string, objectKey: string, kind: ContentKind, byteCount: number) {
    const actor = await this.billing.authorize(request, organization, 'developer.requests.execute');
    if (!stableUsageKey(objectKey) || !['MODEL','DERIVED','VERSION'].includes(kind) || !units(byteCount, 1)) {
      throw new BillingError(400, 'INVALID_STORAGE_REGISTRATION');
    }
    return this.billing.runtime.context(actor.userId).transaction(async context => {
      let account = await readStorageAccount(context, organization);
      const existing = account ? await readAsset(context, String(account.id), objectKey) : undefined;
      if (existing) {
        const view = assetView(existing);
        if (view.state !== 'ACTIVE' || view.bytes !== byteCount || view.contentKind !== kind) {
          throw new BillingError(409, 'STORAGE_OBJECT_CONFLICT');
        }
        return view;
      }
      const allowance = await planAllowance(context, this.billing, this.policy, organization);
      await confirmPaidUsageOpen(context, allowance);
      const { limit } = allowance;
      const occupied = account ? persistedUnits(E.storageAccount(account).occupiedBytes().eval()) : 0;
      if (byteCount > limit.storageBytes - occupied) throw new BillingError(409, 'STORAGE_LIMIT_REACHED');
      if (!account) {
        account = await Q.storageAccounts().comment('Initialize Organization storage accounting')
          .purpose('Track persistent bytes independently from monthly usage').newEntity(context);
        account.updateBillingPlatform('1');
        account.updateIamTeamKey(organization);
      }
      account.updateOccupiedBytes(occupied + byteCount);
      await account.auditAs('Reserve immutable content bytes, including model versions').save(context);
      const asset = await Q.storedAssets().comment('Register one counted object')
        .purpose('Bind measured content bytes to its Organization storage allowance').newEntity(context);
      asset.updateStorageAccount(String(account.id));
      asset.updateBillingPlatform('1');
      asset.updateObjectKey(objectKey);
      asset.updateContentKind(kind);
      asset.updateByteCount(byteCount);
      asset.updateRetentionState('ACTIVE');
      await asset.auditAs('Register stored content metadata without copying content').save(context);
      return assetView(asset);
    });
  }

  private async withAsset<T>(request: Request, organization: string, key: string,
    action: (context: UserContext, asset: StoredAsset, accountId: string, occupied: number) => Promise<T>) {
    const actor = await this.billing.authorize(request, organization, 'developer.requests.execute');
    if (!stableUsageKey(key)) throw new BillingError(400, 'INVALID_STORAGE_OBJECT');
    return this.billing.runtime.context(actor.userId).transaction(async context => {
      const account = await readStorageAccount(context, organization);
      const asset = account ? await readAsset(context, String(account.id), key) : undefined;
      if (!account || !asset) throw new BillingError(404, 'STORAGE_OBJECT_NOT_FOUND');
      return action(context, asset, String(account.id), persistedUnits(E.storageAccount(account).occupiedBytes().eval()));
    });
  }

  /** Unaffected by a downgrade or an exhausted storage allowance. */
  inspect(request: Request, organization: string, key: string) {
    return this.withAsset(request, organization, key, async (_context, asset) => assetView(asset));
  }

  delete(request: Request, organization: string, key: string, recoveryDays = 30) {
    if (!units(recoveryDays) || recoveryDays > 90) throw new BillingError(400, 'INVALID_RECOVERY_DAYS');
    return this.withAsset(request, organization, key, async (context, asset) => {
      const previous = assetView(asset);
      if (previous.state !== 'ACTIVE') return previous;
      asset.updateRetentionState('RECOVERABLE');
      asset.updateRecoverUntil(new Date(this.billing.now() + recoveryDays * dayMs).toISOString());
      await asset.auditAs('Record the recovery deadline without releasing retained bytes').save(context);
      return assetView(asset);
    });
  }

  restore(request: Request, organization: string, key: string) {
    return this.withAsset(request, organization, key, async (context, asset) => {
      const previous = assetView(asset);
      if (previous.state === 'ACTIVE') return previous;
      if (previous.state !== 'RECOVERABLE' || !previous.recoverUntil || this.billing.now() >= Date.parse(previous.recoverUntil)) {
        throw new BillingError(409, 'STORAGE_RECOVERY_EXPIRED');
      }
      asset.updateRetentionState('ACTIVE');
      await asset.auditAs('Restore still-counted bytes without a new allocation').save(context);
      return assetView(asset);
    });
  }

  /** The trusted storage adapter calls this after permanently removing the payload. */
  confirmCleared(request: Request, organization: string, key: string) {
    return this.withAsset(request, organization, key, async (context, asset, accountId, occupied) => {
      const previous = assetView(asset);
      if (previous.state === 'CLEARED') return previous;
      if (previous.state !== 'RECOVERABLE' || !previous.recoverUntil || this.billing.now() < Date.parse(previous.recoverUntil)) {
        throw new BillingError(409, 'STORAGE_RECOVERY_ACTIVE');
      }
      const account = await readStorageAccount(context, organization);
      if (!account || String(account.id) !== accountId || occupied < previous.bytes) {
        throw new BillingError(503, 'INVALID_STORAGE_LEDGER');
      }
      account.updateOccupiedBytes(occupied - previous.bytes);
      await account.auditAs('Release bytes only after the recoverable content was permanently cleared').save(context);
      asset.updateRetentionState('CLEARED');
      await asset.auditAs('Record idempotent permanent clearing of the counted object').save(context);
      return assetView(asset);
    });
  }
}
