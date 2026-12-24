import { AuthConfig } from './auth-config';
import { IamError } from './iam-policy';
export type Fetcher = typeof fetch;
export class GitHubOAuth {
  constructor(readonly config: AuthConfig, private readonly transport: Fetcher = fetch) {}
  authorizationUrl(state: string, challenge: string): string {
    if (!this.config.clientId) throw new IamError(503, 'GITHUB_NOT_CONFIGURED');
    const url = new URL('https://github.com/login/oauth/authorize');
    url.search = new URLSearchParams({ client_id: this.config.clientId, redirect_uri: this.config.callbackUrl,
      scope: 'user:email', state, code_challenge: challenge, code_challenge_method: 'S256' }).toString();
    return url.href;
  }
  async identity(code: string, verifier: string) {
    if (!this.config.clientId || !this.config.clientSecret) throw new IamError(503, 'GITHUB_NOT_CONFIGURED');
    try {
      const token = await this.json('https://github.com/login/oauth/access_token', {
        method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ client_id: this.config.clientId, client_secret: this.config.clientSecret,
          redirect_uri: this.config.callbackUrl, code, code_verifier: verifier }).toString(),
      });
      if (typeof token.access_token !== 'string' || !token.access_token || token.error ||
        String(token.token_type).toLowerCase() !== 'bearer') throw new Error('Invalid token');
      const headers = { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token.access_token}`,
        'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'TeaQL-IAM' };
      const user = await this.json('https://api.github.com/user', { headers });
      const emails = await this.json('https://api.github.com/user/emails?per_page=100', { headers });
      if (!Number.isSafeInteger(user.id) || user.id <= 0 || typeof user.login !== 'string' ||
          !/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(user.login) || !Array.isArray(emails)) throw new Error('Invalid profile');
      const verified = emails.filter((row: any) => row?.verified === true && typeof row.email === 'string' &&
        row.email.length <= 254 && /^[^\s@]+@[^\s@]+$/.test(row.email));
      const email = verified.find((row: any) => row.primary === true) ?? verified[0];
      if (!email) throw new IamError(403, 'VERIFIED_GITHUB_EMAIL_REQUIRED');
      return { subject: `github-user-${user.id}`, username: user.login as string, email: email.email as string,
        verifiedAliases: verified.filter(row => row !== email).map(row => String(row.email).toLowerCase()) };
    } catch (error) {
      if (error instanceof IamError) throw error;
      // Never include provider bodies, codes, tokens or secrets in errors or logs.
      throw new IamError(502, 'GITHUB_AUTH_FAILED');
    }
  }
  private async json(url: string, init: RequestInit): Promise<any> {
    const response = await this.transport(url, { ...init, redirect: 'error', signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('Provider unavailable');
    return response.json();
  }
}
