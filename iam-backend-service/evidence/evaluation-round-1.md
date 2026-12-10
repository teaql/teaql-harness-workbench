model input: models/iam.xml
using https://api.teaql.io/latest/evaluate
<!-- ephemeral -->
# KSML Evaluation Report
## 📊 Summary
- **Errors**: 8
- **Warnings**: 8
- **Suggestions**: 4
- **Solids**: 57

## Error Pattern Summary

8 errors total. Fix the largest repeated pattern first, then rerun evaluation.

| Count | Pattern | Explanation | Action |
|-------|---------|-------------|--------|
| 4 | `Invalid constant object definition` (`KSML-CONSTANT-001`) | Constant object 'account_state' must define name="string()", code="string()", and _identifier="code". | Check agents/ERROR-FIX.md, apply the smallest fix, then rerun evaluation. |
| 3 | `Contradictory business object definition` (`KSML-BUSINESS-001`) | Business object 'user_account' contains constant-only definitions (_identifier or <_value> child elements). | Check agents/ERROR-FIX.md, apply the smallest fix, then rerun evaluation. |
| 1 | `reserved-keyword` (`KSML-KEYWORD-002`) | KSML XML naming error at iam.xml:31: element <access_change_record> defines an XML attribute named 'operator', which conflicts with reserved keywords in: Swift, Dart. Rename the attribute in the KSML XML itself and keep its current value; for example, change operator="..." to operator_id="...". Also update any <_value> attributes or other model references that use the old field name. | Rename the target to a descriptive two-word snake_case name using the concrete example in the error. |


## ❌ Errors (Must Fix)

| Rule ID | Target | Source | Error Message | Action |
|---------|--------|--------|---------------|--------|
| `KSML-CONSTANT-001` | `account_state` | `iam.xml:4` | Constant object 'account_state' must define name="string()", code="string()", and _identifier="code". | Check agents/ERROR-FIX.md |
| `KSML-CONSTANT-001` | `team_state` | `iam.xml:9` | Constant object 'team_state' must define name="string()", code="string()", and _identifier="code". | Check agents/ERROR-FIX.md |
| `KSML-CONSTANT-001` | `membership_state` | `iam.xml:14` | Constant object 'membership_state' must define name="string()", code="string()", and _identifier="code". | Check agents/ERROR-FIX.md |
| `KSML-CONSTANT-001` | `role_definition` | `iam.xml:19` | Constant object 'role_definition' must define name="string()", code="string()", and _identifier="code". | Check agents/ERROR-FIX.md |
| `KSML-BUSINESS-001` | `user_account` | `iam.xml:25` | Business object 'user_account' contains constant-only definitions (_identifier or <_value> child elements). | Check agents/ERROR-FIX.md |
| `KSML-BUSINESS-001` | `tenant_team` | `iam.xml:26` | Business object 'tenant_team' contains constant-only definitions (_identifier or <_value> child elements). | Check agents/ERROR-FIX.md |
| `KSML-BUSINESS-001` | `permission_definition` | `iam.xml:29` | Business object 'permission_definition' contains constant-only definitions (_identifier or <_value> child elements). | Check agents/ERROR-FIX.md |
| `KSML-KEYWORD-002` | `/root/access_change_record/@operator` | `iam.xml:31` | KSML XML naming error at iam.xml:31: element <access_change_record> defines an XML attribute named 'operator', which conflicts with reserved keywords in: Swift, Dart. Rename the attribute in the KSML XML itself and keep its current value; for example, change operator="..." to operator_id="...". Also update any <_value> attributes or other model references that use the old field name. | Edit the KSML XML name using the concrete snake_case example. |


## ⚠️ Warnings

| Rule ID | Target | Source | Warning Message |
|---------|--------|--------|-----------------|
| `KSML-CONSTANT-005` | `account_state.id` | `iam.xml:4` | Constant value IDs should preferably start from 1001 and increment sequentially. |
| `KSML-CONSTANT-005` | `team_state.id` | `iam.xml:9` | Constant value IDs should preferably start from 1001 and increment sequentially. |
| `KSML-CONSTANT-005` | `membership_state.id` | `iam.xml:14` | Constant value IDs should preferably start from 1001 and increment sequentially. |
| `KSML-CONSTANT-005` | `role_definition.id` | `iam.xml:19` | Constant value IDs should preferably start from 1001 and increment sequentially. |
| `KSML-BUSINESS-002` | `user_account.github_user_id` | `iam.xml:25` | Field 'github_user_id' in business object 'user_account' should preferably use a rich concrete typical value instead of generic string(). |
| `KSML-MODULE-004` | `account_state` | `iam.xml:4` | Constant object 'account_state' is referenced by exactly one business object ('user_account'), but its _module_key ('access') does not match the business object's _module_key ('identity'). The finite set should preferably share the same module key because it is local to that business area rather than shared basic data. |
| `KSML-MODULE-004` | `team_state` | `iam.xml:9` | Constant object 'team_state' is referenced by exactly one business object ('tenant_team'), but its _module_key ('access') does not match the business object's _module_key ('teams'). The finite set should preferably share the same module key because it is local to that business area rather than shared basic data. |
| `KSML-MODULE-004` | `membership_state` | `iam.xml:14` | Constant object 'membership_state' is referenced by exactly one business object ('team_membership'), but its _module_key ('access') does not match the business object's _module_key ('teams'). The finite set should preferably share the same module key because it is local to that business area rather than shared basic data. |


## 💡 Suggestions

| Rule ID | Target | Source | Suggestion |
|---------|--------|--------|------------|
| `KSML-UI-002` | `account_state` | `iam.xml:4` | Constant object 'account_state' can add display_order="number()" for stable UI sorting. |
| `KSML-UI-002` | `team_state` | `iam.xml:9` | Constant object 'team_state' can add display_order="number()" for stable UI sorting. |
| `KSML-UI-002` | `membership_state` | `iam.xml:14` | Constant object 'membership_state' can add display_order="number()" for stable UI sorting. |
| `KSML-UI-002` | `role_definition` | `iam.xml:19` | Constant object 'role_definition' can add display_order="number()" for stable UI sorting. |


## ✅ Solids

| Rule ID | Target | Source | Message |
|---------|--------|--------|---------|
| `KSML-UPLOAD-001` | `` | — | The upload contains 1 files. |
| `KSML-UPLOAD-005` | `` | `iam.xml:2` | Resolved entrypoint: iam.xml |
| `KSML-XML-002` | `` | `iam.xml:2` | The XML document iam.xml was parsed successfully. |
| `KSML-ROOT-003` | `` | `iam.xml:2` | Root name 'iam-backend-service' is well-formed. |
| `KSML-ROOT-008` | `` | `iam.xml:2` | External JSON business fields use the default camelCase profile. |
| `KSML-OBJECT-001` | `iam_platform` | `iam.xml:3` | Object 'iam_platform' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `account_state` | `iam.xml:4` | Object 'account_state' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `team_state` | `iam.xml:9` | Object 'team_state' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `membership_state` | `iam.xml:14` | Object 'membership_state' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `role_definition` | `iam.xml:19` | Object 'role_definition' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `user_account` | `iam.xml:25` | Object 'user_account' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `tenant_team` | `iam.xml:26` | Object 'tenant_team' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `team_membership` | `iam.xml:27` | Object 'team_membership' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `membership_role` | `iam.xml:28` | Object 'membership_role' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `permission_definition` | `iam.xml:29` | Object 'permission_definition' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `role_permission` | `iam.xml:30` | Object 'role_permission' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `access_change_record` | `iam.xml:31` | Object 'access_change_record' defines display name, module, and module key metadata. |
| `KSML-CONSTANT-007` | `account_state.id` | `iam.xml:4` | Constant object 'account_state' correctly defines id="id()". |
| `KSML-CONSTANT-002` | `account_state.iam_platform` | `iam.xml:4` | Constant object 'account_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `account_state` | `iam.xml:4` | Constant object 'account_state' has 3 constant value records. |
| `KSML-CONSTANT-008` | `account_state` | `iam.xml:4` | Every value in constant object 'account_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `team_state.id` | `iam.xml:9` | Constant object 'team_state' correctly defines id="id()". |
| `KSML-CONSTANT-002` | `team_state.iam_platform` | `iam.xml:9` | Constant object 'team_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `team_state` | `iam.xml:9` | Constant object 'team_state' has 3 constant value records. |
| `KSML-CONSTANT-008` | `team_state` | `iam.xml:9` | Every value in constant object 'team_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `membership_state.id` | `iam.xml:14` | Constant object 'membership_state' correctly defines id="id()". |
| `KSML-CONSTANT-002` | `membership_state.iam_platform` | `iam.xml:14` | Constant object 'membership_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `membership_state` | `iam.xml:14` | Constant object 'membership_state' has 3 constant value records. |
| `KSML-CONSTANT-008` | `membership_state` | `iam.xml:14` | Every value in constant object 'membership_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `role_definition.id` | `iam.xml:19` | Constant object 'role_definition' correctly defines id="id()". |
| `KSML-CONSTANT-002` | `role_definition.iam_platform` | `iam.xml:19` | Constant object 'role_definition' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `role_definition` | `iam.xml:19` | Constant object 'role_definition' has 4 constant value records. |
| `KSML-CONSTANT-008` | `role_definition` | `iam.xml:19` | Every value in constant object 'role_definition' explicitly provides every declared constant field. |
| `KSML-REFERENCE-003` | `account_state.iam_platform` | `iam.xml:4` | Reference 'iam_platform' in 'account_state' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `team_state.iam_platform` | `iam.xml:9` | Reference 'iam_platform' in 'team_state' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `membership_state.iam_platform` | `iam.xml:14` | Reference 'iam_platform' in 'membership_state' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `role_definition.iam_platform` | `iam.xml:19` | Reference 'iam_platform' in 'role_definition' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `user_account.account_state` | `iam.xml:25` | Reference 'account_state' in 'user_account' successfully resolves to target object 'account_state'. |
| `KSML-REFERENCE-003` | `user_account.iam_platform` | `iam.xml:25` | Reference 'iam_platform' in 'user_account' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `tenant_team.iam_platform` | `iam.xml:26` | Reference 'iam_platform' in 'tenant_team' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `tenant_team.owner_user` | `iam.xml:26` | Reference 'owner_user' in 'tenant_team' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `tenant_team.team_state` | `iam.xml:26` | Reference 'team_state' in 'tenant_team' successfully resolves to target object 'team_state'. |
| `KSML-REFERENCE-003` | `team_membership.membership_state` | `iam.xml:27` | Reference 'membership_state' in 'team_membership' successfully resolves to target object 'membership_state'. |
| `KSML-REFERENCE-003` | `team_membership.tenant_team` | `iam.xml:27` | Reference 'tenant_team' in 'team_membership' successfully resolves to target object 'tenant_team'. |
| `KSML-REFERENCE-003` | `team_membership.user_account` | `iam.xml:27` | Reference 'user_account' in 'team_membership' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `membership_role.role_definition` | `iam.xml:28` | Reference 'role_definition' in 'membership_role' successfully resolves to target object 'role_definition'. |
| `KSML-REFERENCE-003` | `membership_role.team_membership` | `iam.xml:28` | Reference 'team_membership' in 'membership_role' successfully resolves to target object 'team_membership'. |
| `KSML-REFERENCE-003` | `permission_definition.iam_platform` | `iam.xml:29` | Reference 'iam_platform' in 'permission_definition' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `role_permission.permission_definition` | `iam.xml:30` | Reference 'permission_definition' in 'role_permission' successfully resolves to target object 'permission_definition'. |
| `KSML-REFERENCE-003` | `role_permission.role_definition` | `iam.xml:30` | Reference 'role_definition' in 'role_permission' successfully resolves to target object 'role_definition'. |
| `KSML-REFERENCE-003` | `access_change_record.operator` | `iam.xml:31` | Reference 'operator' in 'access_change_record' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `access_change_record.subject_user` | `iam.xml:31` | Reference 'subject_user' in 'access_change_record' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `access_change_record.tenant_team` | `iam.xml:31` | Reference 'tenant_team' in 'access_change_record' successfully resolves to target object 'tenant_team'. |
| `KSML-DOMAIN-ROOT-003` | `` | `iam.xml:2` | Exactly one domain root candidate 'iam_platform' was found. |
| `KSML-STATE-001` | `user_account.account_state` | `iam.xml:25` | Object 'user_account' is an Aggregate Root candidate with primary state field 'account_state'. |
| `KSML-STATE-001` | `tenant_team.team_state` | `iam.xml:26` | Object 'tenant_team' is an Aggregate Root candidate with primary state field 'team_state'. |
| `KSML-STATE-001` | `team_membership.membership_state` | `iam.xml:27` | Object 'team_membership' is an Aggregate Root candidate with primary state field 'membership_state'. |
