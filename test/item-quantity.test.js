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

const context = {
  SUPPLY_STATUS: {
    Pending: { label: 'Pending', cls: 'c-neu' },
    Partial: { label: 'Partial', cls: 'c-warn' },
    Complete: { label: 'Complete', cls: 'c-good' }
  },
  dn: value => {
    if (!value) return null;
    const time = new Date(`${String(value).slice(0, 10)}T00:00:00Z`).getTime();
    return Number.isNaN(time) ? null : Math.floor(time / 86400000);
  },
  iso: day => new Date(day * 86400000).toISOString().slice(0, 10),
  eff: (item, key) => item[key] || ''
};
vm.createContext(context);
vm.runInContext(
  sourceBetween('function quantityNumber', 'function supplyStatus'),
  context
);

test('reports independent manufacturing and delivery balances and statuses', () => {
  const item = { qty: 30, manufacturedQty: 18, deliveredQty: 11 };

  assert.equal(context.quantityBalance(item, 'manufacturedQty'), 12);
  assert.equal(context.quantityBalance(item, 'deliveredQty'), 19);
  assert.equal(context.quantityStatus(item, 'manufacturedQty').label, 'Partial');
  assert.equal(context.quantityStatus(item, 'deliveredQty').label, 'Partial');
});

test('does not present an unknown legacy delivery balance as zero delivered', () => {
  const item = { qty: 30, manufacturedQty: 18, deliveredQty: 0, deliveryQtyTracked: false };

  assert.equal(context.quantityBalance(item, 'deliveredQty'), null);
});

test('calculates calendar-cycle EDD and compares it with vendor EDD', () => {
  const item = {
    productionStart: '2026-01-31',
    cycleDays: 30,
    edd: '2026-02-28'
  };

  assert.equal(context.cycleEdd(item), '2026-03-02');
  assert.equal(context.eddVariance(item), 2);
});
