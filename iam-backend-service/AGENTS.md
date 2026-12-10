# IAM backend service

This service uses TeaQL and TypeScript. Current stage includes generated libraries and a tested Hono application. Read design/identity-and-access.md and evidence/implementation.md first.
Follow /Users/Philip/githome/teaql-vibe-kit/skills/build-teaql-app/SKILL.md for modeling,
evaluation, generation and Assist. Keep caller-declared provenance current and preserve
model_uuid. The user granted ongoing authorization on 2026-11-26 for this project
model, including subsequent changes, to be sent to https://api.teaql.io/latest/ for
evaluation, generation and necessary Assist. Do not request the same authorization again.
This does not authorize unrelated data uploads or other destinations.

Use cargo-teaql exactly 2.0.14. A locally valid XML model is not semantically evaluated.
Generate only after the hosted Errors/Warnings/Suggestions gate is all zero and discover
current targets. Generated domain files are immutable; request progressive Assist rather
than reading generated source to discover APIs. Keep queries bounded and declare intent;
all writes require an audit reason, and multi-write business changes require transactions.

Tenant IDs and identity from browser requests are untrusted. Owner derives only from
Team.owner_user, not generic role assignment. Do not expose arbitrary CRUD routes for
role grants, permission registry, role mappings or audit records. Preserve Finance/content
separation and test denied/cross-Team operations as well as successful ones.
