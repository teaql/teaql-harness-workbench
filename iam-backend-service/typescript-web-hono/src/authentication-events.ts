import { randomUUID } from 'node:crypto';
import { Q } from './generated/Q';
import { UserContext } from './teaql-ts';
import { IamError } from './iam-policy';
export type AuthenticationMethod = 'GITHUB' | 'LOCAL_DEMO' | 'TEAQL';
export type AuthenticationEventCode = 'LOGIN_STARTED' | 'LOGIN_SUCCEEDED' | 'LOGIN_FAILED' | 'LOGIN_CANCELLED' | 'LOGOUT';
const outcomes = { LOGIN_STARTED: 'PENDING', LOGIN_SUCCEEDED: 'SUCCESS', LOGIN_FAILED: 'FAILURE', LOGIN_CANCELLED: 'CANCELLED', LOGOUT: 'SUCCESS' } as const;
const reasons = ['NONE', 'INVALID_OAUTH_FLOW', 'INVALID_OAUTH_CODE', 'GITHUB_AUTH_FAILED', 'VERIFIED_GITHUB_EMAIL_REQUIRED', 'INACTIVE_ACCOUNT', 'USER_CANCELLED', 'INTERNAL_ERROR'] as const;
export function authenticationFailureReason(error: unknown): string {
  return error instanceof IamError && reasons.some(reason => reason === error.code) ? error.code : 'INTERNAL_ERROR';
}
/** Trusted append only: never accept a payload or arbitrary exception text from HTTP. */
export async function appendAuthenticationEvent(context: UserContext, eventCode: AuthenticationEventCode,
  userId?: string, method: AuthenticationMethod = 'GITHUB', reason = 'NONE') {
  if (!Object.hasOwn(outcomes, eventCode) || !['GITHUB', 'LOCAL_DEMO', 'TEAQL'].includes(method) ||
      !reasons.some(value => value === reason)) throw new IamError(400, 'INVALID_AUTHENTICATION_EVENT');
  const event = await Q.authenticationEvents().comment('Initialize minimal authentication event')
    .purpose('Record server-verified authentication lifecycle without credentials').newEntity(context);
  event.updateIamPlatform('1');
  if (userId) event.updateUserAccount(userId);
  event.updateEventCode(eventCode); event.updateOutcomeCode(outcomes[eventCode]);
  event.updateReasonCode(reason); event.updateAuthenticationMethod(method); event.updateRequestReference(randomUUID());
  await event.auditAs('Append server-controlled authentication event').save(context);
}
