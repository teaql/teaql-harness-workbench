/** App-owned module manifests: registered by trusted startup, never request JSON. */
export const ROLE_IDS = { OWNER: '1001', ADMIN: '1002', DEVELOPER: '1003', FINANCE: '1004' } as const;
export type Role = keyof typeof ROLE_IDS;
export type MemberRole = Exclude<Role, 'OWNER'>;
export interface PermissionSpec { code: string; roles: readonly Role[] }
export const IAM_PERMISSIONS: readonly PermissionSpec[] = [
  { code: 'iam.team.read', roles: ['OWNER', 'ADMIN', 'DEVELOPER', 'FINANCE'] },
  { code: 'iam.team.settings.manage', roles: ['OWNER', 'ADMIN'] },
  { code: 'iam.members.read', roles: ['OWNER', 'ADMIN'] },
  { code: 'iam.members.manage', roles: ['OWNER', 'ADMIN'] },
  { code: 'iam.roles.assign', roles: ['OWNER', 'ADMIN'] },
  { code: 'iam.owner.transfer', roles: ['OWNER'] },
  { code: 'iam.audit.read', roles: ['OWNER', 'ADMIN'] },
];
/** Example optional modules; IAM imports neither module's domain entities. */
export const BILLING_PERMISSIONS: readonly PermissionSpec[] = [
  { code: 'billing.subscription.manage', roles: ['OWNER', 'FINANCE'] },
  { code: 'billing.transactions.read', roles: ['OWNER', 'FINANCE'] },
];
export const DEVELOPER_PERMISSIONS: readonly PermissionSpec[] = [
  { code: 'developer.requests.execute', roles: ['OWNER', 'ADMIN', 'DEVELOPER'] },
];
export class IamError extends Error {
  constructor(readonly status: 400 | 401 | 403 | 404 | 409 | 502 | 503, readonly code: string) { super(code); }
}
export function isIamId(value: unknown): value is string {
  return typeof value === 'string' && /^[1-9][0-9]{0,29}$/.test(value);
}

export function iamId(value: unknown): string {
  if (!isIamId(value)) throw new IamError(400, 'INVALID_RESOURCE_ID');
  return value;
}

export function referenceId(value: unknown): string {
  if (value !== null && typeof value === 'object' && 'id' in value) return String(value.id);
  return String(value);
}
export function memberRoles(value: unknown): MemberRole[] {
  if (!Array.isArray(value) || !value.length || value.length > 3 || value.some(role =>
    !['ADMIN', 'DEVELOPER', 'FINANCE'].includes(role))) throw new IamError(400, 'INVALID_ROLES');
  if (new Set(value).size !== value.length) throw new IamError(400, 'DUPLICATE_ROLES');
  return value as MemberRole[];
}
