import Database from 'better-sqlite3';
import { SQLiteTeaQLClient } from 'teaql-ts/sql/sqlite';
import { UserContext } from './teaql-ts';
import { GENERATED_RUNTIME_MODULE } from './runtime-module';
/** Infrastructure SQL only: no business CRUD outside generated Q/E and audited saves. */
const uniqueness = [
  ['organization_account_data', 'iam_team_key'],
  ['checkout_intent_data', 'correlation_key'],
  ['checkout_intent_data', 'provider_transaction_key'],
  ['subscription_record_data', 'provider_subscription_key'],
  ['organization_entitlement_data', 'organization_account'],
  ['webhook_receipt_data', 'event_key'],
  ['webhook_receipt_data', 'transaction_key'],
  ['cancellation_command_data', 'command_key'],
  ['storage_account_data', 'iam_team_key'],
  ['refund_request_data', 'request_key'],
  ['refund_request_data', 'provider_adjustment_key'],
  ['plan_change_command_data', 'command_key'],
  ['plan_change_command_data', 'provider_transaction_key'],
] as const;
export class BillingRuntime {
  readonly dataService: SQLiteTeaQLClient;
  constructor(readonly filename: string, auditSink: (event: Readonly<Record<string, unknown>>) => void = () => {}) {
    if (filename === ':memory:') throw new Error('Use an owned SQLite file for durable constraints');
    this.dataService = new SQLiteTeaQLClient(filename, {});
    this.dataService.install(GENERATED_RUNTIME_MODULE);
    this.dataService.setAuditSink(auditSink);
  }
  context(actor = 'paddle-webhook'): UserContext {
    const context = new UserContext().insertResource('dataService', this.dataService)
      .insertResource('trustedTenant', 'billing-platform-1')
      .insertResource('requestPolicy', { authorize: () => true });
    context.userIdentifier = actor;
    context.withActiveRoot({ entity: 'BillingPlatform', id: '1' });
    return context;
  }
  async initialize(): Promise<void> {
    await this.context('billing-bootstrap').ensureSchema();
    const db = new Database(this.filename);
    try {
      db.transaction(() => {
        for (const [table, column] of uniqueness) {
          db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS "billing_unique_${table}_${column}" ON "${table}" ("${column}") WHERE version > 0`);
        }
        db.exec('DROP INDEX IF EXISTS billing_unique_subscription_record_data_organization_account');
        db.exec('CREATE INDEX IF NOT EXISTS billing_subscription_by_org ON subscription_record_data (organization_account) WHERE version > 0');
        db.exec('CREATE UNIQUE INDEX IF NOT EXISTS billing_usage_window_identity ON usage_window_data (iam_team_key, window_key) WHERE version > 0');
        db.exec('CREATE UNIQUE INDEX IF NOT EXISTS billing_usage_operation_identity ON usage_operation_data (iam_team_key, operation_key) WHERE version > 0');
        db.exec('CREATE UNIQUE INDEX IF NOT EXISTS billing_stored_asset_identity ON stored_asset_data (storage_account, object_key) WHERE version > 0');
        db.exec('CREATE UNIQUE INDEX IF NOT EXISTS billing_refund_transaction_identity ON refund_request_data (organization_account, transaction_key) WHERE version > 0');
        db.exec("CREATE UNIQUE INDEX IF NOT EXISTS billing_one_active_plan_change ON plan_change_command_data (organization_account, subscription_record) WHERE version > 0 AND change_status IN ('PREPARED','SCHEDULED')");
        db.exec("CREATE UNIQUE INDEX IF NOT EXISTS billing_one_open_checkout ON checkout_intent_data (organization_account) WHERE version > 0 AND checkout_state IN ('1001','1002')");
        db.exec("CREATE UNIQUE INDEX IF NOT EXISTS billing_one_active_cancellation ON cancellation_command_data (operation_key) WHERE version > 0 AND command_state IN ('1001','1002','1003','1005')");
      })();
    } finally { db.close(); }
  }
  async close(): Promise<void> { await this.dataService.close(); }
}
