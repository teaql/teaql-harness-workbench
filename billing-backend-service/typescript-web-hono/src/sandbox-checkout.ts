import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:https';

export const sandboxCheckoutUrl = 'https://localhost:3443/sandbox-checkout';

export function serveSandboxCheckout(token: string, cert: Buffer, key: Buffer) {
  if (!/^test_[a-zA-Z0-9]+$/.test(token)) {
    throw new Error('Set PADDLE_SANDBOX_CHECKOUT_CLIENT_TOKEN to a Sandbox client-side token.');
  }

  return createServer({ cert, key }, (request, response) => {
    const target = request.url ?? '/';
    const url = URL.canParse(target, sandboxCheckoutUrl) ? new URL(target, sandboxCheckoutUrl) : null;
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('X-Content-Type-Options', 'nosniff');

    if (request.method !== 'GET' || url?.pathname !== '/sandbox-checkout') {
      response.writeHead(404).end('Not found');
      return;
    }
    const transactions = url.searchParams.getAll('_ptxn');
    if (transactions.length > 1 || (transactions.length === 1 && !/^txn_[a-z0-9]{26}$/.test(transactions[0]))) {
      response.writeHead(400).end('Invalid Paddle transaction link.');
      return;
    }

    const nonce = randomBytes(16).toString('base64');
    response.setHeader('Content-Security-Policy', [
      "default-src 'none'",
      `script-src 'nonce-${nonce}' https://cdn.paddle.com`,
      `style-src 'nonce-${nonce}'`,
      'connect-src https://*.paddle.com',
      'frame-src https://*.paddle.com',
      'img-src https://*.paddle.com data:',
      "frame-ancestors 'none'",
      "base-uri 'none'",
      "form-action 'none'",
    ].join('; '));
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.end(checkoutPage(nonce, transactions.length === 1 ? token : undefined));
  }).listen(3443, '127.0.0.1');
}

function checkoutPage(nonce: string, token?: string): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>TeaQL Sandbox Checkout</title>
  <style nonce="${nonce}">
    body { margin: 0; padding: 1.5rem; background: #f5f7f6; color: #18382f; font: 1rem/1.55 system-ui, sans-serif; }
    main { max-width: 32rem; margin: 14vh auto 0; padding: 2rem; border: 1px solid #dce6e1; border-radius: 1rem; background: white; }
    h1 { margin: 0; font-size: 1.6rem; letter-spacing: -.04em; }
    p { color: #52665e; }
    button, a { display: inline-block; padding: .65rem 1rem; border: 0; border-radius: .5rem; background: #145741; color: white; font: inherit; cursor: pointer; text-decoration: none; }
    button[hidden] { display: none; }
    button { background: #e1f1e9; color: #154337; }
  </style>
</head>
<body>
  <main>
    <h1>TeaQL Sandbox Checkout</h1>
    <p id="status" role="status">${token ? 'Opening Paddle test checkout…' : 'Open a checkout link from the Workbench billing console.'}</p>
    <a id="return" href="/">Back to organizations</a>
    <button id="retry" type="button" hidden>Reopen checkout</button>
  </main>
  ${token ? `
  <script src="https://cdn.paddle.com/paddle/v2/paddle.js"></script>
  <script nonce="${nonce}">
    const status = document.getElementById('status');
    const retry = document.getElementById('retry');
    const back = document.getElementById('return');
    const transaction = new URLSearchParams(location.search).get('_ptxn');
    let organization = null;
    try { organization = sessionStorage.getItem('teaql.checkout.' + transaction); } catch {}
    const hasWorkspace = /^[1-9][0-9]{0,29}$/.test(organization);
    if (hasWorkspace) {
      back.href = '/?organization=' + organization + '&view=billing';
      back.textContent = 'Return to billing';
    }
    let completed = false;
    retry.addEventListener('click', () => window.location.reload());
    if (window.Paddle) {
      Paddle.Environment.set('sandbox');
      Paddle.Initialize({
        token: ${JSON.stringify(token)},
        checkout: { settings: { displayMode: 'overlay' } },
        eventCallback(event) {
          if (event.name === 'checkout.completed') {
            completed = true;
            status.textContent = 'Test checkout complete. Return to Workbench to check payment confirmation and access.';
            if (hasWorkspace) {
              back.href = '/?organization=' + organization + '&checkout=return';
              back.textContent = 'Check organization access';
            }
            retry.hidden = true;
          } else if (event.name === 'checkout.closed' && !completed) {
            status.textContent = 'Checkout closed. You can reopen it or return to Workbench.';
            retry.hidden = false;
          }
        }
      });
    } else {
      status.textContent = 'Paddle checkout could not load.';
      retry.hidden = false;
    }
  </script>` : ''}
</body>
</html>`;
}

if (require.main === module) {
  const token = process.env.PADDLE_SANDBOX_CHECKOUT_CLIENT_TOKEN ?? '';
  const certPath = process.env.PADDLE_SANDBOX_CHECKOUT_CERT;
  const keyPath = process.env.PADDLE_SANDBOX_CHECKOUT_KEY;
  if (!certPath || !keyPath) {
    throw new Error('Set PADDLE_SANDBOX_CHECKOUT_CERT and PADDLE_SANDBOX_CHECKOUT_KEY to local TLS files.');
  }
  serveSandboxCheckout(token, readFileSync(certPath), readFileSync(keyPath))
    .once('listening', () => console.log(`TeaQL Sandbox checkout at ${sandboxCheckoutUrl}`));
}
