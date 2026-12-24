import { compareDecimals, decimal, compareLongs, long, localTime } from './teaql-ts';
import { ContextFix, ObjectLocation, RuntimeModule } from "teaql-ts";
import { CheckerPresentationModel } from "teaql-ts";
import { ENTITY_SCHEMAS } from "./teaql-node-sql";
import { ensureGeneratedBootstrap } from "./generated-bootstrap";

/** Generated canonical KSML to selected-wire mapping. Never infer this from TS members. */
export const GENERATED_WIRE_MODEL_METADATA = Object.freeze({
  profile: "camelCase" as const,
  entities: Object.freeze({
    "IamPlatform": Object.freeze({
      entityType: "IamPlatform",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "platform_name": Object.freeze({ canonicalName: "platform_name", wireName: "platformName", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "AccountState": Object.freeze({
      entityType: "AccountState",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "TeamState": Object.freeze({
      entityType: "TeamState",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "MembershipState": Object.freeze({
      entityType: "MembershipState",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "RoleDefinition": Object.freeze({
      entityType: "RoleDefinition",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "UserAccount": Object.freeze({
      entityType: "UserAccount",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "github_username": Object.freeze({ canonicalName: "github_username", wireName: "githubUsername", aliases: Object.freeze([] as string[]) }),
        "verified_email": Object.freeze({ canonicalName: "verified_email", wireName: "verifiedEmail", aliases: Object.freeze([] as string[]) }),
        "account_state": Object.freeze({ canonicalName: "account_state", wireName: "accountState", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "github_subject": Object.freeze({ canonicalName: "github_subject", wireName: "githubSubject", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "TenantTeam": Object.freeze({
      entityType: "TenantTeam",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "team_name": Object.freeze({ canonicalName: "team_name", wireName: "teamName", aliases: Object.freeze([] as string[]) }),
        "team_slug": Object.freeze({ canonicalName: "team_slug", wireName: "teamSlug", aliases: Object.freeze([] as string[]) }),
        "owner_user": Object.freeze({ canonicalName: "owner_user", wireName: "ownerUser", aliases: Object.freeze([] as string[]) }),
        "team_state": Object.freeze({ canonicalName: "team_state", wireName: "teamState", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "TeamMembership": Object.freeze({
      entityType: "TeamMembership",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "tenant_team": Object.freeze({ canonicalName: "tenant_team", wireName: "tenantTeam", aliases: Object.freeze([] as string[]) }),
        "user_account": Object.freeze({ canonicalName: "user_account", wireName: "userAccount", aliases: Object.freeze([] as string[]) }),
        "membership_state": Object.freeze({ canonicalName: "membership_state", wireName: "membershipState", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "MembershipRole": Object.freeze({
      entityType: "MembershipRole",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "team_membership": Object.freeze({ canonicalName: "team_membership", wireName: "teamMembership", aliases: Object.freeze([] as string[]) }),
        "role_definition": Object.freeze({ canonicalName: "role_definition", wireName: "roleDefinition", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "PermissionDefinition": Object.freeze({
      entityType: "PermissionDefinition",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "permission_code": Object.freeze({ canonicalName: "permission_code", wireName: "permissionCode", aliases: Object.freeze([] as string[]) }),
        "module_code": Object.freeze({ canonicalName: "module_code", wireName: "moduleCode", aliases: Object.freeze([] as string[]) }),
        "display_name": Object.freeze({ canonicalName: "display_name", wireName: "displayName", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "RolePermission": Object.freeze({
      entityType: "RolePermission",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "role_definition": Object.freeze({ canonicalName: "role_definition", wireName: "roleDefinition", aliases: Object.freeze([] as string[]) }),
        "permission_definition": Object.freeze({ canonicalName: "permission_definition", wireName: "permissionDefinition", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "AccessChangeRecord": Object.freeze({
      entityType: "AccessChangeRecord",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "tenant_team": Object.freeze({ canonicalName: "tenant_team", wireName: "tenantTeam", aliases: Object.freeze([] as string[]) }),
        "subject_user": Object.freeze({ canonicalName: "subject_user", wireName: "subjectUser", aliases: Object.freeze([] as string[]) }),
        "action_code": Object.freeze({ canonicalName: "action_code", wireName: "actionCode", aliases: Object.freeze([] as string[]) }),
        "resource_kind": Object.freeze({ canonicalName: "resource_kind", wireName: "resourceKind", aliases: Object.freeze([] as string[]) }),
        "resource_reference": Object.freeze({ canonicalName: "resource_reference", wireName: "resourceReference", aliases: Object.freeze([] as string[]) }),
        "previous_summary": Object.freeze({ canonicalName: "previous_summary", wireName: "previousSummary", aliases: Object.freeze([] as string[]) }),
        "next_summary": Object.freeze({ canonicalName: "next_summary", wireName: "nextSummary", aliases: Object.freeze([] as string[]) }),
        "reason_text": Object.freeze({ canonicalName: "reason_text", wireName: "reasonText", aliases: Object.freeze([] as string[]) }),
        "request_reference": Object.freeze({ canonicalName: "request_reference", wireName: "requestReference", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "action_operator": Object.freeze({ canonicalName: "action_operator", wireName: "actionOperator", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "OwnershipTransferState": Object.freeze({
      entityType: "OwnershipTransferState",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "OwnershipTransfer": Object.freeze({
      entityType: "OwnershipTransfer",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "tenant_team": Object.freeze({ canonicalName: "tenant_team", wireName: "tenantTeam", aliases: Object.freeze([] as string[]) }),
        "initiating_owner": Object.freeze({ canonicalName: "initiating_owner", wireName: "initiatingOwner", aliases: Object.freeze([] as string[]) }),
        "recipient_user": Object.freeze({ canonicalName: "recipient_user", wireName: "recipientUser", aliases: Object.freeze([] as string[]) }),
        "recipient_membership": Object.freeze({ canonicalName: "recipient_membership", wireName: "recipientMembership", aliases: Object.freeze([] as string[]) }),
        "transfer_state": Object.freeze({ canonicalName: "transfer_state", wireName: "transferState", aliases: Object.freeze([] as string[]) }),
        "expires_at": Object.freeze({ canonicalName: "expires_at", wireName: "expiresAt", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "LoginSession": Object.freeze({
      entityType: "LoginSession",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "user_account": Object.freeze({ canonicalName: "user_account", wireName: "userAccount", aliases: Object.freeze([] as string[]) }),
        "session_digest": Object.freeze({ canonicalName: "session_digest", wireName: "sessionDigest", aliases: Object.freeze([] as string[]) }),
        "expires_at": Object.freeze({ canonicalName: "expires_at", wireName: "expiresAt", aliases: Object.freeze([] as string[]) }),
        "revoked_flag": Object.freeze({ canonicalName: "revoked_flag", wireName: "revokedFlag", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "OauthFlow": Object.freeze({
      entityType: "OauthFlow",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "state_digest": Object.freeze({ canonicalName: "state_digest", wireName: "stateDigest", aliases: Object.freeze([] as string[]) }),
        "browser_digest": Object.freeze({ canonicalName: "browser_digest", wireName: "browserDigest", aliases: Object.freeze([] as string[]) }),
        "proof_challenge": Object.freeze({ canonicalName: "proof_challenge", wireName: "proofChallenge", aliases: Object.freeze([] as string[]) }),
        "expires_at": Object.freeze({ canonicalName: "expires_at", wireName: "expiresAt", aliases: Object.freeze([] as string[]) }),
        "consumed_flag": Object.freeze({ canonicalName: "consumed_flag", wireName: "consumedFlag", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "AuthenticationEvent": Object.freeze({
      entityType: "AuthenticationEvent",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "user_account": Object.freeze({ canonicalName: "user_account", wireName: "userAccount", aliases: Object.freeze([] as string[]) }),
        "event_code": Object.freeze({ canonicalName: "event_code", wireName: "eventCode", aliases: Object.freeze([] as string[]) }),
        "outcome_code": Object.freeze({ canonicalName: "outcome_code", wireName: "outcomeCode", aliases: Object.freeze([] as string[]) }),
        "reason_code": Object.freeze({ canonicalName: "reason_code", wireName: "reasonCode", aliases: Object.freeze([] as string[]) }),
        "authentication_method": Object.freeze({ canonicalName: "authentication_method", wireName: "authenticationMethod", aliases: Object.freeze([] as string[]) }),
        "request_reference": Object.freeze({ canonicalName: "request_reference", wireName: "requestReference", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "InvitationState": Object.freeze({
      entityType: "InvitationState",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "iam_platform": Object.freeze({ canonicalName: "iam_platform", wireName: "iamPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "TeamInvitation": Object.freeze({
      entityType: "TeamInvitation",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "tenant_team": Object.freeze({ canonicalName: "tenant_team", wireName: "tenantTeam", aliases: Object.freeze([] as string[]) }),
        "invited_by": Object.freeze({ canonicalName: "invited_by", wireName: "invitedBy", aliases: Object.freeze([] as string[]) }),
        "invited_email": Object.freeze({ canonicalName: "invited_email", wireName: "invitedEmail", aliases: Object.freeze([] as string[]) }),
        "intended_role": Object.freeze({ canonicalName: "intended_role", wireName: "intendedRole", aliases: Object.freeze([] as string[]) }),
        "invitation_state": Object.freeze({ canonicalName: "invitation_state", wireName: "invitationState", aliases: Object.freeze([] as string[]) }),
        "invitation_digest": Object.freeze({ canonicalName: "invitation_digest", wireName: "invitationDigest", aliases: Object.freeze([] as string[]) }),
        "expires_at": Object.freeze({ canonicalName: "expires_at", wireName: "expiresAt", aliases: Object.freeze([] as string[]) }),
        "accepted_by": Object.freeze({ canonicalName: "accepted_by", wireName: "acceptedBy", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    })
  }),
});

/** Passive generated metadata manifest. It never modifies the database schema. */
export const GENERATED_RUNTIME_MODULE = new RuntimeModule(ENTITY_SCHEMAS, {
  "IamPlatform": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["platform_name"] === undefined) || mutation.payload["platform_name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("platform_name") });
      if (mutation.payload["platform_name"] != null && [...String(mutation.payload["platform_name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("platform_name"), inputValue: mutation.payload["platform_name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "AccountState": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "TeamState": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "MembershipState": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });


    },
  },
  "RoleDefinition": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });


    },
  },
  "UserAccount": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }



      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });

      if ((mutation.action === "Create" && mutation.payload["github_username"] === undefined) || mutation.payload["github_username"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("github_username") });
      if (mutation.payload["github_username"] != null && [...String(mutation.payload["github_username"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("github_username"), inputValue: mutation.payload["github_username"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["verified_email"] === undefined) || mutation.payload["verified_email"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("verified_email") });
      if (mutation.payload["verified_email"] != null && [...String(mutation.payload["verified_email"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("verified_email"), inputValue: mutation.payload["verified_email"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["account_state"] === undefined) || mutation.payload["account_state"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("account_state") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });

      if ((mutation.action === "Create" && mutation.payload["github_subject"] === undefined) || mutation.payload["github_subject"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("github_subject") });
      if (mutation.payload["github_subject"] != null && [...String(mutation.payload["github_subject"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("github_subject"), inputValue: mutation.payload["github_subject"], systemValue: 100 });


    },
  },
  "TenantTeam": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });

      if ((mutation.action === "Create" && mutation.payload["team_name"] === undefined) || mutation.payload["team_name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("team_name") });
      if (mutation.payload["team_name"] != null && [...String(mutation.payload["team_name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("team_name"), inputValue: mutation.payload["team_name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["team_slug"] === undefined) || mutation.payload["team_slug"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("team_slug") });
      if (mutation.payload["team_slug"] != null && [...String(mutation.payload["team_slug"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("team_slug"), inputValue: mutation.payload["team_slug"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["owner_user"] === undefined) || mutation.payload["owner_user"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("owner_user") });

      if ((mutation.action === "Create" && mutation.payload["team_state"] === undefined) || mutation.payload["team_state"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("team_state") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "TeamMembership": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["tenant_team"] === undefined) || mutation.payload["tenant_team"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("tenant_team") });

      if ((mutation.action === "Create" && mutation.payload["user_account"] === undefined) || mutation.payload["user_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("user_account") });

      if ((mutation.action === "Create" && mutation.payload["membership_state"] === undefined) || mutation.payload["membership_state"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("membership_state") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "MembershipRole": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["team_membership"] === undefined) || mutation.payload["team_membership"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("team_membership") });

      if ((mutation.action === "Create" && mutation.payload["role_definition"] === undefined) || mutation.payload["role_definition"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("role_definition") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "PermissionDefinition": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });

      if ((mutation.action === "Create" && mutation.payload["permission_code"] === undefined) || mutation.payload["permission_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("permission_code") });
      if (mutation.payload["permission_code"] != null && [...String(mutation.payload["permission_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("permission_code"), inputValue: mutation.payload["permission_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["module_code"] === undefined) || mutation.payload["module_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("module_code") });
      if (mutation.payload["module_code"] != null && [...String(mutation.payload["module_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("module_code"), inputValue: mutation.payload["module_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_name"] === undefined) || mutation.payload["display_name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_name") });
      if (mutation.payload["display_name"] != null && [...String(mutation.payload["display_name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("display_name"), inputValue: mutation.payload["display_name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "RolePermission": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["role_definition"] === undefined) || mutation.payload["role_definition"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("role_definition") });

      if ((mutation.action === "Create" && mutation.payload["permission_definition"] === undefined) || mutation.payload["permission_definition"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("permission_definition") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "AccessChangeRecord": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }



      if ((mutation.action === "Create" && mutation.payload["tenant_team"] === undefined) || mutation.payload["tenant_team"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("tenant_team") });


      if ((mutation.action === "Create" && mutation.payload["action_code"] === undefined) || mutation.payload["action_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("action_code") });
      if (mutation.payload["action_code"] != null && [...String(mutation.payload["action_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("action_code"), inputValue: mutation.payload["action_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["resource_kind"] === undefined) || mutation.payload["resource_kind"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("resource_kind") });
      if (mutation.payload["resource_kind"] != null && [...String(mutation.payload["resource_kind"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("resource_kind"), inputValue: mutation.payload["resource_kind"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["resource_reference"] === undefined) || mutation.payload["resource_reference"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("resource_reference") });
      if (mutation.payload["resource_reference"] != null && [...String(mutation.payload["resource_reference"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("resource_reference"), inputValue: mutation.payload["resource_reference"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["previous_summary"] === undefined) || mutation.payload["previous_summary"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("previous_summary") });
      if (mutation.payload["previous_summary"] != null && [...String(mutation.payload["previous_summary"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("previous_summary"), inputValue: mutation.payload["previous_summary"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["next_summary"] === undefined) || mutation.payload["next_summary"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("next_summary") });
      if (mutation.payload["next_summary"] != null && [...String(mutation.payload["next_summary"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("next_summary"), inputValue: mutation.payload["next_summary"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["reason_text"] === undefined) || mutation.payload["reason_text"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("reason_text") });
      if (mutation.payload["reason_text"] != null && [...String(mutation.payload["reason_text"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("reason_text"), inputValue: mutation.payload["reason_text"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["request_reference"] === undefined) || mutation.payload["request_reference"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("request_reference") });
      if (mutation.payload["request_reference"] != null && [...String(mutation.payload["request_reference"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("request_reference"), inputValue: mutation.payload["request_reference"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });

      if ((mutation.action === "Create" && mutation.payload["action_operator"] === undefined) || mutation.payload["action_operator"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("action_operator") });


    },
  },
  "OwnershipTransferState": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "OwnershipTransfer": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["tenant_team"] === undefined) || mutation.payload["tenant_team"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("tenant_team") });

      if ((mutation.action === "Create" && mutation.payload["initiating_owner"] === undefined) || mutation.payload["initiating_owner"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("initiating_owner") });

      if ((mutation.action === "Create" && mutation.payload["recipient_user"] === undefined) || mutation.payload["recipient_user"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("recipient_user") });

      if ((mutation.action === "Create" && mutation.payload["recipient_membership"] === undefined) || mutation.payload["recipient_membership"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("recipient_membership") });

      if ((mutation.action === "Create" && mutation.payload["transfer_state"] === undefined) || mutation.payload["transfer_state"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("transfer_state") });

      if ((mutation.action === "Create" && mutation.payload["expires_at"] === undefined) || mutation.payload["expires_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("expires_at") });
      if (mutation.payload["expires_at"] != null && [...String(mutation.payload["expires_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("expires_at"), inputValue: mutation.payload["expires_at"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "LoginSession": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["user_account"] === undefined) || mutation.payload["user_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("user_account") });

      if ((mutation.action === "Create" && mutation.payload["session_digest"] === undefined) || mutation.payload["session_digest"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("session_digest") });
      if (mutation.payload["session_digest"] != null && [...String(mutation.payload["session_digest"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("session_digest"), inputValue: mutation.payload["session_digest"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["expires_at"] === undefined) || mutation.payload["expires_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("expires_at") });
      if (mutation.payload["expires_at"] != null && [...String(mutation.payload["expires_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("expires_at"), inputValue: mutation.payload["expires_at"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["revoked_flag"] === undefined) || mutation.payload["revoked_flag"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("revoked_flag") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "OauthFlow": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });

      if ((mutation.action === "Create" && mutation.payload["state_digest"] === undefined) || mutation.payload["state_digest"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("state_digest") });
      if (mutation.payload["state_digest"] != null && [...String(mutation.payload["state_digest"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("state_digest"), inputValue: mutation.payload["state_digest"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["browser_digest"] === undefined) || mutation.payload["browser_digest"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("browser_digest") });
      if (mutation.payload["browser_digest"] != null && [...String(mutation.payload["browser_digest"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("browser_digest"), inputValue: mutation.payload["browser_digest"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["proof_challenge"] === undefined) || mutation.payload["proof_challenge"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("proof_challenge") });
      if (mutation.payload["proof_challenge"] != null && [...String(mutation.payload["proof_challenge"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("proof_challenge"), inputValue: mutation.payload["proof_challenge"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["expires_at"] === undefined) || mutation.payload["expires_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("expires_at") });
      if (mutation.payload["expires_at"] != null && [...String(mutation.payload["expires_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("expires_at"), inputValue: mutation.payload["expires_at"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["consumed_flag"] === undefined) || mutation.payload["consumed_flag"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("consumed_flag") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "AuthenticationEvent": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });


      if ((mutation.action === "Create" && mutation.payload["event_code"] === undefined) || mutation.payload["event_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("event_code") });
      if (mutation.payload["event_code"] != null && [...String(mutation.payload["event_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("event_code"), inputValue: mutation.payload["event_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["outcome_code"] === undefined) || mutation.payload["outcome_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("outcome_code") });
      if (mutation.payload["outcome_code"] != null && [...String(mutation.payload["outcome_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("outcome_code"), inputValue: mutation.payload["outcome_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["reason_code"] === undefined) || mutation.payload["reason_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("reason_code") });
      if (mutation.payload["reason_code"] != null && [...String(mutation.payload["reason_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("reason_code"), inputValue: mutation.payload["reason_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["authentication_method"] === undefined) || mutation.payload["authentication_method"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("authentication_method") });
      if (mutation.payload["authentication_method"] != null && [...String(mutation.payload["authentication_method"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("authentication_method"), inputValue: mutation.payload["authentication_method"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["request_reference"] === undefined) || mutation.payload["request_reference"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("request_reference") });
      if (mutation.payload["request_reference"] != null && [...String(mutation.payload["request_reference"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("request_reference"), inputValue: mutation.payload["request_reference"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "InvitationState": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["iam_platform"] === undefined) || mutation.payload["iam_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "TeamInvitation": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["tenant_team"] === undefined) || mutation.payload["tenant_team"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("tenant_team") });

      if ((mutation.action === "Create" && mutation.payload["invited_by"] === undefined) || mutation.payload["invited_by"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("invited_by") });

      if ((mutation.action === "Create" && mutation.payload["invited_email"] === undefined) || mutation.payload["invited_email"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("invited_email") });
      if (mutation.payload["invited_email"] != null && [...String(mutation.payload["invited_email"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("invited_email"), inputValue: mutation.payload["invited_email"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["intended_role"] === undefined) || mutation.payload["intended_role"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("intended_role") });

      if ((mutation.action === "Create" && mutation.payload["invitation_state"] === undefined) || mutation.payload["invitation_state"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("invitation_state") });

      if ((mutation.action === "Create" && mutation.payload["invitation_digest"] === undefined) || mutation.payload["invitation_digest"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("invitation_digest") });
      if (mutation.payload["invitation_digest"] != null && [...String(mutation.payload["invitation_digest"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("invitation_digest"), inputValue: mutation.payload["invitation_digest"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["expires_at"] === undefined) || mutation.payload["expires_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("expires_at") });
      if (mutation.payload["expires_at"] != null && [...String(mutation.payload["expires_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("expires_at"), inputValue: mutation.payload["expires_at"], systemValue: 100 });


      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  }
}, { ...{
  defaultDomainRoot: { entity: "IamPlatform", id: "1", values: { "platformName": "TeaQL IAM", "createTime": "createTime()", "updateTime": "updateTime()" } },
  constants: [
    { entity: "AccountState", id: "1001", values: { "iamPlatform": "1", "name": "Active", "code": "ACTIVE", "displayOrder": decimal("1"), "color": "#16A34A", "progress": decimal("0") } },
    { entity: "AccountState", id: "1002", values: { "iamPlatform": "1", "name": "Suspended", "code": "SUSPENDED", "displayOrder": decimal("2"), "color": "#F59E0B", "progress": decimal("0") } },
    { entity: "AccountState", id: "1003", values: { "iamPlatform": "1", "name": "Closed", "code": "CLOSED", "displayOrder": decimal("3"), "color": "#6B7280", "progress": decimal("100") } },
    { entity: "TeamState", id: "1001", values: { "iamPlatform": "1", "name": "Active", "code": "ACTIVE", "displayOrder": decimal("1"), "color": "#16A34A", "progress": decimal("0") } },
    { entity: "TeamState", id: "1002", values: { "iamPlatform": "1", "name": "Suspended", "code": "SUSPENDED", "displayOrder": decimal("2"), "color": "#F59E0B", "progress": decimal("0") } },
    { entity: "TeamState", id: "1003", values: { "iamPlatform": "1", "name": "Closed", "code": "CLOSED", "displayOrder": decimal("3"), "color": "#6B7280", "progress": decimal("100") } },
    { entity: "MembershipState", id: "1001", values: { "iamPlatform": "1", "name": "Active", "code": "ACTIVE", "displayOrder": decimal("1") } },
    { entity: "MembershipState", id: "1002", values: { "iamPlatform": "1", "name": "Suspended", "code": "SUSPENDED", "displayOrder": decimal("2") } },
    { entity: "MembershipState", id: "1003", values: { "iamPlatform": "1", "name": "Removed", "code": "REMOVED", "displayOrder": decimal("3") } },
    { entity: "RoleDefinition", id: "1001", values: { "iamPlatform": "1", "name": "Owner", "code": "OWNER", "displayOrder": decimal("1") } },
    { entity: "RoleDefinition", id: "1002", values: { "iamPlatform": "1", "name": "Admin", "code": "ADMIN", "displayOrder": decimal("2") } },
    { entity: "RoleDefinition", id: "1003", values: { "iamPlatform": "1", "name": "Developer", "code": "DEVELOPER", "displayOrder": decimal("3") } },
    { entity: "RoleDefinition", id: "1004", values: { "iamPlatform": "1", "name": "Finance", "code": "FINANCE", "displayOrder": decimal("4") } },
    { entity: "OwnershipTransferState", id: "1001", values: { "iamPlatform": "1", "name": "Pending", "code": "PENDING", "displayOrder": decimal("1"), "color": "#F59E0B", "progress": decimal("0") } },
    { entity: "OwnershipTransferState", id: "1002", values: { "iamPlatform": "1", "name": "Accepted", "code": "ACCEPTED", "displayOrder": decimal("2"), "color": "#16A34A", "progress": decimal("100") } },
    { entity: "OwnershipTransferState", id: "1003", values: { "iamPlatform": "1", "name": "Cancelled", "code": "CANCELLED", "displayOrder": decimal("3"), "color": "#6B7280", "progress": decimal("100") } },
    { entity: "OwnershipTransferState", id: "1004", values: { "iamPlatform": "1", "name": "Declined", "code": "DECLINED", "displayOrder": decimal("4"), "color": "#6B7280", "progress": decimal("100") } },
    { entity: "InvitationState", id: "1001", values: { "iamPlatform": "1", "name": "Pending", "code": "PENDING", "displayOrder": decimal("1"), "color": "#F59E0B", "progress": decimal("0") } },
    { entity: "InvitationState", id: "1002", values: { "iamPlatform": "1", "name": "Accepted", "code": "ACCEPTED", "displayOrder": decimal("2"), "color": "#16A34A", "progress": decimal("100") } },
    { entity: "InvitationState", id: "1003", values: { "iamPlatform": "1", "name": "Revoked", "code": "REVOKED", "displayOrder": decimal("3"), "color": "#6B7280", "progress": decimal("100") } },
    { entity: "InvitationState", id: "1004", values: { "iamPlatform": "1", "name": "Declined", "code": "DECLINED", "displayOrder": decimal("4"), "color": "#6B7280", "progress": decimal("100") } },
    { entity: "InvitationState", id: "1005", values: { "iamPlatform": "1", "name": "Expired", "code": "EXPIRED", "displayOrder": decimal("5"), "color": "#6B7280", "progress": decimal("100") } }
  ]
}, ensure: ensureGeneratedBootstrap }).withCheckerPresentation(CheckerPresentationModel.fromJson("{\"schema\":\"teaql.checker-model/v1\",\"revision\":\"sha256:ece17778f85d6a6dcd4eb6dcf7458a02e9e7c7e937f3d4d32f86e3f05067ef37\",\"entities\":{\"AccessChangeRecord\":{\"labels\":{\"en\":\"Access Change Record\"},\"fields\":[{\"name\":\"action_code\",\"labels\":{\"en\":\"action code\"},\"aliases\":[\"ActionCode\",\"actionCode\"]},{\"name\":\"action_operator\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"ActionOperator\",\"actionOperator\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"next_summary\",\"labels\":{\"en\":\"next summary\"},\"aliases\":[\"NextSummary\",\"nextSummary\"]},{\"name\":\"previous_summary\",\"labels\":{\"en\":\"previous summary\"},\"aliases\":[\"PreviousSummary\",\"previousSummary\"]},{\"name\":\"reason_text\",\"labels\":{\"en\":\"reason text\"},\"aliases\":[\"ReasonText\",\"reasonText\"]},{\"name\":\"request_reference\",\"labels\":{\"en\":\"request reference\"},\"aliases\":[\"RequestReference\",\"requestReference\"]},{\"name\":\"resource_kind\",\"labels\":{\"en\":\"resource kind\"},\"aliases\":[\"ResourceKind\",\"resourceKind\"]},{\"name\":\"resource_reference\",\"labels\":{\"en\":\"resource reference\"},\"aliases\":[\"ResourceReference\",\"resourceReference\"]},{\"name\":\"subject_user\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"SubjectUser\",\"subjectUser\"]},{\"name\":\"tenant_team\",\"targetType\":\"TenantTeam\",\"labels\":{\"en\":\"Tenant Team\"},\"aliases\":[\"TenantTeam\",\"tenantTeam\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"AccountState\":{\"labels\":{\"en\":\"Account State\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"user_account_list\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"UserAccountList\",\"userAccountList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"AuthenticationEvent\":{\"labels\":{\"en\":\"Authentication Event\"},\"fields\":[{\"name\":\"authentication_method\",\"labels\":{\"en\":\"authentication method\"},\"aliases\":[\"AuthenticationMethod\",\"authenticationMethod\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"event_code\",\"labels\":{\"en\":\"event code\"},\"aliases\":[\"EventCode\",\"eventCode\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"outcome_code\",\"labels\":{\"en\":\"outcome code\"},\"aliases\":[\"OutcomeCode\",\"outcomeCode\"]},{\"name\":\"reason_code\",\"labels\":{\"en\":\"reason code\"},\"aliases\":[\"ReasonCode\",\"reasonCode\"]},{\"name\":\"request_reference\",\"labels\":{\"en\":\"request reference\"},\"aliases\":[\"RequestReference\",\"requestReference\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"user_account\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"UserAccount\",\"userAccount\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"IamPlatform\":{\"labels\":{\"en\":\"Iam Platform\"},\"fields\":[{\"name\":\"account_state_list\",\"targetType\":\"AccountState\",\"labels\":{\"en\":\"Account State\"},\"aliases\":[\"AccountStateList\",\"accountStateList\"]},{\"name\":\"authentication_event_list\",\"targetType\":\"AuthenticationEvent\",\"labels\":{\"en\":\"Authentication Event\"},\"aliases\":[\"AuthenticationEventList\",\"authenticationEventList\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"invitation_state_list\",\"targetType\":\"InvitationState\",\"labels\":{\"en\":\"Invitation State\"},\"aliases\":[\"InvitationStateList\",\"invitationStateList\"]},{\"name\":\"membership_state_list\",\"targetType\":\"MembershipState\",\"labels\":{\"en\":\"Membership State\"},\"aliases\":[\"MembershipStateList\",\"membershipStateList\"]},{\"name\":\"oauth_flow_list\",\"targetType\":\"OauthFlow\",\"labels\":{\"en\":\"OAuth Flow\"},\"aliases\":[\"OauthFlowList\",\"oauthFlowList\"]},{\"name\":\"ownership_transfer_state_list\",\"targetType\":\"OwnershipTransferState\",\"labels\":{\"en\":\"Ownership Transfer State\"},\"aliases\":[\"OwnershipTransferStateList\",\"ownershipTransferStateList\"]},{\"name\":\"permission_definition_list\",\"targetType\":\"PermissionDefinition\",\"labels\":{\"en\":\"Permission Definition\"},\"aliases\":[\"PermissionDefinitionList\",\"permissionDefinitionList\"]},{\"name\":\"platform_name\",\"labels\":{\"en\":\"platform name\"},\"aliases\":[\"PlatformName\",\"platformName\"]},{\"name\":\"role_definition_list\",\"targetType\":\"RoleDefinition\",\"labels\":{\"en\":\"Role Definition\"},\"aliases\":[\"RoleDefinitionList\",\"roleDefinitionList\"]},{\"name\":\"team_state_list\",\"targetType\":\"TeamState\",\"labels\":{\"en\":\"Team State\"},\"aliases\":[\"TeamStateList\",\"teamStateList\"]},{\"name\":\"tenant_team_list\",\"targetType\":\"TenantTeam\",\"labels\":{\"en\":\"Tenant Team\"},\"aliases\":[\"TenantTeamList\",\"tenantTeamList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"user_account_list\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"UserAccountList\",\"userAccountList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"InvitationState\":{\"labels\":{\"en\":\"Invitation State\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"team_invitation_list\",\"targetType\":\"TeamInvitation\",\"labels\":{\"en\":\"Team Invitation\"},\"aliases\":[\"TeamInvitationList\",\"teamInvitationList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"LoginSession\":{\"labels\":{\"en\":\"Login Session\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"expires_at\",\"labels\":{\"en\":\"expires at\",\"zh-CN\":\"2026-12-03T00\"},\"aliases\":[\"ExpiresAt\",\"expiresAt\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"revoked_flag\",\"labels\":{\"en\":\"revoked flag\"},\"aliases\":[\"RevokedFlag\",\"revokedFlag\"]},{\"name\":\"session_digest\",\"labels\":{\"en\":\"session digest\"},\"aliases\":[\"SessionDigest\",\"sessionDigest\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"user_account\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"UserAccount\",\"userAccount\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"MembershipRole\":{\"labels\":{\"en\":\"Membership Role\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"role_definition\",\"targetType\":\"RoleDefinition\",\"labels\":{\"en\":\"Role Definition\"},\"aliases\":[\"RoleDefinition\",\"roleDefinition\"]},{\"name\":\"team_membership\",\"targetType\":\"TeamMembership\",\"labels\":{\"en\":\"Team Membership\"},\"aliases\":[\"TeamMembership\",\"teamMembership\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"MembershipState\":{\"labels\":{\"en\":\"Membership State\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"team_membership_list\",\"targetType\":\"TeamMembership\",\"labels\":{\"en\":\"Team Membership\"},\"aliases\":[\"TeamMembershipList\",\"teamMembershipList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"OauthFlow\":{\"labels\":{\"en\":\"OAuth Flow\"},\"fields\":[{\"name\":\"browser_digest\",\"labels\":{\"en\":\"browser digest\"},\"aliases\":[\"BrowserDigest\",\"browserDigest\"]},{\"name\":\"consumed_flag\",\"labels\":{\"en\":\"consumed flag\"},\"aliases\":[\"ConsumedFlag\",\"consumedFlag\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"expires_at\",\"labels\":{\"en\":\"expires at\",\"zh-CN\":\"2026-11-26T10\"},\"aliases\":[\"ExpiresAt\",\"expiresAt\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"proof_challenge\",\"labels\":{\"en\":\"proof challenge\"},\"aliases\":[\"ProofChallenge\",\"proofChallenge\"]},{\"name\":\"state_digest\",\"labels\":{\"en\":\"state digest\"},\"aliases\":[\"StateDigest\",\"stateDigest\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"OwnershipTransfer\":{\"labels\":{\"en\":\"Ownership Transfer\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"expires_at\",\"labels\":{\"en\":\"expires at\",\"zh-CN\":\"2026-12-03T00\"},\"aliases\":[\"ExpiresAt\",\"expiresAt\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"initiating_owner\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"InitiatingOwner\",\"initiatingOwner\"]},{\"name\":\"recipient_membership\",\"targetType\":\"TeamMembership\",\"labels\":{\"en\":\"Team Membership\"},\"aliases\":[\"RecipientMembership\",\"recipientMembership\"]},{\"name\":\"recipient_user\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"RecipientUser\",\"recipientUser\"]},{\"name\":\"tenant_team\",\"targetType\":\"TenantTeam\",\"labels\":{\"en\":\"Tenant Team\"},\"aliases\":[\"TenantTeam\",\"tenantTeam\"]},{\"name\":\"transfer_state\",\"targetType\":\"OwnershipTransferState\",\"labels\":{\"en\":\"Ownership Transfer State\"},\"aliases\":[\"TransferState\",\"transferState\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"OwnershipTransferState\":{\"labels\":{\"en\":\"Ownership Transfer State\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"ownership_transfer_list\",\"targetType\":\"OwnershipTransfer\",\"labels\":{\"en\":\"Ownership Transfer\"},\"aliases\":[\"OwnershipTransferList\",\"ownershipTransferList\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"PermissionDefinition\":{\"labels\":{\"en\":\"Permission Definition\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"display_name\",\"labels\":{\"en\":\"display name\"},\"aliases\":[\"DisplayName\",\"displayName\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"module_code\",\"labels\":{\"en\":\"module code\"},\"aliases\":[\"ModuleCode\",\"moduleCode\"]},{\"name\":\"permission_code\",\"labels\":{\"en\":\"permission code\"},\"aliases\":[\"PermissionCode\",\"permissionCode\"]},{\"name\":\"role_permission_list\",\"targetType\":\"RolePermission\",\"labels\":{\"en\":\"Role Permission\"},\"aliases\":[\"RolePermissionList\",\"rolePermissionList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"RoleDefinition\":{\"labels\":{\"en\":\"Role Definition\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"membership_role_list\",\"targetType\":\"MembershipRole\",\"labels\":{\"en\":\"Membership Role\"},\"aliases\":[\"MembershipRoleList\",\"membershipRoleList\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"role_permission_list\",\"targetType\":\"RolePermission\",\"labels\":{\"en\":\"Role Permission\"},\"aliases\":[\"RolePermissionList\",\"rolePermissionList\"]},{\"name\":\"team_invitation_list\",\"targetType\":\"TeamInvitation\",\"labels\":{\"en\":\"Team Invitation\"},\"aliases\":[\"TeamInvitationList\",\"teamInvitationList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"RolePermission\":{\"labels\":{\"en\":\"Role Permission\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"permission_definition\",\"targetType\":\"PermissionDefinition\",\"labels\":{\"en\":\"Permission Definition\"},\"aliases\":[\"PermissionDefinition\",\"permissionDefinition\"]},{\"name\":\"role_definition\",\"targetType\":\"RoleDefinition\",\"labels\":{\"en\":\"Role Definition\"},\"aliases\":[\"RoleDefinition\",\"roleDefinition\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"TeamInvitation\":{\"labels\":{\"en\":\"Team Invitation\"},\"fields\":[{\"name\":\"accepted_by\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"AcceptedBy\",\"acceptedBy\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"expires_at\",\"labels\":{\"en\":\"expires at\",\"zh-CN\":\"2026-12-31T10\"},\"aliases\":[\"ExpiresAt\",\"expiresAt\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"intended_role\",\"targetType\":\"RoleDefinition\",\"labels\":{\"en\":\"Role Definition\"},\"aliases\":[\"IntendedRole\",\"intendedRole\"]},{\"name\":\"invitation_digest\",\"labels\":{\"en\":\"invitation digest\"},\"aliases\":[\"InvitationDigest\",\"invitationDigest\"]},{\"name\":\"invitation_state\",\"targetType\":\"InvitationState\",\"labels\":{\"en\":\"Invitation State\"},\"aliases\":[\"InvitationState\",\"invitationState\"]},{\"name\":\"invited_by\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"InvitedBy\",\"invitedBy\"]},{\"name\":\"invited_email\",\"labels\":{\"en\":\"invited email\"},\"aliases\":[\"InvitedEmail\",\"invitedEmail\"]},{\"name\":\"tenant_team\",\"targetType\":\"TenantTeam\",\"labels\":{\"en\":\"Tenant Team\"},\"aliases\":[\"TenantTeam\",\"tenantTeam\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"TeamMembership\":{\"labels\":{\"en\":\"Team Membership\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"membership_role_list\",\"targetType\":\"MembershipRole\",\"labels\":{\"en\":\"Membership Role\"},\"aliases\":[\"MembershipRoleList\",\"membershipRoleList\"]},{\"name\":\"membership_state\",\"targetType\":\"MembershipState\",\"labels\":{\"en\":\"Membership State\"},\"aliases\":[\"MembershipState\",\"membershipState\"]},{\"name\":\"ownership_transfer_list\",\"targetType\":\"OwnershipTransfer\",\"labels\":{\"en\":\"Ownership Transfer\"},\"aliases\":[\"OwnershipTransferList\",\"ownershipTransferList\"]},{\"name\":\"tenant_team\",\"targetType\":\"TenantTeam\",\"labels\":{\"en\":\"Tenant Team\"},\"aliases\":[\"TenantTeam\",\"tenantTeam\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"user_account\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"UserAccount\",\"userAccount\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"TeamState\":{\"labels\":{\"en\":\"Team State\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"tenant_team_list\",\"targetType\":\"TenantTeam\",\"labels\":{\"en\":\"Tenant Team\"},\"aliases\":[\"TenantTeamList\",\"tenantTeamList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"TenantTeam\":{\"labels\":{\"en\":\"Tenant Team\"},\"fields\":[{\"name\":\"access_change_record_list\",\"targetType\":\"AccessChangeRecord\",\"labels\":{\"en\":\"Access Change Record\"},\"aliases\":[\"AccessChangeRecordList\",\"accessChangeRecordList\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"owner_user\",\"targetType\":\"UserAccount\",\"labels\":{\"en\":\"User Account\"},\"aliases\":[\"OwnerUser\",\"ownerUser\"]},{\"name\":\"ownership_transfer_list\",\"targetType\":\"OwnershipTransfer\",\"labels\":{\"en\":\"Ownership Transfer\"},\"aliases\":[\"OwnershipTransferList\",\"ownershipTransferList\"]},{\"name\":\"team_invitation_list\",\"targetType\":\"TeamInvitation\",\"labels\":{\"en\":\"Team Invitation\"},\"aliases\":[\"TeamInvitationList\",\"teamInvitationList\"]},{\"name\":\"team_membership_list\",\"targetType\":\"TeamMembership\",\"labels\":{\"en\":\"Team Membership\"},\"aliases\":[\"TeamMembershipList\",\"teamMembershipList\"]},{\"name\":\"team_name\",\"labels\":{\"en\":\"team name\"},\"aliases\":[\"TeamName\",\"teamName\"]},{\"name\":\"team_slug\",\"labels\":{\"en\":\"team slug\"},\"aliases\":[\"TeamSlug\",\"teamSlug\"]},{\"name\":\"team_state\",\"targetType\":\"TeamState\",\"labels\":{\"en\":\"Team State\"},\"aliases\":[\"TeamState\",\"teamState\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"UserAccount\":{\"labels\":{\"en\":\"User Account\"},\"fields\":[{\"name\":\"access_change_record_list_as_action_operator\",\"targetType\":\"AccessChangeRecord\",\"labels\":{\"en\":\"Access Change Record as User Account\"},\"aliases\":[\"AccessChangeRecordListAsActionOperator\",\"accessChangeRecordListAsActionOperator\"]},{\"name\":\"access_change_record_list_as_subject_user\",\"targetType\":\"AccessChangeRecord\",\"labels\":{\"en\":\"Access Change Record as User Account\"},\"aliases\":[\"AccessChangeRecordListAsSubjectUser\",\"accessChangeRecordListAsSubjectUser\"]},{\"name\":\"account_state\",\"targetType\":\"AccountState\",\"labels\":{\"en\":\"Account State\"},\"aliases\":[\"AccountState\",\"accountState\"]},{\"name\":\"authentication_event_list\",\"targetType\":\"AuthenticationEvent\",\"labels\":{\"en\":\"Authentication Event\"},\"aliases\":[\"AuthenticationEventList\",\"authenticationEventList\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"github_subject\",\"labels\":{\"en\":\"github subject\"},\"aliases\":[\"GithubSubject\",\"githubSubject\"]},{\"name\":\"github_username\",\"labels\":{\"en\":\"github username\"},\"aliases\":[\"GithubUsername\",\"githubUsername\"]},{\"name\":\"iam_platform\",\"targetType\":\"IamPlatform\",\"labels\":{\"en\":\"Iam Platform\"},\"aliases\":[\"IamPlatform\",\"iamPlatform\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"login_session_list\",\"targetType\":\"LoginSession\",\"labels\":{\"en\":\"Login Session\"},\"aliases\":[\"LoginSessionList\",\"loginSessionList\"]},{\"name\":\"ownership_transfer_list_as_initiating_owner\",\"targetType\":\"OwnershipTransfer\",\"labels\":{\"en\":\"Ownership Transfer as User Account\"},\"aliases\":[\"OwnershipTransferListAsInitiatingOwner\",\"ownershipTransferListAsInitiatingOwner\"]},{\"name\":\"ownership_transfer_list_as_recipient_user\",\"targetType\":\"OwnershipTransfer\",\"labels\":{\"en\":\"Ownership Transfer as User Account\"},\"aliases\":[\"OwnershipTransferListAsRecipientUser\",\"ownershipTransferListAsRecipientUser\"]},{\"name\":\"team_invitation_list_as_accepted_by\",\"targetType\":\"TeamInvitation\",\"labels\":{\"en\":\"Team Invitation as User Account\"},\"aliases\":[\"TeamInvitationListAsAcceptedBy\",\"teamInvitationListAsAcceptedBy\"]},{\"name\":\"team_invitation_list_as_invited_by\",\"targetType\":\"TeamInvitation\",\"labels\":{\"en\":\"Team Invitation as User Account\"},\"aliases\":[\"TeamInvitationListAsInvitedBy\",\"teamInvitationListAsInvitedBy\"]},{\"name\":\"team_membership_list\",\"targetType\":\"TeamMembership\",\"labels\":{\"en\":\"Team Membership\"},\"aliases\":[\"TeamMembershipList\",\"teamMembershipList\"]},{\"name\":\"tenant_team_list\",\"targetType\":\"TenantTeam\",\"labels\":{\"en\":\"Tenant Team\"},\"aliases\":[\"TenantTeamList\",\"tenantTeamList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"verified_email\",\"labels\":{\"en\":\"verified email\"},\"aliases\":[\"VerifiedEmail\",\"verifiedEmail\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]}}}"));