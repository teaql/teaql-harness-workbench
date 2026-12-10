# TeaQL Harness Workbench

A standalone TypeScript project for TeaQL's account, billing and developer consoles.
Use this repository for implementation, design notes, tests and new
[Monetizing TeaQL in Public materials](editorial/building-teaql-in-public.md).
The [official-site Day 0–9 archive](https://teaql.io/blog/tags/teaql-saas/) keeps the
original articles and download links.

| Component | Responsibility |
| --- | --- |
| [IAM backend](iam-backend-service/README.md) | GitHub sessions, Organizations, membership, role grants, ownership transfers and audit history. |
| [Billing backend](billing-backend-service/README.md) | Paddle Sandbox checkout, subscription events, entitlements and cancellation records. |
| [Shared console](frontend/README.md) | TypeScript browser app served by IAM. |

## Set up from this repository

Use Node 22 (verified with 22.22.1) and Python 3 for the model check. Run from the
repository root. The frontend and two Hono applications form the runnable demo.
Each service also has a separately generated library and its own lockfile.

```sh
npm --prefix frontend ci
npm --prefix iam-backend-service/typescript-lib-core ci
npm --prefix iam-backend-service/typescript-web-hono ci
npm --prefix billing-backend-service/typescript-lib-core ci
npm --prefix billing-backend-service/typescript-web-hono ci

npm --prefix iam-backend-service run check
npm --prefix iam-backend-service run build
npm --prefix billing-backend-service run build
npm --prefix frontend test
npm --prefix iam-backend-service test
npm --prefix billing-backend-service test
```

The IAM build compiles the shared frontend before the integration tests load
its static assets. The tests use temporary SQLite files and local fixture
adapters. Start the credential-free Day 9 demo with:

```sh
npm --prefix billing-backend-service/typescript-web-hono run demo:day-nine
```

Open the [local Owner console](http://127.0.0.1:3190/demo/sign-in?role=owner).
The demo binds the IAM console and Billing listener to loopback ports 3190 and
3191 and uses synthetic accounts and payment events. Stop the demo with Ctrl-C.
The [Day 9 guide](billing-backend-service/design/day-nine.md) covers the
verified Finance support workflow and the optional browser smoke test.

Actual provider setup belongs in the local service environment files. See
[GitHub login](iam-backend-service/design/github-login-and-sessions.md)
and [Paddle Sandbox](billing-backend-service/README.md#later-real-sandbox-setup).
Real provider integration remains unverified.
