"""Local structural checks only; not a substitute for TeaQL semantic evaluation."""
from pathlib import Path
import re
import xml.etree.ElementTree as ET

model = Path(__file__).resolve().parents[1] / 'models' / 'iam.xml'
root = ET.parse(model).getroot()
assert root.tag == 'root' and root.get('name') == 'iam-backend-service'
entities = {node.tag: node for node in root}
assert len(entities) == len(root), 'Duplicate entity declarations'
expected = {'iam_platform', 'user_account', 'tenant_team', 'team_membership',
            'membership_role', 'role_definition', 'permission_definition',
            'role_permission', 'access_change_record', 'account_state',
            'team_state', 'membership_state', 'ownership_transfer', 'ownership_transfer_state', 'login_session', 'oauth_flow', 'authentication_event',
            'team_invitation', 'invitation_state'}
assert entities.keys() == expected
edges = {name: set() for name in entities}
for name, entity in entities.items():
    for metadata in ('_name', '_module', '_module_key'):
        assert entity.get(metadata), (name, metadata)
    assert all(value.strip() for value in entity.attrib.values()), name
    if entity.get('_constant') == 'true':
        fields = {key for key in entity.attrib if not key.startswith('_')}
        fields -= {'create_time', 'update_time', 'iam_platform'}
        identifiers = []
        for value in entity.findall('_value'):
            assert fields <= value.attrib.keys(), (name, fields - value.attrib.keys())
            identifiers.append(value.get(entity.get('_identifier')))
        assert len(identifiers) == len(set(identifiers)), name
    else:
        assert 'id' not in entity.attrib, name
        assert not entity.findall('_value'), name
    for value in entity.attrib.values():
        match = re.fullmatch(r'([a-z_]+)\(\)\??', value)
        if match and match[1] in entities:
            edges[name].add(match[1])
visited, active = set(), set()
def visit(name):
    assert name not in active, ('Reference cycle', name)
    if name in visited:
        return
    active.add(name)
    for target in edges[name]:
        visit(target)
    active.remove(name)
    visited.add(name)
for name in edges:
    visit(name)
for name in entities:
    assert edges[name] or any(name in targets for targets in edges.values()), name
assert entities['tenant_team'].get('owner_user') == 'user_account()'
assert entities['user_account'].get('github_subject') == 'github-user-12345678'
assert 'verified_email' in entities['user_account'].get('_audit_mask_fields', '')
assert entities['access_change_record'].get('action_operator') == 'user_account()'
assert 'session_digest' in entities['login_session'].get('_audit_mask_fields', '')
assert {'state_digest', 'browser_digest', 'proof_challenge'} <= set(entities['oauth_flow'].get('_audit_mask_fields', '').split(','))
invite = entities['team_invitation']
assert invite.get('tenant_team') == 'tenant_team()' and invite.get('accepted_by') == 'user_account()?'
assert {'invited_email', 'invitation_digest'} <= set(invite.get('_audit_mask_fields', '').split(','))
assert [v.get('code') for v in entities['invitation_state']] == ['PENDING','ACCEPTED','REVOKED','DECLINED','EXPIRED']
print(f'PASS: {len(entities)} entities; XML, metadata, constants, references and DAG checks.')
print('Local structure checks only; see the invitation semantic evaluation report.')
