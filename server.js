const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const net = require('net');
const tls = require('tls');
const { summarizeState } = require('./executive-summary');

const app = express();
const ROOT = __dirname;
const DATA = path.resolve(process.env.DYC_DATA_DIR || path.join(ROOT, '.server-data'));
const FILES = path.join(DATA, 'files');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const sessions = new Map();

fs.mkdirSync(FILES, { recursive: true });
const readJson = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } };
const writeJson = (file, value) => { const tmp = `${file}.tmp`; fs.writeFileSync(tmp, JSON.stringify(value, null, 2)); fs.renameSync(tmp, file); };
const usersFile = path.join(DATA, 'users.json');
const stateFile = path.join(DATA, 'state.json');
const approvalsFile = path.join(DATA, 'report-approvals.json');
const users = () => readJson(usersFile, []);
const publicUser = u => u && ({ id: u.id, name: u.name, username: u.username, role: u.role, scopeType: u.scopeType || '', scopeId: u.scopeId || '', scopeIds: Array.isArray(u.scopeIds) ? u.scopeIds : (u.scopeId ? [u.scopeId] : []) });
function normalizeOptionalState(state) {
  state = state && typeof state === 'object' ? state : {};
  state.planChanges = Array.isArray(state.planChanges) ? state.planChanges : [];
  state.audit = Array.isArray(state.audit) ? state.audit : [];
  state.emailsSent = Array.isArray(state.emailsSent) ? state.emailsSent : [];
  state.escalations = Array.isArray(state.escalations) ? state.escalations : [];
  state.inspections = Array.isArray(state.inspections) ? state.inspections : [];
  state.settings = state.settings && typeof state.settings === 'object' ? state.settings : {};
  state.settings.criticalPoints = Number(state.settings.criticalPoints) || 25;
  state.settings.behindPoints = Number(state.settings.behindPoints) || 10;
  state.settings.escalationDays = Number(state.settings.escalationDays) || 7;
  state.settings.level2Days = Number(state.settings.level2Days) || 21;
  state.settings.escalationDueDays = Number(state.settings.escalationDueDays) || 3;
  state.settings.rLevel2 = Number(state.settings.rLevel2) || 3;
  state.settings.emailTypes = state.settings.emailTypes || { daily: true, level2: true, vendor: true };
  (state.items || []).forEach(item => {
    item.dispatches = Array.isArray(item.dispatches) ? item.dispatches : [];
    item.eddHistory = Array.isArray(item.eddHistory) ? item.eddHistory : [];
    item.subOrders = Array.isArray(item.subOrders) ? item.subOrders : [];
    item.itp = item.itp && typeof item.itp === 'object' ? item.itp : {};
    item.stageActualWarnings = item.stageActualWarnings && typeof item.stageActualWarnings === 'object' ? item.stageActualWarnings : {};
  });
  return state;
}
const hashPassword = (password, salt = crypto.randomBytes(16).toString('hex')) => ({ salt, hash: crypto.scryptSync(password, salt, 64).toString('hex') });
const validPassword = (password, user) => crypto.timingSafeEqual(Buffer.from(hashPassword(password, user.salt).hash, 'hex'), Buffer.from(user.passwordHash, 'hex'));
const newId = prefix => `${prefix}_${crypto.randomBytes(8).toString('hex')}`;
const cookieOptions = `Path=/; HttpOnly; SameSite=Lax${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;

app.use(express.json({ limit: '100mb' }));
app.use('/api/files/:id', express.raw({ type: '*/*', limit: '100mb' }));

function currentUser(req) {
  const token = (req.headers.cookie || '').split(';').map(x => x.trim()).find(x => x.startsWith('dycexp_session='));
  const userId = token && sessions.get(token.slice('dycexp_session='.length));
  return users().find(u => u.id === userId) || null;
}
function requireUser(req, res, admin = false) {
  const user = currentUser(req);
  if (!user) { res.status(401).json({ error: 'Sign in required.' }); return null; }
  if (admin && user.role !== 'admin') { res.status(403).json({ error: 'Administrator access required.' }); return null; }
  return user;
}
function signIn(res, user) {
  const token = crypto.randomBytes(32).toString('base64url');
  sessions.set(token, user.id);
  res.set('Set-Cookie', `dycexp_session=${token}; ${cookieOptions}`).json({ user: publicUser(user) });
}
function sendMailReminder(to, subject, text) {
  const host = process.env.DYC_SMTP_HOST;
  const port = Number(process.env.DYC_SMTP_PORT || 587);
  const user = process.env.DYC_SMTP_USER || '';
  const password = process.env.DYC_SMTP_PASSWORD || '';
  const from = process.env.DYC_SMTP_FROM || user;
  if (!host || !to) return Promise.resolve(false);
  return new Promise((resolve) => {
    const transport = port === 465 ? tls.connect({ host, port, rejectUnauthorized: true }) : net.connect({ host, port });
    let buffer = '';
    let sent = false;
    const command = value => transport.write(`${value}\r\n`);
    transport.setTimeout(15000, () => transport.destroy());
    transport.on('error', () => resolve(false));
    transport.on('close', () => resolve(sent));
    transport.on('data', chunk => {
      buffer += chunk.toString();
      if (!buffer.includes('\n')) return;
      const line = buffer.split(/\r?\n/)[0];
      buffer = buffer.slice(buffer.indexOf('\n') + 1);
      if (/^220|^250|^354|^334/.test(line) && !transport._state) {
        if (!transport._state) transport._state = 'ehlo';
      }
    });
    const sendSequence = async () => {
      try {
        await new Promise(r => transport.once('data', r));
        command(`EHLO dyc-trackone`);
        await new Promise(r => transport.once('data', r));
        if (user) {
          command('AUTH LOGIN');
          await new Promise(r => transport.once('data', r));
          command(Buffer.from(user).toString('base64'));
          await new Promise(r => transport.once('data', r));
          command(Buffer.from(password).toString('base64'));
          await new Promise(r => transport.once('data', r));
        }
        command(`MAIL FROM:<${from}>`);
        await new Promise(r => transport.once('data', r));
        command(`RCPT TO:<${to}>`);
        await new Promise(r => transport.once('data', r));
        command('DATA');
        await new Promise(r => transport.once('data', r));
        transport.write(`From: ${from}\r\nTo: ${to}\r\nSubject: ${subject}\r\n\r\n${text}\r\n.\r\n`);
        await new Promise(r => transport.once('data', r));
        sent = true;
        command('QUIT');
        transport.end();
      } catch {
        transport.destroy();
      }
    };
    sendSequence();
  });
}
function safeFileId(value) { return path.basename(String(value || '')); }
function assignedProjectIds(user, state) {
  if (!user || ['admin', 'manager'].includes(user.role)) return null;
  if (user.role === 'vendor') {
    const poIds = new Set(Array.isArray(user.scopeIds) && user.scopeIds.length ? user.scopeIds : (user.scopeId ? [user.scopeId] : []));
    return new Set((state.pos || []).filter(po => poIds.has(po.id)).map(po => po.projectId));
  }
  const scopedIds = Array.isArray(user.scopeIds) && user.scopeIds.length ? user.scopeIds : (user.scopeId ? [user.scopeId] : []);
  const hasBaseScope = user.scopeType === 'client' ? !!user.scopeId : scopedIds.length > 0;
  if (user.role === 'expeditor' && !hasBaseScope) return null;
  if (user.scopeType !== 'client' && !scopedIds.length) return null;
  const ids = user.scopeType === 'client'
    ? new Set((state.projects || []).filter(p => p.clientId === user.scopeId).map(p => p.id))
    : new Set(scopedIds);
  if (user.role === 'expeditor') (user.createdProjectIds || []).forEach(id => ids.add(id));
  return ids;
}
function scopedState(state, user) {
  if (!state || !user || ['admin', 'manager'].includes(user.role)) return state;
  const ids = assignedProjectIds(user, state);
  if (ids === null) return state;
  if (user.role === 'vendor') {
    const poIds = new Set(Array.isArray(user.scopeIds) && user.scopeIds.length ? user.scopeIds : (user.scopeId ? [user.scopeId] : []));
    const pos = (state.pos || []).filter(po => poIds.has(po.id));
    const projectIds = new Set(pos.map(po => po.projectId));
    const projects = (state.projects || []).filter(project => projectIds.has(project.id));
    const clientIds = new Set(projects.map(project => project.clientId));
    const clients = (state.clients || []).filter(client => clientIds.has(client.id));
    const items = (state.items || []).filter(item => poIds.has(item.poId));
    const itemIds = new Set(items.map(item => item.id));
    const log = (state.log || []).filter(record => record.itemId ? itemIds.has(record.itemId) : false);
    const inspections = (state.inspections || []).filter(record => itemIds.has(record.itemId));
    const escalations = [];
    return Object.assign({}, state, { clients, projects, pos, items, log, inspections, escalations, view: { client: '', project: '' } });
  }
  const projects = (state.projects || []).filter(p => ids.has(p.id));
  const projectIds = new Set(projects.map(p => p.id));
  const createdClients = user.role === 'expeditor' ? new Set(user.createdClientIds || []) : new Set();
  const clients = (state.clients || []).filter(c => createdClients.has(c.id) || projects.some(p => p.clientId === c.id));
  const pos = (state.pos || []).filter(o => projectIds.has(o.projectId));
  const items = (state.items || []).filter(i => projectIds.has(i.projectId));
  const itemIds = new Set(items.map(i => i.id));
  const log = (state.log || []).filter(l => (l.itemId ? itemIds.has(l.itemId) : projectIds.has(l.projectId)));
  const inspections = (state.inspections || []).filter(record => projectIds.has(record.projectId));
  const escalations = (state.escalations || []).filter(record => projectIds.has(record.projectId));
  return Object.assign({}, state, { clients, projects, pos, items, log, inspections, escalations, view: { client: '', project: '' } });
}
function stateReferencesFile(state, fileId) {
  return (state && state.items || []).some(item => Object.values(item.docs || {}).some(doc =>
    doc && Array.isArray(doc.revs) && doc.revs.some(revision =>
      revision && Array.isArray(revision.files) && revision.files.some(file => file && file.id === fileId))));
}
function mergeScopedState(full, incoming, user) {
  if (user.role === 'client') return null;
  if (user.role === 'vendor') return null;
  if (user.role === 'expeditor' && assignedProjectIds(user, full) === null) return incoming;
  const ids = assignedProjectIds(user, full);
  const projectIds = new Set((full.projects || []).filter(p => ids.has(p.id)).map(p => p.id));
  const currentClients = full.clients || [];
  const incomingClients = incoming.clients || [];
  const currentProjects = full.projects || [];
  const incomingProjects = incoming.projects || [];
  const assignedClientIds = new Set(currentProjects.filter(project => projectIds.has(project.id)).map(project => project.clientId));
  const createdClientIds = new Set(user.role === 'expeditor' ? user.createdClientIds || [] : []);
  const newClients = user.role === 'expeditor'
    ? incomingClients.filter(client => client && client.id && !currentClients.some(existing => existing.id === client.id))
    : [];
  const allowedClientIds = new Set([...assignedClientIds, ...createdClientIds, ...newClients.map(client => client.id)]);
  const newProjects = user.role === 'expeditor'
    ? incomingProjects.filter(project => project && project.id && !currentProjects.some(existing => existing.id === project.id) && allowedClientIds.has(project.clientId))
    : [];
  const writableProjectIds = new Set([...projectIds, ...newProjects.map(project => project.id)]);
  const replaceScoped = (current, next, owner) => {
    const nextById = new Map((next || []).filter(x => x && x.id).map(x => [x.id, x]));
    const currentList = current || [];
    return currentList.filter(x => x && (!owner(x) || nextById.has(x.id)))
      .map(x => nextById.has(x.id) && owner(x) && owner(nextById.get(x.id)) ? nextById.get(x.id) : x)
      .concat((next || []).filter(x => x && x.id && !currentList.some(y => y && y.id === x.id) && owner(x)));
  };
  const out = Object.assign({}, full);
  out.clients = replaceScoped(currentClients, incomingClients, client => assignedClientIds.has(client.id) || createdClientIds.has(client.id) || newClients.some(created => created.id === client.id));
  out.projects = replaceScoped(currentProjects, incomingProjects, project => projectIds.has(project.id) || newProjects.some(created => created.id === project.id));
  out.pos = replaceScoped(full.pos, incoming.pos, po => writableProjectIds.has(po.projectId));
  out.items = replaceScoped(full.items, incoming.items, item => writableProjectIds.has(item.projectId));
  const writableItemIds = new Set([...(full.items || []), ...(incoming.items || [])]
    .filter(item => item && writableProjectIds.has(item.projectId)).map(item => item.id));
  const writablePoIds = new Set([...(full.pos || []), ...(incoming.pos || [])]
    .filter(po => po && writableProjectIds.has(po.projectId)).map(po => po.id));
  const ownsOperationalRecord = record => writableProjectIds.has(record.projectId) || writableItemIds.has(record.itemId);
  out.log = replaceScoped(full.log, incoming.log, record => record.itemId ? writableItemIds.has(record.itemId) : writableProjectIds.has(record.projectId));
  out.inspections = replaceScoped(full.inspections, incoming.inspections, ownsOperationalRecord);
  out.escalations = replaceScoped(full.escalations, incoming.escalations, ownsOperationalRecord);
  out.planChanges = replaceScoped(full.planChanges, incoming.planChanges, record => writableItemIds.has(record.itemId) || writablePoIds.has(record.poId));
  const scopedDocGroupIds = new Set([...(full.items || []), ...(incoming.items || [])]
    .filter(item => item && writableProjectIds.has(item.projectId) && item.docGroupId).map(item => item.docGroupId));
  const unscopedDocGroupIds = new Set((out.items || [])
    .filter(item => item && item.docGroupId && !writableProjectIds.has(item.projectId)).map(item => item.docGroupId));
  out.sharedDocs = Object.assign({}, full.sharedDocs || {});
  for (const groupId of scopedDocGroupIds) {
    if (out.items.some(item => item.docGroupId === groupId)) {
      if (!unscopedDocGroupIds.has(groupId) && Object.prototype.hasOwnProperty.call(incoming.sharedDocs || {}, groupId)) {
        out.sharedDocs[groupId] = incoming.sharedDocs[groupId];
      }
    } else {
      delete out.sharedDocs[groupId];
    }
  }
  return out;
}
function rememberExpeditorScope(user, previous, next) {
  const previousClientIds = new Set((previous.clients || []).map(client => client.id));
  const previousProjectIds = new Set((previous.projects || []).map(project => project.id));
  const newClientIds = (next.clients || []).filter(client => !previousClientIds.has(client.id)).map(client => client.id);
  const newProjectIds = (next.projects || []).filter(project => !previousProjectIds.has(project.id)).map(project => project.id);
  const nextClientIds = new Set((next.clients || []).map(client => client.id));
  const nextProjectIds = new Set((next.projects || []).map(project => project.id));
  const removedClientIds = [...previousClientIds].filter(id => !nextClientIds.has(id));
  const removedProjectIds = [...previousProjectIds].filter(id => !nextProjectIds.has(id));
  if (!newClientIds.length && !newProjectIds.length && !removedClientIds.length && !removedProjectIds.length) return;
  const allUsers = users();
  const storedUser = allUsers.find(candidate => candidate.id === user.id);
  if (!storedUser) return;
  storedUser.createdClientIds = [...new Set([...(storedUser.createdClientIds || []).filter(id => !removedClientIds.includes(id)), ...newClientIds])];
  storedUser.createdProjectIds = [...new Set([...(storedUser.createdProjectIds || []).filter(id => !removedProjectIds.includes(id)), ...newProjectIds])];
  writeJson(usersFile, allUsers);
}
function cleanClientName(name) {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/pvt/g, 'private').replace(/privateltd/g, 'private');
}
function validateState(previous, incoming, user) {
  const state = normalizeOptionalState(incoming);
  const oldClients = new Map((previous && previous.clients || []).map(client => [client.id, client]));
  const clientsByName = new Map();
  for (const client of state.clients || []) {
    const key = cleanClientName(client.name);
    if (!key) continue;
    const matches = clientsByName.get(key) || [];
    matches.push(client);
    clientsByName.set(key, matches);
  }
  for (const [key, clients] of clientsByName) {
    if (clients.length < 2) continue;
    const previousCount = (previous && previous.clients || []).filter(client => cleanClientName(client.name) === key).length;
    const hasNewOrChangedName = clients.some(client => {
      const old = oldClients.get(client.id);
      return !old || cleanClientName(old.name) !== key;
    });
    if (previousCount < clients.length || hasNewOrChangedName) return 'This client already exists.';
  }
  for (const po of state.pos || []) {
    if (po.poDate && po.cdd && po.poDate > po.cdd) return 'PO date cannot be after CDD.';
  }
  const oldItems = new Map((previous && previous.items || []).map(item => [item.id, item]));
  const tagsByProject = new Map();
  for (const item of state.items || []) {
    if (!String(item.desc || '').trim()) return 'Item description is required.';
    if (!item.bulkItem && !String(item.tag || '').trim()) {
      const old = oldItems.get(item.id);
      if (!old || old.bulkItem || String(old.tag || '').trim()) return 'Tag / equipment number is required unless this is a bulk item.';
    }
    if (String(item.tag || '').trim()) {
      const tag = String(item.tag).trim().toLowerCase();
      const projectTags = tagsByProject.get(item.projectId) || new Map();
      const taggedItems = projectTags.get(tag) || [];
      taggedItems.push(item);
      projectTags.set(tag, taggedItems);
      tagsByProject.set(item.projectId, projectTags);
    }
    const ordered = Number(item.qty) || 0;
    const manufactured = Number(item.manufacturedQty) || 0;
    const dispatchDelivered = (item.dispatches || []).reduce((sum, dispatch) => sum + (Number(dispatch.qty) || 0), 0);
    const delivered = dispatchDelivered || (Number(item.deliveredQty) || 0);
    if (manufactured > ordered) return 'Manufactured quantity cannot exceed ordered quantity.';
    if (delivered > manufactured) return 'Delivered quantity cannot exceed manufactured quantity.';
  }
  for (const [projectId, projectTags] of tagsByProject) {
    for (const [tag, items] of projectTags) {
      if (items.length < 2) continue;
      const previousCount = (previous && previous.items || []).filter(item =>
        item.projectId === projectId && String(item.tag || '').trim().toLowerCase() === tag).length;
      const hasNewOrChangedTag = items.some(item => {
        const old = oldItems.get(item.id);
        return !old || old.projectId !== projectId || String(old.tag || '').trim().toLowerCase() !== tag;
      });
      if (previousCount < items.length || hasNewOrChangedTag) return 'This tag is already used in the project.';
    }
  }
  const oldProjects = new Map((previous && previous.projects || []).map(project => [project.id, project]));
  for (const project of state.projects || []) {
    if (project.status === 'Completed') {
      const oldProject = oldProjects.get(project.id);
      const items = (state.items || []).filter(item => item.projectId === project.id);
      for (const item of items) {
        const qty = Number(item.qty) || 0;
        const dispatches = Array.isArray(item.dispatches) ? item.dispatches : [];
        const dispatched = dispatches.length ? dispatches.reduce((sum, dispatch) => sum + (Number(dispatch.qty) || 0), 0) : (Number(item.deliveredQty) || 0);
        if (qty <= 0 || dispatched >= qty) continue;
        const old = oldItems.get(item.id);
        const oldDispatches = old && Array.isArray(old.dispatches) ? old.dispatches : [];
        const oldDispatched = oldDispatches.length ? oldDispatches.reduce((sum, dispatch) => sum + (Number(dispatch.qty) || 0), 0) : (Number(old && old.deliveredQty) || 0);
        const unchangedLegacyBalance = oldProject && oldProject.status === 'Completed' && old && old.projectId === project.id &&
          (Number(old.qty) || 0) > 0 && oldDispatched < (Number(old.qty) || 0) &&
          (Number(old.qty) || 0) === qty && oldDispatched === dispatched;
        if (!unchangedLegacyBalance) return 'A completed project must have every item fully dispatched.';
      }
    }
  }
  const oldPos = new Map((previous && previous.pos || []).map(po => [po.id, po]));
  for (const po of state.pos || []) {
    const old = oldPos.get(po.id);
    if (old && old.baselineFrozenAt && po.baselineFrozenAt) {
      for (const key of ['poDate', 'cdd']) {
        if (old[key] !== po[key]) {
          const oldDate = old[key] || '';
          const newDate = po[key] || '';
          // Frozen baselines stay fixed; approved change requests control current plans.
          po[key] = old[key];
          state.planChanges.push({
            id: `pc_${crypto.randomBytes(6).toString('hex')}`,
            itemId: '',
            poId: po.id,
            docOrStage: key,
            oldDate,
            newDate,
            reason: 'PO date / CDD amended',
            requestedBy: user.name,
            requestedAt: new Date().toISOString(),
            status: 'Pending',
            approvedBy: '',
            approvedAt: ''
          });
        }
      }
    }
  }
  for (const item of state.items || []) {
    const old = oldItems.get(item.id);
    if (!old) continue;
    const po = (state.pos || []).find(record => record.id === item.poId);
    if (po && po.baselineFrozenAt) {
      for (const docId of Object.keys(old.docs || {})) {
        if (item.docs && item.docs[docId] && old.docs[docId]) {
          for (const key of ['baseR0', 'baseAppr']) {
            if (old.docs[docId][key] !== item.docs[docId][key]) return 'Frozen document baseline dates cannot be changed.';
          }
        }
      }
      for (const stageId of Object.keys(old.stg || {})) {
        if (item.stg && item.stg[stageId] && old.stg[stageId]) {
          if (old.stg[stageId].basePlan !== item.stg[stageId].basePlan) return 'Frozen stage baseline dates cannot be changed.';
        }
      }
    }
  }
  return null;
}
function deletedAccountAssignmentError(previous, next) {
  const oldClients = previous && previous.clients || [];
  const oldProjects = previous && previous.projects || [];
  const oldPos = previous && previous.pos || [];
  const removedIds = {
    client: new Set(oldClients.filter(record => !(next.clients || []).some(value => value.id === record.id)).map(record => record.id)),
    project: new Set(oldProjects.filter(record => !(next.projects || []).some(value => value.id === record.id)).map(record => record.id)),
    po: new Set(oldPos.filter(record => !(next.pos || []).some(value => value.id === record.id)).map(record => record.id))
  };
  const labels = { client: 'client', project: 'project', po: 'purchase order' };
  for (const account of users()) {
    const assignedIds = Array.isArray(account.scopeIds) && account.scopeIds.length
      ? account.scopeIds
      : (account.scopeId ? [account.scopeId] : []);
    const deletedId = assignedIds.find(id => removedIds[account.scopeType] && removedIds[account.scopeType].has(id));
    if (deletedId) return `Cannot delete this ${labels[account.scopeType]} while account ${account.username} is assigned to it. Delete that account first.`;
  }
  return null;
}
function auditEntity(fieldPath) {
  if (fieldPath.startsWith('clients.')) return 'client';
  if (fieldPath.startsWith('projects.')) return 'project';
  if (fieldPath.startsWith('pos.')) return 'po';
  if (fieldPath.startsWith('items.')) return 'item';
  if (fieldPath.startsWith('log.')) return 'log';
  if (fieldPath.startsWith('inspections.')) return 'inspection';
  if (fieldPath.startsWith('escalations.')) return 'escalation';
  if (fieldPath.startsWith('meta.') || fieldPath.startsWith('settings.') || fieldPath.startsWith('docTypes.') || fieldPath.startsWith('stages.') || fieldPath.startsWith('cats.')) return 'settings';
  return 'document';
}
function recordFieldChanges(previous, next, user, changes, prefix = '') {
  const keys = new Set([...Object.keys(previous || {}), ...Object.keys(next || {})]);
  for (const key of keys) {
    if (['savedAt', '_serverVersion', 'audit'].includes(key) && !prefix) continue;
    const path = prefix ? `${prefix}.${key}` : key;
    const a = previous ? previous[key] : undefined;
    const b = next ? next[key] : undefined;
    if (a !== undefined && b !== undefined && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
      recordFieldChanges(a, b, user, changes, path);
    } else if (JSON.stringify(a) !== JSON.stringify(b)) {
      const parts = path.split('.');
      changes.push({
        at: new Date().toISOString(),
        user: user.name,
        entity: auditEntity(path),
        recordId: parts.length > 1 && /^[A-Za-z]/.test(parts[1]) ? String(parts[1]) : '',
        field: path,
        oldValue: a,
        newValue: b,
        reason: ''
      });
    }
  }
}

app.get('/api/session', (req, res) => res.json({ user: publicUser(currentUser(req)), setupRequired: users().length === 0 }));
app.post('/api/setup', (req, res) => {
  if (users().length) return res.status(409).json({ error: 'The Administrator account is already set up.' });
  const { name = '', username = '', password = '' } = req.body || {};
  if (!String(name).trim() || !String(username).trim() || String(password).length < 6) return res.status(400).json({ error: 'Name, username, and a password of at least 6 characters are required.' });
  const p = hashPassword(String(password));
  const user = { id: newId('usr'), name: String(name).trim(), username: String(username).trim().toLowerCase(), role: 'admin', scopeType: '', scopeId: '', salt: p.salt, passwordHash: p.hash };
  writeJson(usersFile, [user]); signIn(res, user);
});
app.post('/api/login', (req, res) => {
  const username = String(req.body?.username || '').trim().toLowerCase();
  const user = users().find(u => u.username === username);
  if (!user || !validPassword(String(req.body?.password || ''), user)) return res.status(401).json({ error: 'Invalid username or password.' });
  signIn(res, user);
});
app.post('/api/logout', (req, res) => {
  const token = (req.headers.cookie || '').split(';').map(x => x.trim()).find(x => x.startsWith('dycexp_session='));
  if (token) sessions.delete(token.slice('dycexp_session='.length));
  res.set('Set-Cookie', `dycexp_session=; ${cookieOptions}; Max-Age=0`).json({ ok: true });
});

function accountScopeError(role, scopeType, scopeIds, state) {
  const scopedRole = ['client', 'management', 'expeditor', 'vendor'].includes(role);
  if (!scopedRole && (scopeType || scopeIds.length)) return { status: 400, error: 'The Administrator and Operations Manager accounts do not use client or project assignments.' };
  if (scopedRole && !['client', 'project', 'po'].includes(scopeType)) return { status: 400, error: 'Assign the account to a client, project or purchase order.' };
  if (scopedRole && !scopeIds.length) return { status: 400, error: 'Select at least one assignment.' };
  if (!scopedRole) return null;
  if (!state) return { status: 409, error: 'Initialize the project data before creating scoped accounts.' };
  const scopeId = scopeIds[0];
  const validScope = scopeType === 'client'
    ? scopeIds.length === 1 && (state.clients || []).some(client => client.id === scopeId)
    : scopeType === 'po'
      ? scopeIds.every(id => (state.pos || []).some(po => po.id === id))
      : scopeIds.every(id => (state.projects || []).some(project => project.id === id));
  return validScope ? null : { status: 400, error: 'One or more selected assignments no longer exist. Refresh the Administrator Panel.' };
}
app.get('/api/users', (req, res) => { if (requireUser(req, res, true)) res.json(users().map(publicUser)); });
app.post('/api/users', (req, res) => {
  if (!requireUser(req, res, true)) return;
  const d = req.body || {}; const username = String(d.username || '').trim().toLowerCase();
  const roles = ['admin', 'client', 'expeditor', 'manager', 'management', 'vendor'];
  if (!String(d.name || '').trim() || !username || String(d.password || '').length < 10 || !roles.includes(d.role)) return res.status(400).json({ error: 'Valid name, username, role, and a password of at least 10 characters including a number are required.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)) return res.status(400).json({ error: 'Username must be a valid email address.' });
  if (!/\d/.test(String(d.password || ''))) return res.status(400).json({ error: 'Password must contain at least one number.' });
  const state = readJson(stateFile, null);
  const scopeType = String(d.scopeType || '');
  const scopeIds = Array.isArray(d.scopeIds) ? [...new Set(d.scopeIds.map(String).filter(Boolean))] : (d.scopeId ? [String(d.scopeId)] : []);
  const scopeId = scopeIds[0] || '';
  const scopedRole = ['client', 'management', 'expeditor', 'vendor'].includes(d.role);
  const scopeError = accountScopeError(d.role, scopeType, scopeIds, state);
  if (scopeError) return res.status(scopeError.status).json({ error: scopeError.error });
  if (users().some(u => u.username === username)) return res.status(409).json({ error: 'Username already exists.' });
  const p = hashPassword(String(d.password)); const user = { id: newId('usr'), name: String(d.name).trim(), username, role: d.role, scopeType: scopedRole ? scopeType : '', scopeId: scopedRole ? scopeId : '', scopeIds: scopedRole ? scopeIds : [], salt: p.salt, passwordHash: p.hash };
  const all = users(); all.push(user); writeJson(usersFile, all); res.status(201).json({ user: publicUser(user) });
});
app.put('/api/users/:id/password', (req, res) => {
  const active = requireUser(req, res, true); if (!active) return;
  const password = String(req.body && req.body.password || '');
  if (password.length < 10 || !/\d/.test(password)) return res.status(400).json({ error: 'Password must be at least 10 characters and contain at least one number.' });
  const all = users();
  const target = all.find(user => user.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Account not found.' });
  const credentials = hashPassword(password);
  target.salt = credentials.salt;
  target.passwordHash = credentials.hash;
  writeJson(usersFile, all);
  const activeToken = (req.headers.cookie || '').split(';').map(value => value.trim()).find(value => value.startsWith('dycexp_session='));
  const activeTokenValue = activeToken && activeToken.slice('dycexp_session='.length);
  for (const [token, userId] of sessions) {
    if (userId === target.id && !(target.id === active.id && token === activeTokenValue)) sessions.delete(token);
  }
  res.json({ ok: true });
});
app.put('/api/users/:id/assignment', (req, res) => {
  const active = requireUser(req, res, true); if (!active) return;
  const all = users();
  const target = all.find(user => user.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Account not found.' });
  if (target.role !== 'expeditor') return res.status(400).json({ error: 'Only Expeditor assignments can be edited here.' });
  const scopeType = String(req.body && req.body.scopeType || '');
  const scopeIds = Array.isArray(req.body && req.body.scopeIds) ? [...new Set(req.body.scopeIds.map(String).filter(Boolean))] : [];
  if (!['client', 'project'].includes(scopeType)) return res.status(400).json({ error: 'Choose a client or project assignment for the Expeditor.' });
  const scopeError = accountScopeError(target.role, scopeType, scopeIds, readJson(stateFile, null));
  if (scopeError) return res.status(scopeError.status).json({ error: scopeError.error });
  target.scopeType = scopeType;
  target.scopeId = scopeIds[0];
  target.scopeIds = scopeIds;
  delete target.createdClientIds;
  delete target.createdProjectIds;
  writeJson(usersFile, all);
  for (const [token, userId] of sessions) if (userId === target.id) sessions.delete(token);
  res.json({ user: publicUser(target) });
});
app.delete('/api/users/:id', (req, res) => {
  const active = requireUser(req, res, true); if (!active) return;
  const all = users();
  const target = all.find(user => user.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Account not found.' });
  if (target.role === 'admin' && all.filter(user => user.role === 'admin').length <= 1) {
    return res.status(400).json({ error: 'You cannot delete the last Administrator account.' });
  }
  if (active.id === req.params.id) return res.status(400).json({ error: 'You cannot delete the signed-in account.' });
  writeJson(usersFile, all.filter(user => user.id !== req.params.id));
  for (const [token, userId] of sessions) if (userId === target.id) sessions.delete(token);
  res.json({ ok: true });
});

app.get('/api/state', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (user.role === 'management') return res.status(403).json({ error: 'Management accounts have summary-only access.' });
  const state = readJson(stateFile, null); res.json({ state: scopedState(state, user), version: Number(state?._serverVersion || 0) });
});
app.put('/api/state', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (['client', 'vendor', 'manager', 'management'].includes(user.role)) return res.status(403).json({ error: 'This account is read-only.' });
  const state = readJson(stateFile, null); const actual = Number(state?._serverVersion || 0); const expected = Number(req.get('If-Match'));
  if (expected !== actual) return res.status(409).json({ error: 'This project changed on the server. Refresh before saving.' });
  const incoming = req.body || {};
  const validationError = validateState(state, incoming, user);
  if (validationError) return res.status(400).json({ error: validationError });
  const next = user.role === 'admin' ? normalizeOptionalState(incoming) : mergeScopedState(state, incoming, user);
  normalizeOptionalState(next);
  const assignmentError = deletedAccountAssignmentError(state, next);
  if (assignmentError) return res.status(400).json({ error: assignmentError });
  const auditChanges = [];
  recordFieldChanges(state, next, user, auditChanges);
  if (auditChanges.length) next.audit = (next.audit || []).concat(auditChanges);
  if (next.audit && next.audit.length > 20000) {
    const archiveName = path.join(DATA, `audit-${new Date().toISOString().slice(0, 10)}.json`);
    const archived = readJson(archiveName, []);
    const overflow = next.audit.slice(0, next.audit.length - 20000);
    writeJson(archiveName, archived.concat(overflow));
    next.audit = next.audit.slice(-20000);
  }
  next._serverVersion = actual + 1; next.savedAt = Date.now(); writeJson(stateFile, next);
  if (user.role === 'expeditor') rememberExpeditorScope(user, state, next);
  res.json({ version: next._serverVersion });
});

app.get('/api/audit/archives', (req, res) => {
  const user = requireUser(req, res, true); if (!user) return;
  const files = fs.readdirSync(DATA).filter(name => /^audit-.*\.json$/.test(name)).sort().reverse();
  res.json({ files });
});
app.get('/api/audit/archives/:name', (req, res) => {
  const user = requireUser(req, res, true); if (!user) return;
  const name = path.basename(req.params.name);
  if (!/^audit-.*\.json$/.test(name)) return res.status(400).json({ error: 'Invalid archive name.' });
  const file = path.join(DATA, name);
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'Archive not found.' });
  res.download(file, name);
});
app.post('/api/plan-changes/:id/decision', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (!['admin', 'manager'].includes(user.role)) return res.status(403).json({ error: 'Only an Operations Manager or The Administrator can approve plan changes.' });
  const state = readJson(stateFile, null);
  if (!state) return res.status(409).json({ error: 'Project data is not initialized.' });
  const actual = Number(state._serverVersion || 0);
  if (Number(req.get('If-Match')) !== actual) return res.status(409).json({ error: 'The tracker changed. Refresh before approving.' });
  const request = (state.planChanges || []).find(record => record.id === req.params.id);
  if (!request) return res.status(404).json({ error: 'Plan change request not found.' });
  const decision = String(req.body?.status || '');
  if (!['Approved', 'Rejected'].includes(decision)) return res.status(400).json({ error: 'Choose Approved or Rejected.' });
  request.status = decision;
  request.approvedBy = user.name;
  request.approvedAt = new Date().toISOString();
  if (decision === 'Approved') {
    const item = (state.items || []).find(record => record.id === request.itemId);
    if (item) {
      if (request.docOrStage && request.docOrStage.startsWith('doc:')) {
        const docId = request.docOrStage.slice(4);
        item.docs = item.docs || {};
        item.docs[docId] = item.docs[docId] || {};
        item.docs[docId].plan = request.newDate;
      } else if (request.docOrStage && request.docOrStage.startsWith('stage:')) {
        const stageId = request.docOrStage.slice(6);
        item.stg = item.stg || {};
        item.stg[stageId] = item.stg[stageId] || {};
        item.stg[stageId].plan = request.newDate;
      }
    }
  }
  state._serverVersion = actual + 1;
  state.savedAt = Date.now();
  writeJson(stateFile, state);
  res.json({ ok: true, version: state._serverVersion, request });
});
function reportParams(req) {
  const date = String(req.body && req.body.date || req.query.date || '');
  const period = String(req.body && req.body.period || req.query.period || 'daily');
  const scopeType = String(req.body && req.body.scopeType || req.query.scopeType || 'all');
  const scopeId = String(req.body && req.body.scopeId || req.query.scopeId || '');
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date || !['daily', 'weekly', 'monthly'].includes(period)) return null;
  if (!['all', 'client', 'project'].includes(scopeType) || (scopeType === 'all' ? !!scopeId : !scopeId)) return null;
  return { date, period, scopeType, scopeId };
}
function validReportScope(state, params) {
  if (params.scopeType === 'all') return true;
  if (!state) return false;
  const records = params.scopeType === 'client' ? state.clients || [] : state.projects || [];
  return records.some(record => record.id === params.scopeId);
}
function approvalKey(version, params) {
  return `${version}|${params.date}|${params.period}|${params.scopeType}|${params.scopeId}`;
}
app.get('/api/management-summary', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (user.role !== 'management') return res.status(403).json({ error: 'Management summary access is restricted to management accounts.' });
  const params = reportParams(req);
  if (!params) return res.status(400).json({ error: 'A valid report date and period are required.' });
  const state = readJson(stateFile, null);
  if (!state) return res.status(409).json({ error: 'The Administrator must initialize project data before summaries are available.' });
  if (!validReportScope(state, params)) return res.status(400).json({ error: 'The requested report assignment is not valid.' });
  res.json({ summary: summarizeState(scopedState(state, user), params), version: Number(state._serverVersion || 0) });
});
app.get('/api/reports/approval', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (!['admin', 'expeditor', 'manager'].includes(user.role)) return res.status(403).json({ error: 'Report approval status is unavailable to this account.' });
  const params = reportParams(req);
  if (!params) return res.status(400).json({ error: 'A valid report date and period are required.' });
  const state = readJson(stateFile, null);
  if (!validReportScope(state, params)) return res.status(400).json({ error: 'The requested report assignment is not valid.' });
  const version = Number(state?._serverVersion || 0);
  const approvals = readJson(approvalsFile, {});
  const approval = approvals[approvalKey(version, params)] || null;
  res.json({ approved: !!approval, approval, version });
});
app.post('/api/reports/approval', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (!['admin', 'manager'].includes(user.role)) return res.status(403).json({ error: 'Only an Operations Manager or The Administrator can approve reports.' });
  const params = reportParams(req);
  if (!params) return res.status(400).json({ error: 'A valid report date and period are required.' });
  const state = readJson(stateFile, null);
  if (!state) return res.status(409).json({ error: 'Project data is not initialized.' });
  if (!validReportScope(state, params)) return res.status(400).json({ error: 'The requested report assignment is not valid.' });
  const version = Number(state._serverVersion || 0);
  if (Number(req.get('If-Match')) !== version) return res.status(409).json({ error: 'The tracker changed while this report was being reviewed. Refresh before approving.' });
  const approvals = readJson(approvalsFile, {});
  const approval = { userId: user.id, name: user.name, date: params.date, period: params.period, version, approvedAt: new Date().toISOString() };
  approvals[approvalKey(version, params)] = approval;
  writeJson(approvalsFile, approvals);
  res.json({ approved: true, approval, version });
});
app.post('/api/reports/issue', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (!['admin', 'expeditor'].includes(user.role)) return res.status(403).json({ error: 'This account cannot issue reports.' });
  const params = reportParams(req);
  if (!params) return res.status(400).json({ error: 'A valid report date and period are required.' });
  const state = readJson(stateFile, null);
  if (!validReportScope(state, params)) return res.status(400).json({ error: 'The requested report assignment is not valid.' });
  const version = Number(state?._serverVersion || 0);
  const approvals = readJson(approvalsFile, {});
  const approval = approvals[approvalKey(version, params)];
  if (user.role !== 'admin' && !approval) return res.status(409).json({ error: 'An Operations Manager must approve this tracker version before it can be issued.' });
  res.json({ ok: true, version, approval: approval || null });
});
app.post('/api/escalations/:id/close', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (!['admin', 'manager'].includes(user.role)) return res.status(403).json({ error: 'Only an Operations Manager or The Administrator can close a level 2 escalation.' });
  const state = readJson(stateFile, null);
  if (!state) return res.status(409).json({ error: 'Project data is not initialized.' });
  const actual = Number(state._serverVersion || 0);
  if (Number(req.get('If-Match')) !== actual) return res.status(409).json({ error: 'The tracker changed. Refresh before closing this escalation.' });
  const escalation = (state.escalations || []).find(record => record.id === req.params.id);
  if (!escalation) return res.status(404).json({ error: 'Escalation not found.' });
  if (Number(escalation.level) < 2) return res.status(400).json({ error: 'Only level 2 escalations require Operations Manager closure.' });
  if (escalation.status === 'closed') return res.status(409).json({ error: 'This escalation is already closed.' });
  escalation.status = 'closed';
  escalation.closedAt = new Date().toISOString().slice(0, 10);
  escalation.closedBy = user.name;
  state._serverVersion = actual + 1;
  state.savedAt = Date.now();
  writeJson(stateFile, state);
  res.json({ ok: true, version: state._serverVersion, escalation });
});
function runEscalationCheck(state) {
  state.escalations = Array.isArray(state.escalations) ? state.escalations : [];
  const settings = state.settings || {};
  const level1Days = Number(settings.escalationDays) || 7;
  const level2Days = Number(settings.level2Days) || 21;
  const rLevel2 = Number(settings.rLevel2) || 3;
  const dueDays = Number(settings.escalationDueDays) || 3;
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const raised = [];
  for (const item of state.items || []) {
    const project = (state.projects || []).find(record => record.id === item.projectId);
    if (!project || project.status === 'Completed') continue;
    for (const [docId, doc] of Object.entries(item.docs || {})) {
      const revisions = Array.isArray(doc.revs) ? doc.revs : [];
      const latest = revisions[revisions.length - 1];
      const plan = doc.plan ? new Date(doc.plan + 'T00:00:00Z') : null;
      const resub = latest && latest.resubDue ? new Date(latest.resubDue + 'T00:00:00Z') : null;
      const due = resub || plan;
      if (!due) continue;
      const overdue = Math.floor((now - due) / 86400000);
      if (overdue > level1Days && latest && ['A', 'AC', 'I'].includes(latest.code)) continue;
      if (overdue > level1Days) {
        const level = overdue > level2Days || revisions.length >= rLevel2 + 1 ? 2 : 1;
        const cause = `${docId} document submission is ${overdue} days overdue`;
        if (!state.escalations.some(record => record.itemId === item.id && record.cause === cause && record.status === 'Open')) {
          const record = { id: `esc_${crypto.randomBytes(6).toString('hex')}`, level, projectId: item.projectId, itemId: item.id, cause, raisedAt: today, owner: level === 1 ? project.expeditor || '' : 'Operations Manager', dueBy: new Date(now.getTime() + dueDays * 86400000).toISOString().slice(0, 10), status: 'Open', closedBy: '', closedAt: '', closureNote: '', auto: true };
          state.escalations.push(record);
          raised.push(record);
        }
      }
    }
  }
  return raised;
}
app.post('/api/escalations/run', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (user.role !== 'admin') return res.status(403).json({ error: 'Only The Administrator can run the escalation check.' });
  const state = readJson(stateFile, null);
  if (!state) return res.status(409).json({ error: 'Project data is not initialized.' });
  const raised = runEscalationCheck(normalizeOptionalState(state));
  state._serverVersion = Number(state._serverVersion || 0) + 1;
  state.savedAt = Date.now();
  writeJson(stateFile, state);
  res.json({ ok: true, raised, version: state._serverVersion });
});
app.post('/api/emails/send', async (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (!['admin', 'expeditor'].includes(user.role)) return res.status(403).json({ error: 'Only an Administrator or Desk Expeditor can send reminders.' });
  const to = String(req.body?.to || '').trim();
  const subject = String(req.body?.subject || 'DYC TRACKONE reminder');
  const text = String(req.body?.text || '');
  const sent = await sendMailReminder(to, subject, text);
  const state = readJson(stateFile, null);
  if (state) {
    state.emailsSent = Array.isArray(state.emailsSent) ? state.emailsSent : [];
    state.emailsSent.push({ to, subject, type: String(req.body?.type || 'Vendor reminder'), sentAt: new Date().toISOString(), status: sent ? 'Sent' : 'Failed - email settings unavailable' });
    state._serverVersion = Number(state._serverVersion || 0) + 1;
    state.savedAt = Date.now();
    writeJson(stateFile, state);
  }
  res.json({ sent, status: sent ? 'Sent' : 'Failed - email settings unavailable' });
});
app.get('/api/files/:id', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (user.role === 'management') return res.status(403).json({ error: 'Management accounts have summary-only access.' });
  const id = safeFileId(req.params.id);
  if (user.role === 'client' && !stateReferencesFile(scopedState(readJson(stateFile, null), user), id)) return res.status(404).json({ error: 'File not found.' });
  const file = path.join(FILES, id); if (!fs.existsSync(file)) return res.status(404).json({ error: 'File not found.' }); res.sendFile(file);
});
app.put('/api/files/:id', (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  if (!['admin', 'expeditor'].includes(user.role)) return res.status(403).json({ error: 'This account cannot upload files.' });
  const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'image/jpeg', 'image/png', 'application/acad', 'image/vnd.dwg'];
  const uploadName = String(req.get('X-Upload-Name') || '').toLowerCase();
  const uploadType = String(req.get('Content-Type') || '').toLowerCase();
  const allowedExtension = /\.(pdf|docx|xlsx|dwg|jpg|jpeg|png)$/i.test(uploadName);
  if (!allowedExtension) return res.status(400).json({ error: 'Only PDF, DOCX, XLSX, DWG, JPG and PNG files are accepted.' });
  if (Number(req.get('Content-Length') || req.body.length || 0) > 25 * 1024 * 1024) return res.status(400).json({ error: 'The file must be 25 MB or smaller.' });
  fs.writeFileSync(path.join(FILES, safeFileId(req.params.id)), req.body); res.json({ id: safeFileId(req.params.id) });
});

app.get('/', (req, res) => res.sendFile(path.join(ROOT, 'index.htm')));
app.use(express.static(ROOT));
app.listen(PORT, HOST, () => console.log(`DYC TRACKONE server: http://${HOST}:${PORT}/index.htm`));

let lastEscalationRun = '';
setInterval(() => {
  const india = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const key = `${india.getFullYear()}-${india.getMonth()}-${india.getDate()}-${String(india.getHours()).padStart(2, '0')}:${String(india.getMinutes()).padStart(2, '0')}`;
  if (india.getHours() === 7 && india.getMinutes() >= 30 && india.getMinutes() < 31 && lastEscalationRun !== key) {
    const state = readJson(stateFile, null);
    if (state) {
      runEscalationCheck(normalizeOptionalState(state));
      state._serverVersion = Number(state._serverVersion || 0) + 1;
      state.savedAt = Date.now();
      writeJson(stateFile, state);
      lastEscalationRun = key;
    }
  }
}, 60000);
let lastDailyEmail = '';
setInterval(async () => {
  const india = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const key = `${india.getFullYear()}-${india.getMonth()}-${india.getDate()}-08:${String(india.getMinutes()).padStart(2, '0')}`;
  if (india.getHours() === 8 && india.getMinutes() < 1 && lastDailyEmail !== key) {
    const state = readJson(stateFile, null);
    if (state) {
      for (const expeditor of users().filter(user => user.role === 'expeditor')) {
        await sendMailReminder(expeditor.username, 'DYC TRACKONE daily expediting reminder', 'Open DYC TRACKONE for documents, stages and escalations due next 7 days.');
      }
      lastDailyEmail = key;
    }
  }
}, 60000);
