import { BillingError } from './billing-contracts';

// Anchor every anniversary to the original date, including Jan 29–31.
export function monthlyAnniversary(anchor: number, months: number): number {
  const date = new Date(anchor);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const endOfMonth = new Date(date);
  endOfMonth.setUTCMonth(date.getUTCMonth() + 1, 0);
  date.setUTCDate(Math.min(day, endOfMonth.getUTCDate()));
  return date.getTime();
}

interface RefundPeriod {
  interval: 'month' | 'year';
  paidMinor: number;
  startsAt: string;
  endsAt: string;
  receivedAt: string;
}

/** TeaQL commercial refund preview, before tax. Only the current paid period qualifies. */
export function refundAmount(period: RefundPeriod) {
  const start = Date.parse(period.startsAt);
  const end = Date.parse(period.endsAt);
  const received = Date.parse(period.receivedAt);
  if (![start, end, received].every(Number.isFinite) || received < start || received >= end ||
    !Number.isSafeInteger(period.paidMinor) || period.paidMinor <= 0 || period.paidMinor > 100_000_000) {
    throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
  }
  let completedMonths = 0;
  if (period.interval === 'year') {
    while (completedMonths < 12 && monthlyAnniversary(start, completedMonths + 1) <= received) {
      completedMonths++;
    }
  }
  // Round once at the end, after allocating complete months using the paid annual price.
  const amountMinor = Math.round(period.paidMinor * (12 - completedMonths) / 12);
  if (amountMinor <= 0) throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
  return { amountMinor, completedMonths };
}
