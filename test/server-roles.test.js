const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const net = require('node:net');

async function unusedPort() {
  const listener = net.createServer();
  await new Promise((resolve, reject) => listener.once('error', reject).listen(0, '127.0.0.1', resolve));
  const { port } = listener.address();
  await new Promise(resolve => listener.close(resolve));
  return port;
}

function makeUser(id, role, scopeType = '', scopeId = '') {
  const salt = 'test-password-salt';
  return {
    id,
    name: id,
    username: id,
    role,
    scopeType,
    scopeId,
    scopeIds: scopeId ? [scopeId] : [],
    salt,
    passwordHash: crypto.scryptSync('test-password', salt, 64).toString('hex')
  };
}

async function login(base, username, password = 'test-password') {
  const response = await fetch(`${base}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  assert.equal(response.status, 200);
  return response.headers.get('set-cookie').split(';')[0];
}

function request(base, cookie, route, options = {}) {
  return fetch(`${base}/api${route}`, {
    ...options,
    headers: { ...(options.headers || {}), Cookie: cookie }
  });
}

test('enforces role access, report approvals, escalation closure, and assigned file scope', { timeout: 20000 }, async t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dyc-trackone-test-'));
  const dataDirectory = path.join(directory, 'data');
  const filesDirectory = path.join(dataDirectory, 'files');
  fs.mkdirSync(filesDirectory, { recursive: true });

  const state = {
    _serverVersion: 1,
    clients: [{ id: 'client-1', name: 'Client One' }, { id: 'client-2', name: 'Client Two' }],
    projects: [
      { id: 'project-1', clientId: 'client-1', name: 'Project One' },
      { id: 'project-2', clientId: 'client-2', name: 'Project Two', status: 'Completed' }
    ],
    pos: [{ id: 'po-1', projectId: 'project-1', poNo: 'PO-1', vendor: 'Vendor One' }],
    items: [
      { id: 'item-1', projectId: 'project-1', desc: 'Item One', bulkItem: false, docs: { DOC: { revs: [{ files: [{ id: 'file-one' }] }] } } },
      { id: 'legacy-tag-one', projectId: 'project-1', desc: 'Legacy duplicate one', tag: 'LEGACY-DUP', bulkItem: false },
      { id: 'legacy-tag-two', projectId: 'project-1', desc: 'Legacy duplicate two', tag: 'LEGACY-DUP', bulkItem: false },
      { id: 'item-2', projectId: 'project-2', desc: 'Item Two', bulkItem: true, qty: 5, deliveredQty: 0, docs: { DOC: { revs: [{ files: [{ id: 'file-two' }] }] } } }
    ],
    log: [],
    inspections: [],
    escalations: [
      { id: 'level-two', projectId: 'project-1', level: 2, status: 'open', openedAt: '2026-01-01' },
      { id: 'level-one', projectId: 'project-1', level: 1, status: 'open', openedAt: '2026-01-01' },
      { id: 'other-project', projectId: 'project-2', level: 2, status: 'open', openedAt: '2026-01-01' }
    ]
  };
  fs.writeFileSync(path.join(dataDirectory, 'users.json'), JSON.stringify([
    makeUser('admin', 'admin'),
    makeUser('expeditor', 'expeditor', 'client', 'client-1'),
    makeUser('manager', 'manager'),
    makeUser('management', 'management', 'project', 'project-1'),
    makeUser('client', 'client', 'project', 'project-1')
  ]));
  fs.writeFileSync(path.join(dataDirectory, 'state.json'), JSON.stringify(state));
  fs.writeFileSync(path.join(filesDirectory, 'file-one'), 'project one file');
  fs.writeFileSync(path.join(filesDirectory, 'file-two'), 'project two file');

  const port = await unusedPort();
  const base = `http://127.0.0.1:${port}`;
  const server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, DYC_DATA_DIR: dataDirectory, HOST: '127.0.0.1', PORT: String(port) },
    stdio: 'ignore'
  });
  t.after(async () => {
    if (server.exitCode === null) {
      server.kill();
      await once(server, 'exit');
    }
    fs.rmSync(directory, { recursive: true, force: true });
  });

  let ready = false;
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const response = await fetch(`${base}/api/session`);
      if (response.ok) { ready = true; break; }
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert.ok(ready, 'test server should start');

  const administrator = await login(base, 'admin');
  const uploadedPdf = Buffer.from('%PDF-1.7\nupload test');
  const uploadResponse = await request(base, administrator, '/files/upload-test-1', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/pdf',
      'X-Upload-Name': 'QAP_Rev_00_SO_4364_Reactor_APPROVED WITH COMMENTS.PDF'
    },
    body: uploadedPdf
  });
  assert.equal(uploadResponse.status, 200);
  const downloadResponse = await request(base, administrator, '/files/upload-test-1');
  assert.equal(downloadResponse.status, 200);
  assert.deepEqual(Buffer.from(await downloadResponse.arrayBuffer()), uploadedPdf);

  const protectedAdminDelete = await request(base, administrator, '/users/admin', { method: 'DELETE' });
  assert.equal(protectedAdminDelete.status, 400);
  assert.match((await protectedAdminDelete.json()).error, /last Administrator/);
  assert.equal((await request(base, administrator, '/users/missing-account', { method: 'DELETE' })).status, 404);
  const createdExpeditor = await request(base, administrator, '/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'New Expeditor',
      username: 'new.expeditor@example.com',
      password: 'new-password-123',
      role: 'expeditor',
      scopeType: 'project',
      scopeIds: ['project-1']
    })
  });
  assert.equal(createdExpeditor.status, 201);
  const expeditorAccount = (await createdExpeditor.json()).user;
  assert.deepEqual(expeditorAccount.scopeIds, ['project-1']);
  assert.equal((await request(base, administrator, `/users/${expeditorAccount.id}/assignment`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scopeType: 'project', scopeIds: ['missing-project'] })
  })).status, 400);
  const assignmentUpdate = await request(base, administrator, `/users/${expeditorAccount.id}/assignment`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scopeType: 'client', scopeIds: ['client-2'] })
  });
  assert.equal(assignmentUpdate.status, 200);
  assert.deepEqual((await assignmentUpdate.json()).user.scopeIds, ['client-2']);

  const createdVendor = await request(base, administrator, '/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'New Vendor',
      username: 'new.vendor@example.com',
      password: 'new-vendor-123',
      role: 'vendor',
      scopeType: 'po',
      scopeIds: ['po-1']
    })
  });
  assert.equal(createdVendor.status, 201);
  const vendorAccount = (await createdVendor.json()).user;
  assert.deepEqual(vendorAccount.scopeIds, ['po-1']);
  const vendorCookie = await login(base, 'new.vendor@example.com', 'new-vendor-123');
  assert.equal((await request(base, administrator, `/users/${vendorAccount.id}/assignment`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scopeType: 'project', scopeIds: ['project-1'] })
  })).status, 400);

  const oldAccountCookie = await login(base, 'new.expeditor@example.com', 'new-password-123');
  assert.equal((await (await request(base, oldAccountCookie, '/session')).json()).user.username, 'new.expeditor@example.com');
  assert.equal((await request(base, administrator, `/users/${expeditorAccount.id}/password`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: 'weak' })
  })).status, 400);
  const passwordUpdate = await request(base, administrator, `/users/${expeditorAccount.id}/password`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: 'reset-password-123' })
  });
  assert.equal(passwordUpdate.status, 200);
  assert.equal((await (await request(base, oldAccountCookie, '/session')).json()).user, null);
  const oldPasswordLogin = await fetch(`${base}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'new.expeditor@example.com', password: 'new-password-123' })
  });
  assert.equal(oldPasswordLogin.status, 401);
  const newAccountCookie = await login(base, 'new.expeditor@example.com', 'reset-password-123');
  assert.equal((await (await request(base, newAccountCookie, '/session')).json()).user.username, 'new.expeditor@example.com');
  assert.equal((await request(base, newAccountCookie, '/logout', { method: 'POST' })).status, 200);
  assert.equal((await (await request(base, newAccountCookie, '/session')).json()).user, null);
  assert.equal((await request(base, newAccountCookie, '/state')).status, 401);

  const expeditor = await login(base, 'expeditor');
  const manager = await login(base, 'manager');
  const management = await login(base, 'management');
  const client = await login(base, 'client');
  assert.equal((await request(base, manager, `/users/${expeditorAccount.id}/password`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: 'another-password-123' })
  })).status, 403);
  assert.equal((await request(base, manager, `/users/${expeditorAccount.id}/assignment`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scopeType: 'project', scopeIds: ['project-1'] })
  })).status, 403);
  assert.equal((await request(base, manager, `/users/${vendorAccount.id}`, { method: 'DELETE' })).status, 403);
  assert.equal((await request(base, administrator, `/users/${vendorAccount.id}`, { method: 'DELETE' })).status, 200);
  assert.equal((await (await request(base, vendorCookie, '/session')).json()).user, null);

  const unapproved = await request(base, expeditor, '/reports/issue', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: '2026-01-16', period: 'daily' })
  });
  assert.equal(unapproved.status, 409);

  const managementState = await request(base, management, '/state');
  assert.equal(managementState.status, 403);
  const summaryResponse = await request(base, management, '/management-summary?date=2026-01-16&period=weekly');
  assert.equal(summaryResponse.status, 200);
  const summary = (await summaryResponse.json()).summary;
  assert.deepEqual(summary.scope, { projects: 1, clients: 1 });
  assert.equal(summary.openEscalations, 2);
  assert.equal((await request(base, management, '/files/file-one')).status, 403);

  const scopedResponse = await request(base, client, '/state');
  assert.equal(scopedResponse.status, 200);
  const scoped = (await scopedResponse.json()).state;
  assert.deepEqual(scoped.projects.map(project => project.id), ['project-1']);
  assert.deepEqual(scoped.items.map(item => item.id), ['item-1', 'legacy-tag-one', 'legacy-tag-two']);
  assert.equal((await request(base, client, '/files/file-one')).status, 200);
  assert.equal((await request(base, client, '/files/file-two')).status, 404);
  assert.equal((await request(base, client, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify(scoped)
  })).status, 403);

  const managerStateResponse = await request(base, manager, '/state');
  assert.equal(managerStateResponse.status, 200);
  const managerState = (await managerStateResponse.json()).state;
  assert.equal((await request(base, manager, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify(managerState)
  })).status, 403);

  assert.equal((await request(base, manager, '/reports/approval', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify({ date: '2026-02-31', period: 'daily' })
  })).status, 400);
  const approval = await request(base, manager, '/reports/approval', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify({ date: '2026-01-16', period: 'daily' })
  });
  assert.equal(approval.status, 200);
  assert.equal((await request(base, manager, '/reports/issue', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: '2026-01-16', period: 'daily' })
  })).status, 403);

  const issued = await request(base, expeditor, '/reports/issue', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: '2026-01-16', period: 'daily' })
  });
  assert.equal(issued.status, 200);
  assert.equal((await request(base, expeditor, '/reports/issue', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: '2026-01-16', period: 'daily', scopeType: 'project', scopeId: 'project-1' })
  })).status, 409);

  const projectApproval = await request(base, manager, '/reports/approval', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify({ date: '2026-01-16', period: 'daily', scopeType: 'project', scopeId: 'project-1' })
  });
  assert.equal(projectApproval.status, 200);
  assert.equal((await request(base, expeditor, '/reports/issue', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: '2026-01-16', period: 'daily', scopeType: 'project', scopeId: 'project-1' })
  })).status, 200);

  const expeditorStateResponse = await request(base, expeditor, '/state');
  const expeditorState = (await expeditorStateResponse.json()).state;
  const incompleteCompletedProjectState = JSON.parse(JSON.stringify(expeditorState));
  incompleteCompletedProjectState.projects.push({ id: 'new-completed-project', clientId: 'client-1', name: 'Incomplete new completed project', status: 'Completed' });
  incompleteCompletedProjectState.items.push({ id: 'incomplete-completed-item', projectId: 'new-completed-project', desc: 'Incomplete item', bulkItem: true, qty: 2, deliveredQty: 0 });
  assert.equal((await request(base, expeditor, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify(incompleteCompletedProjectState)
  })).status, 400);
  const invalidNewItemState = JSON.parse(JSON.stringify(expeditorState));
  invalidNewItemState.items.push({ id: 'invalid-new-item', projectId: 'project-1', desc: 'Missing tag', bulkItem: false });
  assert.equal((await request(base, expeditor, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify(invalidNewItemState)
  })).status, 400);
  const duplicateTagState = JSON.parse(JSON.stringify(expeditorState));
  duplicateTagState.items.push({ id: 'invalid-duplicate-tag', projectId: 'project-1', desc: 'New duplicate tag', tag: 'LEGACY-DUP', bulkItem: false });
  assert.equal((await request(base, expeditor, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify(duplicateTagState)
  })).status, 400);
  const duplicateClientState = JSON.parse(JSON.stringify(expeditorState));
  duplicateClientState.clients.push({ id: 'duplicate-client', name: 'Client One' });
  assert.equal((await request(base, expeditor, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify(duplicateClientState)
  })).status, 400);
  expeditorState.clients.push({ id: 'expeditor-client', name: 'Expeditor Client' });
  const expeditorClientSave = await request(base, expeditor, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': '1' },
    body: JSON.stringify(expeditorState)
  });
  if(expeditorClientSave.status!==200) console.error(await expeditorClientSave.text());
  assert.equal(expeditorClientSave.status, 200);

  const scopedExpeditorResponse = await request(base, expeditor, '/state');
  const scopedExpeditor = (await scopedExpeditorResponse.json()).state;
  assert.ok(scopedExpeditor.clients.some(clientRecord => clientRecord.id === 'expeditor-client'));
  scopedExpeditor.sharedDocs=Object.assign({},scopedExpeditor.sharedDocs||{});
  scopedExpeditor.planChanges=Array.isArray(scopedExpeditor.planChanges)?scopedExpeditor.planChanges:[];
  scopedExpeditor.projects.push({ id: 'expeditor-project', clientId: 'expeditor-client', name: 'Expeditor Project' });
  scopedExpeditor.pos.push({ id: 'expeditor-po', projectId: 'expeditor-project', poNo: 'EXPEDITOR-PO' });
  scopedExpeditor.items.push({ id: 'expeditor-item', projectId: 'expeditor-project', poId: 'expeditor-po', docGroupId: 'expeditor-doc-group', desc: 'Expeditor Item', bulkItem: true });
  scopedExpeditor.sharedDocs['expeditor-doc-group'] = { DOC: { no: 'EXP-1', revs: [] } };
  scopedExpeditor.log.push({ id: 'expeditor-log', itemId: 'expeditor-item', projectId: 'expeditor-project', text: 'Expeditor update' });
  scopedExpeditor.inspections.push({ id: 'expeditor-inspection', itemId: 'expeditor-item', projectId: 'expeditor-project', status: 'open' });
  scopedExpeditor.escalations.push({ id: 'expeditor-escalation', itemId: 'expeditor-item', projectId: 'expeditor-project', status: 'open' });
  scopedExpeditor.planChanges.push({ id: 'expeditor-plan-change', itemId: 'expeditor-item', poId: 'expeditor-po', status: 'Pending' });
  const expeditorSave = await request(base, expeditor, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': '2' },
    body: JSON.stringify(scopedExpeditor)
  });
  if(expeditorSave.status!==200) console.error(await expeditorSave.text());
  assert.equal(expeditorSave.status, 200);
  const administratorStateResponse = await request(base, administrator, '/state');
  assert.equal(administratorStateResponse.status, 200);
  const administratorState = (await administratorStateResponse.json()).state;
  assert.ok(administratorState.clients.some(clientRecord => clientRecord.id === 'expeditor-client'));
  assert.ok(administratorState.projects.some(project => project.id === 'expeditor-project'));
  assert.ok(administratorState.pos.some(po => po.id === 'expeditor-po'));
  assert.ok(administratorState.items.some(item => item.id === 'expeditor-item'));
  assert.ok(administratorState.sharedDocs['expeditor-doc-group']);
  assert.ok(administratorState.log.some(record => record.id === 'expeditor-log'));
  assert.ok(administratorState.inspections.some(record => record.id === 'expeditor-inspection'));
  assert.ok(administratorState.escalations.some(record => record.id === 'expeditor-escalation'));
  assert.ok(administratorState.planChanges.some(record => record.id === 'expeditor-plan-change'));
  assert.ok(administratorState.projects.some(project => project.id === 'project-2'));
  assert.ok(administratorState.items.some(item => item.id === 'item-2'));
  assert.ok(administratorState.items.some(item => item.id === 'legacy-tag-one'));
  assert.ok(administratorState.items.some(item => item.id === 'legacy-tag-two'));
  const untouchedLegacyItem = administratorState.items.find(item => item.id === 'item-1');
  assert.equal(untouchedLegacyItem.bulkItem, false);
  assert.equal(untouchedLegacyItem.tag || '', '');
  const expeditorAfterSave = (await (await request(base, expeditor, '/state')).json()).state;
  assert.ok(expeditorAfterSave.projects.some(project => project.id === 'expeditor-project'));
  assert.ok(expeditorAfterSave.pos.some(po => po.id === 'expeditor-po'));
  assert.ok(expeditorAfterSave.items.some(item => item.id === 'expeditor-item'));
  const staleApproval = await request(base, expeditor, '/reports/issue', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: '2026-01-16', period: 'daily' })
  });
  assert.equal(staleApproval.status, 409);

  const closeEscalation = await request(base, manager, '/escalations/level-two/close', {
    method: 'POST',
    headers: { 'If-Match': '3' }
  });
  assert.equal(closeEscalation.status, 200);
  assert.equal((await closeEscalation.json()).escalation.status, 'closed');
  assert.equal((await request(base, manager, '/escalations/level-one/close', {
    method: 'POST',
    headers: { 'If-Match': '4' }
  })).status, 400);
  const currentAdminStateResponse = await request(base, administrator, '/state');
  const currentAdminSnapshot = await currentAdminStateResponse.json();
  currentAdminSnapshot.state.meta = Object.assign({}, currentAdminSnapshot.state.meta, { preparedBy: 'Regression test' });
  const finalAdminSave = await request(base, administrator, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': String(currentAdminSnapshot.version) },
    body: JSON.stringify(currentAdminSnapshot.state)
  });
  assert.equal(finalAdminSave.status, 200);

  const deletionGuardSnapshot = await (await request(base, administrator, '/state')).json();
  const deletionGuardState = JSON.parse(JSON.stringify(deletionGuardSnapshot.state));
  deletionGuardState.projects = deletionGuardState.projects.filter(project => project.id !== 'project-1');
  const assignedProjectDeletion = await request(base, administrator, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': String(deletionGuardSnapshot.version) },
    body: JSON.stringify(deletionGuardState)
  });
  assert.equal(assignedProjectDeletion.status, 400);
  assert.match((await assignedProjectDeletion.json()).error, /assigned to it/);

  const itemDeletionSnapshot = await (await request(base, expeditor, '/state')).json();
  const itemDeletionState = JSON.parse(JSON.stringify(itemDeletionSnapshot.state));
  itemDeletionState.items = itemDeletionState.items.filter(item => item.id !== 'expeditor-item');
  itemDeletionState.log = itemDeletionState.log.filter(record => record.itemId !== 'expeditor-item');
  itemDeletionState.inspections = itemDeletionState.inspections.filter(record => record.itemId !== 'expeditor-item');
  itemDeletionState.escalations = itemDeletionState.escalations.filter(record => record.itemId !== 'expeditor-item');
  itemDeletionState.planChanges = itemDeletionState.planChanges.filter(record => record.itemId !== 'expeditor-item');
  itemDeletionState.sharedDocs = Object.fromEntries(Object.entries(itemDeletionState.sharedDocs).filter(([id]) => id !== 'expeditor-doc-group'));
  const itemDeletion = await request(base, expeditor, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': String(itemDeletionSnapshot.version) },
    body: JSON.stringify(itemDeletionState)
  });
  assert.equal(itemDeletion.status, 200);
  const afterItemDeletion = (await (await request(base, administrator, '/state')).json()).state;
  assert.ok(!afterItemDeletion.items.some(item => item.id === 'expeditor-item'));
  assert.ok(!afterItemDeletion.log.some(record => record.id === 'expeditor-log'));
  assert.ok(!afterItemDeletion.inspections.some(record => record.itemId === 'expeditor-item'));
  assert.ok(!afterItemDeletion.escalations.some(record => record.itemId === 'expeditor-item'));
  assert.ok(!afterItemDeletion.planChanges.some(record => record.itemId === 'expeditor-item'));
  assert.ok(!afterItemDeletion.sharedDocs['expeditor-doc-group']);
  assert.ok(afterItemDeletion.projects.some(project => project.id === 'expeditor-project'));

  const scopeDeletionSnapshot = await (await request(base, expeditor, '/state')).json();
  const scopeDeletionState = JSON.parse(JSON.stringify(scopeDeletionSnapshot.state));
  scopeDeletionState.clients = scopeDeletionState.clients.filter(clientRecord => clientRecord.id !== 'expeditor-client');
  scopeDeletionState.projects = scopeDeletionState.projects.filter(project => project.id !== 'expeditor-project');
  scopeDeletionState.pos = scopeDeletionState.pos.filter(po => po.id !== 'expeditor-po');
  const scopeDeletion = await request(base, expeditor, '/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'If-Match': String(scopeDeletionSnapshot.version) },
    body: JSON.stringify(scopeDeletionState)
  });
  assert.equal(scopeDeletion.status, 200);
  const afterScopeDeletion = (await (await request(base, administrator, '/state')).json()).state;
  assert.ok(!afterScopeDeletion.clients.some(clientRecord => clientRecord.id === 'expeditor-client'));
  assert.ok(!afterScopeDeletion.projects.some(project => project.id === 'expeditor-project'));
  assert.ok(!afterScopeDeletion.pos.some(po => po.id === 'expeditor-po'));
  assert.ok(afterScopeDeletion.projects.some(project => project.id === 'project-2'));
  assert.ok(afterScopeDeletion.items.some(item => item.id === 'item-2'));
});
