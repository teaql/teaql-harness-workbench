import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { IamRuntime } from '../src/iam-runtime';
import { IamService } from '../src/iam-service';
import { referenceId } from '../src/iam-policy';
import { Q } from '../src/generated/Q';

test('one user owns multiple independent organizations', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'teaql-iam-multi-org-'));
  const runtime = new IamRuntime(join(directory, 'iam.sqlite'));
  try {
    await runtime.initialize();
    const service = new IamService(runtime);
    const owner = { userId: await service.provisionUser('github-user-201', 'multi-owner', 'owner@example.com') };
    const a = await service.createTeam(owner, { name: 'Organization A', slug: 'organization-a' });
    const b = await service.createTeam(owner, { name: 'Organization B', slug: 'organization-b' });
    assert.notEqual(a.id, b.id);
    for (const organization of [a, b]) {
      const team = await Q.tenantTeams().withIdIs(organization.id).limit(1)
        .comment('Read organization ownership').purpose('Verify multiple organizations can share one owner')
        .executeForOne(runtime.context(owner.userId));
      assert.equal(referenceId(team!.ownerUser), owner.userId);
      const memberships = await Q.teamMemberships().filterByTenantTeam(organization.id).limit(2)
        .comment('Read organization members').purpose('Verify each owner has an independent membership')
        .executeForList(runtime.context(owner.userId));
      assert.equal(memberships.length, 1);
      assert.equal(referenceId(memberships[0].userAccount), owner.userId);
      assert.equal(await service.checkPermission(owner, organization.id, 'iam.members.manage'), true);
    }
  } finally {
    await runtime.close();
    await rm(directory, { recursive: true, force: true });
  }
});
