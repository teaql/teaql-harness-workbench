import { createHash } from 'node:crypto';
import { BillingError, providerId } from './billing-contracts';

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

// The HTTP adapter authenticates the full original bytes before calling this.
// Only the envelope notification_id belongs to the delivery, not the event.
export function receiptIdentity(event: Record<string, unknown>, raw: string, originalNotification?: string) {
  const { notification_id, ...payload } = event;
  const delivery = notification_id === undefined ? undefined : providerId(notification_id, 'ntf');
  const stable = JSON.stringify(payload, (_, value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
    return Object.fromEntries(Object.keys(value).sort().map(k => [k, value[k]]));
  });
  const digest = 'event-v2:' + sha256(stable);

  function assertSame(stored: unknown) {
    if (stored === digest) return;
    if (typeof stored === 'string' && /^[0-9a-f]{64}$/.test(stored)) {
      // Old receipts hashed the entire delivery. Preserve their evidence and
      // require an exact byte match, optionally restoring the original Paddle ID.
      if (sha256(raw) === stored) return;
      if (originalNotification && delivery && raw.split(delivery).length === 2 &&
          sha256(raw.replace(delivery, originalNotification)) === stored) return;
    }
    throw new BillingError(409, 'EVENT_PAYLOAD_CONFLICT');
  }

  return { digest, assertSame };
}
