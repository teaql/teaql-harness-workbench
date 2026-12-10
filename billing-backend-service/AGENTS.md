# Billing backend service

Follow ../iam-backend-service/AGENTS.md and its build-teaql-app Skill for the
model-first workflow, exact CLI 2.0.14, provenance, zero-error gate, and Assist.
Ongoing TeaQL evaluation/generation authorization covers the workbench's
requested Day 2 billing model at https://api.teaql.io/latest/.
Keep generated libraries immutable. Discover APIs through current Assist.
Keep billing a separate process/database. Resolve identity and permissions in
IAM; browser user IDs, roles, plan codes, and custom_data are never authority.
Use only Paddle Sandbox. Never read, print, commit, or log secret values.
Tests must cover signed/invalid/replayed webhooks, atomic rollback, persistence,
Finance/content separation and cross-Organization authorization.
No local fixture or synthetic signature may be called a real Paddle Sandbox run.
