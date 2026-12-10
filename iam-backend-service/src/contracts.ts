/** Application-owned boundary types. Not generated TeaQL entity APIs.
 * Draft only: these declarations implement no authentication or authorization.
 */
export type IamRoleCode = "OWNER" | "ADMIN" | "DEVELOPER" | "FINANCE";
export type AccountState = "ACTIVE" | "SUSPENDED" | "CLOSED";
export type MembershipState = "ACTIVE" | "SUSPENDED" | "REMOVED";
export type AssignableRoleCode = Exclude<IamRoleCode, "OWNER">;

/** Construct only after trusted session/key validation; never trust client input. */
export interface VerifiedPrincipal {
  readonly userId: string;
  readonly authenticationId: string;
}

/** Team membership is resolved server-side, not asserted by a browser. */
export interface AuthorizationRequest {
  readonly principal: VerifiedPrincipal;
  readonly teamId: string;
  readonly permissionCode: string;
  readonly requestId: string;
}

export type AuthorizationDecision =
  | { readonly allowed: true; readonly teamId: string; readonly permissionCode: string }
  | { readonly allowed: false; readonly reason:
      "INACTIVE_ACCOUNT" | "INACTIVE_TEAM" | "NO_ACTIVE_MEMBERSHIP" |
      "UNKNOWN_PERMISSION" | "MISSING_PERMISSION" };

/** Resource-level content grants remain the resource service's responsibility. */
export interface ContentAccessBoundary {
  readonly teamPermission: AuthorizationDecision;
  readonly resourceTeamId: string;
  readonly explicitContentGrantRequired: true;
}
