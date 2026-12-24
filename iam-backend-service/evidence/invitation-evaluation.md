model input: models/iam.xml
using https://api.teaql.io/latest/evaluate
<!-- ephemeral -->
# KSML Evaluation Report
## 📊 Summary
- **Errors**: 0
- **Warnings**: 0
- **Suggestions**: 0
- **Solids**: 101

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
| `KSML-OBJECT-001` | `ownership_transfer_state` | `iam.xml:32` | Object 'ownership_transfer_state' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `ownership_transfer` | `iam.xml:38` | Object 'ownership_transfer' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `login_session` | `iam.xml:39` | Object 'login_session' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `oauth_flow` | `iam.xml:40` | Object 'oauth_flow' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `authentication_event` | `iam.xml:41` | Object 'authentication_event' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `invitation_state` | `iam.xml:42` | Object 'invitation_state' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `team_invitation` | `iam.xml:49` | Object 'team_invitation' defines display name, module, and module key metadata. |
| `KSML-CONSTANT-007` | `account_state.id` | `iam.xml:4` | Constant object 'account_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `account_state` | `iam.xml:4` | Constant object 'account_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `account_state.iam_platform` | `iam.xml:4` | Constant object 'account_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `account_state` | `iam.xml:4` | Constant object 'account_state' has 3 constant value records. |
| `KSML-CONSTANT-008` | `account_state` | `iam.xml:4` | Every value in constant object 'account_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `team_state.id` | `iam.xml:9` | Constant object 'team_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `team_state` | `iam.xml:9` | Constant object 'team_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `team_state.iam_platform` | `iam.xml:9` | Constant object 'team_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `team_state` | `iam.xml:9` | Constant object 'team_state' has 3 constant value records. |
| `KSML-CONSTANT-008` | `team_state` | `iam.xml:9` | Every value in constant object 'team_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `membership_state.id` | `iam.xml:14` | Constant object 'membership_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `membership_state` | `iam.xml:14` | Constant object 'membership_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `membership_state.iam_platform` | `iam.xml:14` | Constant object 'membership_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `membership_state` | `iam.xml:14` | Constant object 'membership_state' has 3 constant value records. |
| `KSML-CONSTANT-008` | `membership_state` | `iam.xml:14` | Every value in constant object 'membership_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `role_definition.id` | `iam.xml:19` | Constant object 'role_definition' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `role_definition` | `iam.xml:19` | Constant object 'role_definition' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `role_definition.iam_platform` | `iam.xml:19` | Constant object 'role_definition' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `role_definition` | `iam.xml:19` | Constant object 'role_definition' has 4 constant value records. |
| `KSML-CONSTANT-008` | `role_definition` | `iam.xml:19` | Every value in constant object 'role_definition' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `ownership_transfer_state.id` | `iam.xml:32` | Constant object 'ownership_transfer_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `ownership_transfer_state` | `iam.xml:32` | Constant object 'ownership_transfer_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `ownership_transfer_state.iam_platform` | `iam.xml:32` | Constant object 'ownership_transfer_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `ownership_transfer_state` | `iam.xml:32` | Constant object 'ownership_transfer_state' has 4 constant value records. |
| `KSML-CONSTANT-008` | `ownership_transfer_state` | `iam.xml:32` | Every value in constant object 'ownership_transfer_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `invitation_state.id` | `iam.xml:42` | Constant object 'invitation_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `invitation_state` | `iam.xml:42` | Constant object 'invitation_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `invitation_state.iam_platform` | `iam.xml:42` | Constant object 'invitation_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `invitation_state` | `iam.xml:42` | Constant object 'invitation_state' has 5 constant value records. |
| `KSML-CONSTANT-008` | `invitation_state` | `iam.xml:42` | Every value in constant object 'invitation_state' explicitly provides every declared constant field. |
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
| `KSML-REFERENCE-003` | `access_change_record.action_operator` | `iam.xml:31` | Reference 'action_operator' in 'access_change_record' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `access_change_record.subject_user` | `iam.xml:31` | Reference 'subject_user' in 'access_change_record' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `access_change_record.tenant_team` | `iam.xml:31` | Reference 'tenant_team' in 'access_change_record' successfully resolves to target object 'tenant_team'. |
| `KSML-REFERENCE-003` | `ownership_transfer_state.iam_platform` | `iam.xml:32` | Reference 'iam_platform' in 'ownership_transfer_state' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `ownership_transfer.initiating_owner` | `iam.xml:38` | Reference 'initiating_owner' in 'ownership_transfer' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `ownership_transfer.recipient_membership` | `iam.xml:38` | Reference 'recipient_membership' in 'ownership_transfer' successfully resolves to target object 'team_membership'. |
| `KSML-REFERENCE-003` | `ownership_transfer.recipient_user` | `iam.xml:38` | Reference 'recipient_user' in 'ownership_transfer' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `ownership_transfer.tenant_team` | `iam.xml:38` | Reference 'tenant_team' in 'ownership_transfer' successfully resolves to target object 'tenant_team'. |
| `KSML-REFERENCE-003` | `ownership_transfer.transfer_state` | `iam.xml:38` | Reference 'transfer_state' in 'ownership_transfer' successfully resolves to target object 'ownership_transfer_state'. |
| `KSML-REFERENCE-003` | `login_session.user_account` | `iam.xml:39` | Reference 'user_account' in 'login_session' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `oauth_flow.iam_platform` | `iam.xml:40` | Reference 'iam_platform' in 'oauth_flow' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `authentication_event.iam_platform` | `iam.xml:41` | Reference 'iam_platform' in 'authentication_event' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `authentication_event.user_account` | `iam.xml:41` | Reference 'user_account' in 'authentication_event' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `invitation_state.iam_platform` | `iam.xml:42` | Reference 'iam_platform' in 'invitation_state' successfully resolves to target object 'iam_platform'. |
| `KSML-REFERENCE-003` | `team_invitation.accepted_by` | `iam.xml:49` | Reference 'accepted_by' in 'team_invitation' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `team_invitation.intended_role` | `iam.xml:49` | Reference 'intended_role' in 'team_invitation' successfully resolves to target object 'role_definition'. |
| `KSML-REFERENCE-003` | `team_invitation.invitation_state` | `iam.xml:49` | Reference 'invitation_state' in 'team_invitation' successfully resolves to target object 'invitation_state'. |
| `KSML-REFERENCE-003` | `team_invitation.invited_by` | `iam.xml:49` | Reference 'invited_by' in 'team_invitation' successfully resolves to target object 'user_account'. |
| `KSML-REFERENCE-003` | `team_invitation.tenant_team` | `iam.xml:49` | Reference 'tenant_team' in 'team_invitation' successfully resolves to target object 'tenant_team'. |
| `KSML-MODULE-004` | `account_state` | `iam.xml:4` | Constant object 'account_state' is local to business area 'user_account' and correctly shares its _module_key 'identity'. |
| `KSML-MODULE-004` | `team_state` | `iam.xml:9` | Constant object 'team_state' is local to business area 'tenant_team' and correctly shares its _module_key 'teams'. |
| `KSML-MODULE-004` | `membership_state` | `iam.xml:14` | Constant object 'membership_state' is local to business area 'team_membership' and correctly shares its _module_key 'teams'. |
| `KSML-MODULE-004` | `ownership_transfer_state` | `iam.xml:32` | Constant object 'ownership_transfer_state' is local to business area 'ownership_transfer' and correctly shares its _module_key 'teams'. |
| `KSML-MODULE-004` | `invitation_state` | `iam.xml:42` | Constant object 'invitation_state' is local to business area 'team_invitation' and correctly shares its _module_key 'teams'. |
| `KSML-DOMAIN-ROOT-003` | `` | `iam.xml:2` | Exactly one domain root candidate 'iam_platform' was found. |
| `KSML-STATE-001` | `user_account.account_state` | `iam.xml:25` | Object 'user_account' is an Aggregate Root candidate with primary state field 'account_state'. |
| `KSML-STATE-001` | `tenant_team.team_state` | `iam.xml:26` | Object 'tenant_team' is an Aggregate Root candidate with primary state field 'team_state'. |
| `KSML-STATE-001` | `team_membership.membership_state` | `iam.xml:27` | Object 'team_membership' is an Aggregate Root candidate with primary state field 'membership_state'. |
| `KSML-STATE-001` | `ownership_transfer.transfer_state` | `iam.xml:38` | Object 'ownership_transfer' is an Aggregate Root candidate with primary state field 'transfer_state'. |
| `KSML-STATE-001` | `team_invitation.invitation_state` | `iam.xml:49` | Object 'team_invitation' is an Aggregate Root candidate with primary state field 'invitation_state'. |
