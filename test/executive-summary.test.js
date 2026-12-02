const test = require('node:test');
const assert = require('node:assert/strict');
const { summarizeState } = require('../executive-summary');

function sampleState() {
  return {
    clients: [{ id: 'client-1', name: 'Client One' }],
    projects: [{ id: 'project-1', clientId: 'client-1', name: 'Project One' }],
    pos: [{ id: 'po-1', vendor: 'Acme', poDate: '2026-01-01', cdd: '2026-01-21' }],
    cats: [{ id: 'cat-1', docs: { DRAW: 1 }, stages: { PO: 1 } }],
    docTypes: [{ id: 'DRAW', name: 'Drawing', submitDays: 3, reviewDays: 5 }],
    stages: [{ id: 'PO', name: 'Purchase Order', weight: 100, pct: 0 }],
    items: [{
      id: 'item-1',
      no: '1',
      desc: 'Pressure vessel',
      projectId: 'project-1',
      poId: 'po-1',
      cat: 'cat-1',
      mat: 'CS',
      stg: { PO: { act: '2026-01-01' } },
      docs: { DRAW: { revs: [{ sub: '2026-01-05', ret: '2026-01-08', code: 'A' }] } }
    }],
    inspections: [
      { id: 'inspection-done', projectId: 'project-1', status: 'completed', openedAt: '2026-01-03', completedAt: '2026-01-10' },
      { id: 'inspection-open', projectId: 'project-1', status: 'open', openedAt: '2026-01-12' }
    ],
    escalations: [
      { id: 'escalation-open', projectId: 'project-1', title: 'Vendor action', level: 2, status: 'open', openedAt: '2026-01-10' },
      { id: 'escalation-closed-later', projectId: 'project-1', title: 'Late closure', level: 1, status: 'closed', openedAt: '2026-01-11', closedAt: '2026-01-20' }
    ]
  };
}

test('summarizes live progress and structured inspection and escalation records', () => {
  const summary = summarizeState(sampleState(), { date: '2026-01-16', period: 'weekly' });

  assert.equal(summary.overallProgress, 100);
  assert.deepEqual(summary.documents, { submitted: 1, approved: 1, pending: 0, total: 1 });
  assert.deepEqual(summary.inspections, { completed: 1, open: 1 });
  assert.equal(summary.openEscalations, 2);
  assert.equal(summary.periodStart, '2026-01-12');
  assert.equal(summary.periodEnd, '2026-01-16');
});

test('reports overdue document submissions and period boundaries', () => {
  const state = sampleState();
  state.items[0].docs.DRAW.revs = [];
  const summary = summarizeState(state, { date: '2026-01-10', period: 'monthly' });

  assert.equal(summary.documents.submitted, 0);
  assert.equal(summary.documents.pending, 1);
  assert.ok(summary.criticalDelays.some(delay => delay.title === 'Acme - Drawing Submission Delay'));
  assert.equal(summary.periodStart, '2026-01-01');
});

test('sums quantity balances by unit and counts shared batch documents once', () => {
  const state = sampleState();
  state.sharedDocs = {
    'po-line-10': { DRAW: { revs: [{ sub: '2026-01-05', ret: '2026-01-08', code: 'A' }] } }
  };
  state.items[0] = Object.assign(state.items[0], {
    docGroupId: 'po-line-10',
    qty: 10,
    uom: 'Nos',
    manufacturedQty: 7,
    deliveredQty: 4
  });
  state.items[0].docs = {};
  state.items.push(Object.assign({}, state.items[0], {
    id: 'item-2',
    no: '2',
    qty: 4,
    manufacturedQty: 3,
    deliveredQty: 2,
    stg: {}
  }));

  const summary = summarizeState(state, { date: '2026-01-16', period: 'weekly' });

  assert.deepEqual(summary.quantityBalances, [{
    unit: 'Nos',
    ordered: 14,
    manufactured: 10,
    manufacturingBalance: 4,
    delivered: 6,
    deliveryBalance: 8,
    deliveryUntracked: 0
  }]);
  assert.deepEqual(summary.documents, { submitted: 1, approved: 1, pending: 0, total: 1 });
});

test('marks legacy delivery balances unknown when no delivered quantity was recorded', () => {
  const state = sampleState();
  state.items[0] = Object.assign(state.items[0], {
    qty: 30,
    uom: 'Nos',
    manufacturedQty: 18,
    deliveredQty: 0,
    deliveryQtyTracked: false
  });

  const summary = summarizeState(state, { date: '2026-01-16', period: 'weekly' });

  assert.equal(summary.quantityBalances[0].delivered, 0);
  assert.equal(summary.quantityBalances[0].deliveryBalance, null);
  assert.equal(summary.quantityBalances[0].deliveryUntracked, 1);
});
