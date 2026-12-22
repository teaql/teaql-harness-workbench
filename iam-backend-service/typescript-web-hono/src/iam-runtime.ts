import { SQLiteTeaQLClient } from 'teaql-ts/sql/sqlite';
import { GENERATED_RUNTIME_MODULE } from './runtime-module';
import { UserContext } from './teaql-ts';
import { Q } from './generated/Q';
import { IAM_PERMISSIONS, PermissionSpec, referenceId, ROLE_IDS } from './iam-policy';

export class IamRuntime {
  readonly dataService: SQLiteTeaQLClient;
  constructor(filename: string, auditSink: (event: Readonly<Record<string, unknown>>) => void = () => {}) {
    this.dataService = new SQLiteTeaQLClient(filename, {});
    this.dataService.install(GENERATED_RUNTIME_MODULE);
    this.dataService.setAuditSink(auditSink);
  }
  context(actor = 'iam-system'): UserContext {
    const context = new UserContext()
      .insertResource('dataService', this.dataService)
      .insertResource('trustedTenant', 'iam-platform-1')
      .insertResource('requestPolicy', { authorize: () => true });
    context.userIdentifier = actor;
    context.withActiveRoot({ entity: 'IamPlatform', id: '1' });
    return context;
  }
  // Only the registered vocabulary is stable. Memberships and grants are read per request.
  private codes = new Map<string, string>();
  permissionCodes(ids: Iterable<string>): string[] {
    return [...new Set(ids)].flatMap(id => this.codes.get(id) ?? []).sort();
  }
  async initialize(optional: readonly PermissionSpec[] = []): Promise<void> {
    const context = this.context();
    const codes = new Map<string, string>();
    await context.ensureSchema();
    await context.transaction(async tx => {
      for (const spec of [...IAM_PERMISSIONS, ...optional]) {
        let permission = await Q.permissionDefinitions().withPermissionCodeIs(spec.code).limit(2)
          .comment('Locate configured permission').purpose('Idempotent trusted module registration').executeForOne(tx);
        if (!permission) {
          permission = await Q.permissionDefinitions().comment('Initialize module permission')
            .purpose('Trusted module registration').newEntity(tx);
          permission.updateIamPlatform('1'); permission.updatePermissionCode(spec.code);
          permission.updateModuleCode(spec.code.split('.')[0]); permission.updateDisplayName(spec.code);
          await permission.auditAs('Register configured module permission').save(tx);
        }
        codes.set(String(permission.id), spec.code);
        for (const role of spec.roles) {
          const mappings = await Q.rolePermissions().filterByRoleDefinition(ROLE_IDS[role]).limit(256)
            .comment('Locate role mappings').purpose('Avoid duplicate bootstrap grants').executeForList(tx);
          if (mappings.length >= 256) throw new Error('Permission registry capacity exceeded');
          if (mappings.some(row => referenceId(row.permissionDefinition) === String(permission!.id))) continue;
          const grant = await Q.rolePermissions().comment('Initialize role mapping')
            .purpose('Trusted module permission registration').newEntity(tx);
          grant.updateRoleDefinition(ROLE_IDS[role]); grant.updatePermissionDefinition(permission.id!);
          await grant.auditAs('Register configured role grant').save(tx);
        }
      }
    });
    this.codes = codes;
  }
  async close(): Promise<void> { await this.dataService.close(); }
}
