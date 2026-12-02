const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');

function sourceBetween(start, end) {
  const first = source.indexOf(start);
  const last = source.indexOf(end, first);
  assert.ok(first >= 0 && last > first, `Expected source section ${start}`);
  return source.slice(first, last);
}

function batchFunctions(state) {
  let nextId = 0;
  const context = {
    S: state,
    uid: prefix => `${prefix}${++nextId}`,
    PO_MAP: { vendor: 'vendor', po: 'po', poDate: 'poDate', cdd: 'cdd', edd: 'edd' },
    guessCat: () => 'MISC',
    newItem: (unused, values) => Object.assign({ id: `new-${++nextId}`, docs: {}, xdocs: [], xstg: [] }, values)
  };
  vm.createContext(context);
  vm.runInContext(
    sourceBetween('function itemDocs', 'function migrateOrg') +
      sourceBetween('function poLinesFor', 'function poBatchRow') +
      sourceBetween('function savePoLines', 'async function orgSave'),
    context
  );
  return context;
}

test('shares documents for matching PO item numbers and keeps batch order', () => {
  const first = { id: 'first', poId: 'po', poLineNo: '10', batchIndex: 2, qty: 4, docs: { DRAW: { revs: [{ sub: '2026-01-02' }] } } };
  const second = { id: 'second', poId: 'po', poLineNo: '10', batchIndex: 1, qty: 6, docs: { DRAW: { revs: [{ sub: '2026-01-01' }] } } };
  const state = { sharedDocs: {}, items: [first, second] };
  const app = batchFunctions(state);

  app.migrateDocGroups(state);

  assert.equal(first.docGroupId, second.docGroupId);
  assert.equal(app.itemDocs(first).DRAW.revs.length, 2);
  assert.equal(app.itemDocs(second).DRAW.revs.length, 2);
  assert.equal(app.poLinesFor('po')[0].batches.map(batch => batch.itemId).join(','), 'second,first');

  first.poLineNo = '20';
  app.syncItemDocGroup(first);
  assert.notEqual(first.docGroupId, second.docGroupId);
  app.ensureItemDocs(first).DRAW.revs.push({ sub: '2026-01-03' });
  assert.equal(app.itemDocs(second).DRAW.revs.length, 2);
});

test('keeps new batches linked and isolates documents when a batch is removed from a PO line', () => {
  const first = { id: 'first', poId: 'po', projectId: 'project', poLineNo: '10', docGroupId: 'group', batchIndex: 1, qty: 3, tag: 'A', docs: {}, xdocs: [], xstg: [] };
  const second = { id: 'second', poId: 'po', projectId: 'project', poLineNo: '10', docGroupId: 'group', batchIndex: 2, qty: 5, tag: 'B', docs: {}, xdocs: [], xstg: [] };
  const state = { sharedDocs: { group: { DRAW: { revs: [{ sub: '2026-01-01' }] } } }, items: [first, second] };
  const app = batchFunctions(state);
  const po = { id: 'po', projectId: 'project', vendor: 'Vendor', poNo: 'PO-10', poDate: '2026-01-01', cdd: '2026-02-01', edd: '2026-02-05' };

  app.savePoLines(po, [{
    lineId: 'group',
    originalNo: '10',
    itemNo: '10',
    description: 'Pump',
    batches: [
      { itemId: 'first', qty: 3, tag: 'A' },
      { itemId: 'second', qty: 5, tag: 'B' },
      { itemId: '', qty: 2, tag: 'C' }
    ]
  }]);

  const created = state.items.find(item => item.id !== 'first' && item.id !== 'second');
  assert.ok(created);
  assert.equal(created.poId, 'po');
  assert.equal(created.qty, 2);

  app.savePoLines(po, [{
    lineId: 'group',
    originalNo: '10',
    itemNo: '10',
    description: 'Pump',
    batches: [
      { itemId: 'first', qty: 3, tag: 'A' },
      { itemId: created.id, qty: 2, tag: 'C' }
    ]
  }]);

  assert.equal(second.poId, '');
  assert.notEqual(second.docGroupId, first.docGroupId);
  state.sharedDocs[first.docGroupId].DRAW.revs.push({ sub: '2026-01-02' });
  assert.equal(state.sharedDocs[second.docGroupId].DRAW.revs.length, 1);
});

test('creates linked item records from PO quantities and permits optional batch tags', () => {
  const state = { sharedDocs: {}, items: [] };
  const app = batchFunctions(state);
  const po = { id: 'new-po', projectId: 'project-1', vendor: 'Vendor', poNo: 'PO-10', poDate: '2026-01-01', cdd: '2026-02-01', edd: '2026-02-05' };

  app.savePoLines(po, [{
    lineId: 'new-group',
    originalNo: '',
    itemNo: '10',
    description: 'Pump',
    batches: [
      { itemId: '', qty: 3, tag: '' },
      { itemId: '', qty: 2, tag: 'PUMP-2' }
    ]
  }]);

  assert.equal(state.items.length, 2);
  assert.deepEqual(state.items.map(item => item.poId), ['new-po', 'new-po']);
  assert.deepEqual(state.items.map(item => item.poLineNo), ['10', '10']);
  assert.deepEqual(state.items.map(item => item.desc), ['Pump', 'Pump']);
  assert.deepEqual(state.items.map(item => item.qty), [3, 2]);
  assert.deepEqual(state.items.map(item => item.bulkItem), [true, false]);
  assert.equal(state.items[0].docGroupId, state.items[1].docGroupId);
});
