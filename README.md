# TeaQL Harness Workbench

A standalone TypeScript project for TeaQL's account, billing and developer consoles.
Use this repository for implementation, design notes, tests and new
[Monetizing TeaQL in Public materials](editorial/building-teaql-in-public.md).
The [official-site series archive](https://teaql.io/blog/tags/teaql-saas/) keeps the
original articles and download links.

| Component | Responsibility |
| --- | --- |
| [IAM backend](iam-backend-service/README.md) | GitHub sessions, Organizations, membership, role grants, ownership transfers and audit history. |
| [Billing backend](billing-backend-service/README.md) | Paddle Sandbox checkout, subscription events, entitlements and cancellation records. |
| [Shared console](frontend/README.md) | TypeScript browser app served by IAM. |

## Local development and staging

Use Node 22.22.1 and Python 3. From the repository root, run the same
build and tests used by staging acceptance. The frontend and two Hono
applications each use their own lockfiles.

```sh
deployment/verify.sh --install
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

Run the first-product staging release with [the Plus monthly Sandbox runbook](deployment/README.md).
A real Sandbox Plus monthly checkout and scheduled cancellation were observed in
[Day 10](https://teaql.io/blog/monetizing-teaql-in-public-day-10/) and
[Day 11](https://teaql.io/blog/monetizing-teaql-in-public-day-11/).
[Day 13](https://teaql.io/blog/monetizing-teaql-in-public-day-13/) verifies checkout
resume with a local fixture. Production charging remains outside this staging release.
