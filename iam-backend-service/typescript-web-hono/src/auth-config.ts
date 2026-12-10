export interface AuthConfig {
  origin: string; callbackUrl: string; clientId?: string; clientSecret?: string;
  secure: boolean; sessionCookie: string; flowCookie: string; sessionSeconds: number;
}
export function authConfig(env: NodeJS.ProcessEnv = process.env): AuthConfig {
  const url = new URL(env.IAM_ORIGIN ?? 'http://127.0.0.1:3000');
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash ||
      !['https:', 'http:'].includes(url.protocol) ||
      (url.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))) {
    throw new Error('IAM_ORIGIN must be an HTTPS origin or a loopback development origin');
  }
  const clientId = env.GITHUB_CLIENT_ID?.trim() || undefined;
  const clientSecret = env.GITHUB_CLIENT_SECRET?.trim() || undefined;
  if (!!clientId !== !!clientSecret || (env.NODE_ENV === 'production' && (!clientId || url.protocol !== 'https:'))) {
    throw new Error('Configure both GitHub OAuth credentials; production requires HTTPS');
  }
  const sessionSeconds = Number(env.IAM_SESSION_SECONDS ?? 604800);
  if (!Number.isSafeInteger(sessionSeconds) || sessionSeconds < 60 || sessionSeconds > 2592000) {
    throw new Error('IAM_SESSION_SECONDS must be between 60 and 2592000');
  }
  const secure = url.protocol === 'https:';
  return { origin: url.origin, callbackUrl: `${url.origin}/auth/github/callback`, clientId, clientSecret,
    secure, sessionCookie: secure ? '__Host-teaql_session' : 'teaql_session',
    flowCookie: secure ? '__Host-teaql_oauth' : 'teaql_oauth', sessionSeconds };
}
