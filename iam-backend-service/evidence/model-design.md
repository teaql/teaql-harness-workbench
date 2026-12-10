# IAM initial model evidence

Date: 2026-11-26, Asia/Shanghai.
Request: create iam-backend-service in teaql-harness-workbench, using TypeScript and
TeaQL, starting with users, Team, membership, roles and permissions.

## Delivered

- models/iam.xml: 12-entity complete draft, SQLite local design target.
- Model UUID: ee3c31ea-8382-448f-9b04-015c3e26f321, preserved through local repair.
- design/identity-and-access.md: ownership, role composition, permission matrix,
  mutation restrictions, uniqueness/transaction requirements and acceptance scenarios.
- src/contracts.ts: application-owned type declarations only, no generated API guesses.
- package.json and local checks, no dependencies installed or generated files edited.

## Toolchain and provenance

Observed cargo-teaql --version: teaql 2.0.14.
Observed Node: v26.5.0. No global tsc was available; TypeScript semantic compilation
has NOT run. Node strip-types --check checks syntax only, not type correctness.
Current Agent identity was stamped by the bundled model_provenance.py helper:
codex 0.163.0-alpha.10.2, openai/gpt-6.1-sol. Skill source reported commit
77093b5fb9113ef869a129ffc6e67c4765000864-dirty; VERSION file was 2026.11.16.1.
Local model edits after stamping preserved root provenance and UUID. Stamp fresh before
any future hosted command.

## Validation

Command: npm run check
Result: PASS (see local-check.log).
Checks: well-formed XML; expected entities; required metadata; complete constant rows;
no declared business IDs; reference graph acyclic/connected; stable GitHub string ID;
owner reference and email audit masking; TypeScript declaration syntax.

## Initial external evaluation block (historical, resolved below)

A proposed command to modify locally and run evaluation at https://api.teaql.io/latest/
was rejected by automatic approval review BEFORE execution. Stated reason: no explicit
user authorization for sending this specific IAM structure and email field to that
external destination. Sample email is builder@example.com and the model has synthetic
values, but no workaround or alternative upload was attempted. The rejected command's
local mutations did not execute; those local changes were subsequently applied separately.
At the end of the initial creation turn, no remote evaluation report, counts, generation, Assist, app compilation, database test,
HTTP smoke test or runtime permission check exists. No three-zero gate is claimed.

In that initial turn, evaluation-round-1.md was not produced. No server is started. Sessions, OAuth callbacks,
API key authentication, ownership acceptance, constraints and authorization enforcement
remain future implementation work. Hosted evaluation needs explicit payload/destination
approval, current version check and fresh provenance stamping before proceeding.

## Artifact lifecycle

Only source, design and compact checks were produced; no node_modules, generated ZIPs,
build trees or temporary databases were created. The task-owned temporary XML draft was
removed after copying and consuming it. Existing repository files were not modified.
Token/context savings were not measured and are not claimed.

## Authorized semantic evaluation follow-up

The user explicitly authorized submission of this IAM model to
https://api.teaql.io/latest/ and report-driven repairs on 2026-11-26.
The earlier upload block is resolved for these operations. Each run checked
cargo-teaql 2.0.14 and stamped provenance immediately before evaluation.

| Round | Errors | Warnings | Suggestions | Outcome |
| --- | ---: | ---: | ---: | --- |
| 1 | 8 | 8 | 4 | Constant schema, business-only metadata, keyword, ordering and module issues |
| 2 | 0 | 0 | 4 | Account/Team badge color and terminal-progress metadata requested |
| 3 | 0 | 0 | 0 | Passed, 64 solids |

Commands used for every round (N is the report number):

```sh
cargo-teaql --version
python3 /Users/Philip/githome/teaql-vibe-kit/skills/build-teaql-app/scripts/model_provenance.py stamp --input models/iam.xml
cargo teaql --input models/iam.xml --cwd /Users/Philip/githome/teaql-harness-workbench/iam-backend-service --endpoint-prefix https://api.teaql.io/latest/ --timeout-seconds 90 evaluate > evidence/evaluation-round-N.md 2>&1
```

Repairs used ElementTree and reparsed XML, preserving model_uuid. Constants now use
name/code/_identifier=code, complete 1001-based rows and display_order. State constants
share their owning business module. Removed constant-only _identifier from business
entities; business uniqueness remains an explicit implementation requirement. Renamed
reserved operator to action_operator. GitHub ID uses an opaque github: prefixed
representative to retain string inference; normalization is documented. UI metadata
does not establish permission or account lifecycle enforcement.

The final report is evidence/evaluation-round-3.md; SHA-256 hashes below bind it to
the evaluated XML. npm run check was rerun after updating local assertions.
No generation, Assist, dependency installation, TypeScript semantic compilation,
database execution or runtime security tests were requested/performed in this follow-up.
No disposable build trees were created; retained reports are compact text.

Final SHA-256:

- `models/iam.xml`: `8012a2e4d3842c1b7fc323d03a5b9dd8be673dc0038fb197808288369f5ad93f`
- `evidence/evaluation-round-3.md`: `30008eb0307d99c1d3be0cc962e81939ed229e247bd2eda5fcc25a44884d1235`

## TypeScript implementation follow-up

Subsequent user-authorized generation and application work is recorded in implementation.md.
Its final evaluated model and hashes supersede the earlier model hashes above. The
identity field is now github_subject with example github-user-12345678 to avoid numeric
inference. Library/app compilation and runtime acceptance are now available there.
