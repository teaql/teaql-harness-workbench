import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { Q } from './generated/Q';
import { appendAuthenticationEvent, AuthenticationMethod } from './authentication-events';
import { IamService } from './iam-service';
import { IamError, isIamId, referenceId } from './iam-policy';
import { IamRuntime } from './iam-runtime';
const random = () => randomBytes(32).toString('base64url');
export const digest = (kind: string, value: string) => createHash('sha256').update(`${kind}\0${value}`).digest('hex');
export const challenge = (value: string) => createHash('sha256').update(value).digest('base64url');
export const csrfToken = (token: string) => digest('csrf', token);
export function equal(left: string, right: string): boolean {
  const a = Buffer.from(left); const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}
function loginReturnPath(value: unknown): string | undefined {
  if (value === undefined) return undefined;
  if (value === '/?view=invitation') return value;
  if (typeof value !== 'string' || value.length > 85) throw new IamError(400, 'INVALID_RETURN_PATH');
  const match = /^\/\?organization=([0-9]+)&transfer=([0-9]+)$/.exec(value);
  if (!match || match[0] !== value || !isIamId(match[1]) || !isIamId(match[2])) {
    throw new IamError(400, 'INVALID_RETURN_PATH');
  }
  return value;
}

export class SessionService extends IamService {
  // Optional secondary GitHub addresses are never persisted or returned to the browser.
  // A fresh sign-in can renew this short, session-bound proof after a restart.
  private readonly aliases = new Map<string, { until: number; digests: Set<string> }>();
  constructor(runtime: IamRuntime, private readonly now: () => number = Date.now) { super(runtime); }
  async beginFlow(requestedReturnPath?: unknown) {
    const returnTo = loginReturnPath(requestedReturnPath);
    const state = random();
    const verifier = random();
    const cookieParts = [random(), verifier];
    if (returnTo) cookieParts.push(Buffer.from(returnTo, 'utf8').toString('base64url'));
    // The stored browser digest covers the full cookie, including the optional destination.
    const browser = cookieParts.join('.');
    await this.runtime.context().transaction(async tx => {
      const flow = await Q.oauthFlows().comment('Initialize browser-bound OAuth flow')
        .purpose('Prevent login CSRF and authorization-code replay').newEntity(tx);
      flow.updateIamPlatform('1'); flow.updateStateDigest(digest('state', state));
      flow.updateBrowserDigest(digest('browser', browser)); flow.updateProofChallenge(challenge(verifier));
      flow.updateExpiresAt(new Date(this.now() + 600000).toISOString()); flow.updateConsumedFlag(false);
      await flow.auditAs('Start browser-bound GitHub login').save(tx);
      await appendAuthenticationEvent(tx, 'LOGIN_STARTED');
    });
    return { state, browser, challenge: challenge(verifier) };
  }
  async consumeFlow(state: string, browser: string) {
    const cookie = /^[\w-]{43}\.([\w-]{43})(?:\.([\w-]{1,114}))?$/.exec(browser);
    if (!/^[\w-]{43}$/.test(state) || !cookie || cookie[0] !== browser) throw new IamError(400, 'INVALID_OAUTH_FLOW');
    const [, verifier, encodedReturnTo] = cookie;
    return this.runtime.context().transaction(async tx => {
      const rows = await Q.oauthFlows().withStateDigestIs(digest('state', state)).limit(2)
        .comment('Load one-time OAuth state').purpose('Validate browser binding before token exchange').executeForList(tx);
      const flow = rows[0];
      if (rows.length !== 1 || flow.consumedFlag || !equal(flow.browserDigest!, digest('browser', browser)) ||
          !equal(flow.proofChallenge!, challenge(verifier)) || !(Date.parse(flow.expiresAt!) > this.now())) {
        throw new IamError(400, 'INVALID_OAUTH_FLOW');
      }
      const returnTo = encodedReturnTo ? loginReturnPath(Buffer.from(encodedReturnTo, 'base64url').toString('utf8')) : undefined;
      flow.updateConsumedFlag(true);
      await flow.auditAs('Consume OAuth flow once before GitHub exchange').save(tx);
      return { verifier, returnTo };
    });
  }
  async issue(userId: string, seconds: number, previous?: string, method: AuthenticationMethod = 'GITHUB',
    verifiedAliases: readonly string[] = []) {
    const token = random(); const expiresAt = new Date(this.now() + seconds * 1000).toISOString();
    await this.runtime.context(userId).transaction(async tx => {
      await this.activeUser(tx, userId);
      if (previous && /^[\w-]{43}$/.test(previous)) {
        const old = await Q.loginSessions().withSessionDigestIs(digest('session', previous)).limit(1)
          .comment('Find previous browser session').purpose('Rotate session on successful login').executeForOne(tx);
        if (old) { old.updateRevokedFlag(true); await old.auditAs('Rotate browser session at login').save(tx); }
      }
      const session = await Q.loginSessions().comment('Initialize server-managed login session')
        .purpose('Store only digest of an opaque session credential').newEntity(tx);
      session.updateUserAccount(userId); session.updateSessionDigest(digest('session', token));
      session.updateExpiresAt(expiresAt); session.updateRevokedFlag(false);
      await session.auditAs('Issue session after verified GitHub login').save(tx);
      await appendAuthenticationEvent(tx, 'LOGIN_SUCCEEDED', userId, method);
    });
    if (previous) this.aliases.delete(digest('session', previous));
    if (verifiedAliases.length && method === 'GITHUB') {
      for (const [key, entry] of this.aliases) if (entry.until <= this.now()) this.aliases.delete(key);
      if (this.aliases.size >= 1000) this.aliases.delete(this.aliases.keys().next().value!);
      this.aliases.set(digest('session', token), {
        until: this.now() + Math.min(seconds, 600) * 1000,
        digests: new Set(verifiedAliases.map(email => digest(token, email))),
      });
    }
    return { token, expiresAt };
  }
  async authenticate(token: string | undefined) {
    if (!token || !/^[\w-]{43}$/.test(token)) return undefined;
    return this.runtime.context().transaction(async tx => {
      const rows = await Q.loginSessions().withSessionDigestIs(digest('session', token)).limit(2)
        .comment('Resolve opaque session digest').purpose('Authenticate without storing bearer credential').executeForList(tx);
      const session = rows[0];
      if (rows.length !== 1 || session.revokedFlag || !(Date.parse(session.expiresAt!) > this.now())) return undefined;
      const userId = referenceId(session.userAccount);
      try {
        const user = await this.activeUser(tx, userId);
        const proof = this.aliases.get(digest('session', token));
        return { userId, sessionId: String(session.id), expiresAt: session.expiresAt!,
          matchesVerifiedAlias: (email: string) => !!proof && proof.until > this.now() && proof.digests.has(digest(token, email)),
          user: { id: userId, username: user.githubUsername, email: user.verifiedEmail } };
      } catch (error) {
        if (error instanceof IamError && error.code === 'INACTIVE_ACCOUNT') return undefined;
        throw error;
      }
    });
  }
  async revoke(token: string | undefined) {
    if (!token || !/^[\w-]{43}$/.test(token)) return;
    this.aliases.delete(digest('session', token));
    await this.runtime.context().transaction(async tx => {
      const session = await Q.loginSessions().withSessionDigestIs(digest('session', token)).limit(1)
        .comment('Resolve logout session').purpose('Revoke current browser credential server-side').executeForOne(tx);
      if (session && !session.revokedFlag) {
        session.updateRevokedFlag(true); await session.auditAs('Revoke current session at logout').save(tx);
        await appendAuthenticationEvent(tx, 'LOGOUT', referenceId(session.userAccount), 'TEAQL');
      }
    });
  }
}
