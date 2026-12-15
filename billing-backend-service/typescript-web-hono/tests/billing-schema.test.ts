import assert from 'node:assert/strict';
import test from 'node:test';
import Database from 'better-sqlite3';
import { Q } from '../src/generated/Q';
import { fixture, prices } from './fixtures';

test('schema allows nullable unbound provider references and enforces one active plan change', async () => {
  const f = await fixture();
  try {
    assert.equal((await f.checkout()).status, 201);
    assert.equal((await f.post(f.event())).status, 200);

    const db = new Database(f.runtime.filename, { readonly: true });
    try {
      for (const [table, column] of [
        ['subscription_record_data', 'provider_closed_flag'],
        ['organization_entitlement_data', 'allowance_anchor'],
        ['stored_asset_data', 'recover_until'],
        ['refund_request_data', 'provider_adjustment_key'],
        ['plan_change_command_data', 'provider_transaction_key'],
      ]) {
        const columns = db.pragma('table_info(' + table + ')') as { name: string; notnull: number; dflt_value: string | null }[];
        const field = columns.find(value => value.name === column);
        assert.equal(field?.notnull, 0, table + '.' + column + ' must support absent legacy data');
        assert.ok(field?.dflt_value == null || field?.dflt_value === 'NULL');
      }
    } finally { db.close(); }

    const first = f.runtime.context('schema-test');
    const account = await f.service.account(first, f.orgA);
    assert.ok(account);
    const subscription = await Q.subscriptionRecords().filterByOrganizationAccount(String(account.id)).limit(1)
      .comment('Load the plan-change test subscription').purpose('Exercise the schema for one real local subscription').executeForOne(first);
    assert.ok(subscription);
    async function persist(key: string, status: 'PREPARED' | 'SCHEDULED' | 'APPLIED') {
      return f.runtime.context('schema-test').transaction(async context => {
        const command = await Q.planChangeCommands().comment('Prepare synthetic plan change row')
          .purpose('Verify database constraints independently of the concurrent request check').newEntity(context);
        command.updateOrganizationAccount(String(account!.id));
        command.updateSubscriptionRecord(String(subscription!.id));
        command.updateActorSubject('schema-test');
        command.updateCommandKey(key);
        command.updateFromPriceKey(prices[0].priceId);
        command.updateTargetPriceKey(prices[1].priceId);
        command.updateEffectiveAt('2026-12-28T10:00:00Z');
        command.updateChangeStatus(status);
        command.updatePaidUntil('2026-12-28T10:00:00Z');
        command.updateExpectedUntil('2026-12-28T10:00:00Z');
        command.updateExpectedAmountMinor(0);
        await command.auditAs('Persist synthetic test state').save(context);
      });
    }

    await persist('schema-history-one', 'APPLIED');
    await persist('schema-history-two', 'APPLIED');
    await persist('schema-active', 'PREPARED');
    await assert.rejects(persist('schema-duplicate', 'SCHEDULED'), /UNIQUE constraint failed/);
    await f.runtime.initialize();
  } finally { await f.cleanup(); }
});
