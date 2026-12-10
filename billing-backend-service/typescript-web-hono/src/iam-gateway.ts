import { Actor, BillingError, IamGateway, Permission, object } from './billing-contracts';
/** IAM remains the only identity/role authority. No trusted x-user-id or role headers. */
export class HttpIamGateway implements IamGateway {
  constructor(readonly origin: string, private readonly transport: typeof fetch = fetch) {
    const url = new URL(origin);
    if (url.origin !== origin || !(url.protocol === 'https:' ||
      (url.protocol === 'http:' && ['127.0.0.1','localhost'].includes(url.hostname)))) throw new Error('Invalid trusted IAM origin');
  }
  private async session(request: Request) {
    const response = await this.transport(this.origin + '/auth/session', {
      headers: { Cookie: request.headers.get('cookie') ?? '' }, signal: AbortSignal.timeout(3000), redirect: 'error',
    });
    if (response.status === 401) return undefined;
    if (!response.ok) throw new BillingError(503, 'IAM_UNAVAILABLE');
    const session = object(await response.json()); const user = object(session.user);
    if (typeof user.id !== 'string' || typeof session.csrfToken !== 'string') throw new BillingError(503, 'INVALID_IAM_RESPONSE');
    return { userId: user.id, csrfToken: session.csrfToken };
  }
  async authenticate(request: Request): Promise<Actor | undefined> {
    const session = await this.session(request);
    return session ? { userId: session.userId } : undefined;
  }
  async allowed(request: Request, actor: Actor, organization: string, permission: Permission): Promise<boolean> {
    const session = await this.session(request);
    if (!session || session.userId !== actor.userId) return false;
    if (!['GET','HEAD'].includes(request.method) &&
      (request.headers.get('origin') !== this.origin || request.headers.get('x-csrf-token') !== session.csrfToken)) {
      throw new BillingError(403, 'INVALID_CSRF_OR_ORIGIN');
    }
    const response = await this.transport(this.origin + '/v1/teams/' + encodeURIComponent(organization) + '/permissions/check', {
      method: 'POST', headers: { Cookie: request.headers.get('cookie') ?? '', Origin: this.origin,
        'X-CSRF-Token': session.csrfToken, 'Content-Type':'application/json' },
      body: JSON.stringify({ permission }), signal: AbortSignal.timeout(3000), redirect: 'error',
    });
    if ([401,403,404].includes(response.status)) return false;
    if (!response.ok) throw new BillingError(503, 'IAM_UNAVAILABLE');
    return object(await response.json()).allowed === true;
  }
}
