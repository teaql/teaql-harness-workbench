import { BillingError, Plan } from './billing-contracts';

export interface PlanAllowance {
  readonly units: number;
  readonly storageBytes: number;
  readonly inputWeight: number;
  readonly outputWeight: number;
}

export interface UsagePolicy {
  readonly revision: string;
  readonly plans: Readonly<Partial<Record<Plan, PlanAllowance>>>;
}

const plans = ['FREE', 'PLUS', 'PRO', 'MAX'] as const;
const allowanceKeys = ['units', 'storageBytes', 'inputWeight', 'outputWeight'] as const;

export function units(value: unknown, minimum = 0): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= minimum;
}

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

/** No sample quotas become customer entitlements. The operator must supply a complete revision. */
export function parseUsagePolicy(raw: string | undefined): UsagePolicy | undefined {
  if (raw === undefined) return undefined;
  if (raw.length > 4096) throw new Error('Usage policy is too large');
  const value: unknown = JSON.parse(raw);
  if (!record(value) || Object.keys(value).some(key => key !== 'revision' && key !== 'plans') ||
      typeof value.revision !== 'string' || !/^[A-Za-z0-9._-]{1,64}$/.test(value.revision) ||
      !record(value.plans) || !Object.hasOwn(value.plans, 'FREE') ||
      Object.keys(value.plans).some(plan => !plans.some(allowed => allowed === plan))) {
    throw new Error('Invalid usage policy revision or plans');
  }
  const configured: Partial<Record<Plan, PlanAllowance>> = {};
  for (const plan of plans) {
    if (!Object.hasOwn(value.plans, plan)) continue;
    const limit = value.plans[plan];
    if (!record(limit) || Object.keys(limit).length !== allowanceKeys.length ||
        !units(limit.units) || !units(limit.storageBytes) ||
        !units(limit.inputWeight, 1) || !units(limit.outputWeight, 1)) {
      throw new Error('Invalid allowance for ' + plan);
    }
    configured[plan] = Object.freeze({
      units: limit.units, storageBytes: limit.storageBytes,
      inputWeight: limit.inputWeight, outputWeight: limit.outputWeight,
    });
  }
  return Object.freeze({ revision: value.revision, plans: Object.freeze(configured) });
}

export interface MeterWindow {
  key: string;
  startsAt: string;
  resetsAt: string;
}

function monthStart(year: number, month: number) {
  return new Date(Date.UTC(year, month, 1));
}

function anniversary(anchor: Date, offset: number) {
  const year = anchor.getUTCFullYear();
  const month = anchor.getUTCMonth() + offset;
  const last = new Date(monthStart(year, month + 1).getTime() - 86400000).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(last, anchor.getUTCDate()),
    anchor.getUTCHours(), anchor.getUTCMinutes(), anchor.getUTCSeconds(), anchor.getUTCMilliseconds()));
}

/** Clamp a short month without losing the original UTC day and time in later months. */
export function serviceMonth(plan: Plan, now: number, allowanceAnchor?: string | null): MeterWindow {
  const clock = new Date(now);
  if (!Number.isFinite(clock.getTime()) || clock.getUTCFullYear() < 1970 || clock.getUTCFullYear() > 9998) {
    throw new BillingError(503, 'USAGE_CLOCK_INVALID');
  }
  if (plan === 'FREE') {
    const startsAt = monthStart(clock.getUTCFullYear(), clock.getUTCMonth()).toISOString();
    return { key: 'free:' + startsAt, startsAt, resetsAt: monthStart(clock.getUTCFullYear(), clock.getUTCMonth() + 1).toISOString() };
  }
  const anchor = new Date(allowanceAnchor ?? '');
  if (!Number.isFinite(anchor.getTime()) || anchor.getUTCFullYear() < 1970 || anchor.getTime() > now) {
    throw new BillingError(503, 'USAGE_ANCHOR_RECONCILIATION_REQUIRED');
  }
  let elapsed = (clock.getUTCFullYear() - anchor.getUTCFullYear()) * 12 + clock.getUTCMonth() - anchor.getUTCMonth();
  if (anniversary(anchor, elapsed).getTime() > now) elapsed--;
  const startsAt = anniversary(anchor, elapsed).toISOString();
  return {
    key: 'paid:' + anchor.toISOString() + ':' + startsAt,
    startsAt,
    resetsAt: anniversary(anchor, elapsed + 1).toISOString(),
  };
}
