function dayNumber(value) {
  if (!value) return null;
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : Math.floor(date.getTime() / 86400000);
}

function dayIso(day) {
  return new Date(day * 86400000).toISOString().slice(0, 10);
}

function applicable(rule, key, kind, material) {
  if (rule === 1 || rule === true) return true;
  if (rule === 0 || rule === false) return false;
  if (rule !== 'M') return !!rule;
  if (key === 'HT') return material === 'LAS';
  if (key === 'PICK') return material === 'SS';
  if (key === 'SURF') return kind === 'doc' ? material !== 'SS' : true;
  return true;
}

function summarizeState(state, options) {
  const data = state || {};
  const reportDay = dayNumber(options.date) || dayNumber(new Date().toISOString());
  const date = dayIso(reportDay);
  const period = ['daily', 'weekly', 'monthly'].includes(options.period) ? options.period : 'daily';
  const dateObject = new Date(reportDay * 86400000);
  let periodStart = reportDay;
  if (period === 'weekly') {
    periodStart -= (dateObject.getUTCDay() + 6) % 7;
  } else if (period === 'monthly') {
    periodStart = Date.UTC(dateObject.getUTCFullYear(), dateObject.getUTCMonth(), 1) / 86400000;
  }

  const projects = new Map((data.projects || []).map(project => [project.id, project]));
  const clients = new Map((data.clients || []).map(client => [client.id, client]));
  const pos = new Map((data.pos || []).map(po => [po.id, po]));
  const categories = data.cats || [];
  const defaultCategory = categories[categories.length - 1] || { docs: {}, stages: {} };
  const docTypes = data.docTypes || [];
  const stages = data.stages || [];
  const items = data.items || [];
  const inspections = data.inspections || [];
  const escalations = data.escalations || [];
  const sharedDocs = data.sharedDocs || {};
  const quantityTotals = new Map();
  for (const item of items) {
    if (item.qty === '' || item.qty == null || !Number.isFinite(Number(item.qty)) || Number(item.qty) < 0) continue;
    const unit = String(item.uom || 'units').trim() || 'units';
    const totals = quantityTotals.get(unit) || {
      ordered: 0,
      manufactured: 0,
      manufacturingBalance: 0,
      delivered: 0,
      deliveryBalance: 0,
      deliveryUntracked: 0
    };
    const ordered = Number(item.qty);
    const manufactured = Math.max(0, Number(item.manufacturedQty) || 0);
    totals.ordered += ordered;
    totals.manufactured += manufactured;
    totals.manufacturingBalance += Math.max(0, ordered - manufactured);
    if (item.deliveryQtyTracked === false) {
      totals.deliveryUntracked += 1;
    } else {
      const delivered = Math.max(0, Number(item.deliveredQty) || 0);
      totals.delivered += delivered;
      totals.deliveryBalance += Math.max(0, ordered - delivered);
    }
    quantityTotals.set(unit, totals);
  }
  const quantityBalances = [...quantityTotals.entries()].map(([unit, totals]) => ({
    unit,
    ...totals,
    deliveryBalance: totals.deliveryUntracked ? null : totals.deliveryBalance
  }));
  const docsFor = item => item.docGroupId && sharedDocs[item.docGroupId] || item.docs || {};

  const effective = (item, key) => {
    if (item[key]) return item[key];
    const po = pos.get(item.poId);
    const field = { vendor: 'vendor', po: 'poNo', poDate: 'poDate', cdd: 'cdd', edd: 'edd' }[key];
    return po && field ? po[field] || '' : '';
  };
  const applicableDocuments = item => {
    const category = categories.find(value => value.id === item.cat) || defaultCategory;
    const docs = docsFor(item);
    return docTypes.concat((item.xdocs || []).map(doc => Object.assign({ custom: true }, doc)))
      .filter(doc => {
        const override = docs[doc.id];
        if (override && typeof override.app === 'boolean') return override.app;
        if (doc.custom) return true;
        return applicable(category.docs && category.docs[doc.id], doc.id, 'doc', item.mat);
      });
  };
  const documentRows = [];
  const seenSharedDocuments = new Set();
  const itemRows = [];

  for (const item of items) {
    const docs = docsFor(item);
    const itemDocs = applicableDocuments(item).map(doc => {
      const value = docs[doc.id] || {};
      const sharedKey = `${item.docGroupId || item.id}|${doc.id}`;
      const includeInSummary = !seenSharedDocuments.has(sharedKey);
      seenSharedDocuments.add(sharedKey);
      const revisions = (value.revs || []).filter(revision => dayNumber(revision.sub) != null);
      const latest = revisions.length ? revisions[revisions.length - 1] : null;
      const approved = !!latest && ['A', 'AC'].includes(latest.code);
      const submitted = revisions.length > 0;
      const poDay = dayNumber(effective(item, 'poDate'));
      const plannedSubmission = dayNumber(value.plan) != null
        ? dayNumber(value.plan)
        : poDay == null ? null : poDay + (+doc.submitDays || 0);
      let delayReason = '';
      if (!latest && plannedSubmission != null && reportDay > plannedSubmission) delayReason = 'Submission';
      else if (latest && !approved) {
        if (['RS', 'RJ'].includes(latest.code)) {
          const base = dayNumber(latest.ret) == null ? dayNumber(latest.sub) : dayNumber(latest.ret);
          const due = base == null ? null : base + (+doc.resubmitDays || 7);
          if (due != null && reportDay > due) delayReason = 'Re-submission';
        } else {
          const submittedDay = dayNumber(latest.sub);
          if (submittedDay != null && reportDay > submittedDay + (+doc.reviewDays || 0)) delayReason = 'Review';
        }
      }
      const row = { item, doc, submitted, approved, delayReason };
      if (includeInSummary) documentRows.push(row);
      return row;
    });

    const category = categories.find(value => value.id === item.cat) || defaultCategory;
    const poDay = dayNumber(effective(item, 'poDate'));
    const cddDay = dayNumber(effective(item, 'cdd'));
    const lead = poDay != null && cddDay != null ? cddDay - poDay : null;
    const itemStages = [];
    for (const stage of stages) {
      itemStages.push(stage);
      (item.xstg || []).filter(custom => custom.after === stage.id)
        .forEach(custom => itemStages.push(Object.assign({ custom: true }, custom)));
    }
    (item.xstg || []).filter(custom => !stages.some(stage => stage.id === custom.after))
      .forEach(custom => itemStages.push(Object.assign({ custom: true }, custom)));
    const applicableStages = itemStages.filter(stage => {
      const override = item.stg && item.stg[stage.id];
      if (override && typeof override.app === 'boolean') return override.app;
      if (stage.custom) return true;
      return applicable(category.stages && category.stages[stage.id], stage.id, 'stage', item.mat);
    });
    const stageWeight = stage => {
      const override = item.stg && item.stg[stage.id];
      return override && override.w !== undefined && override.w !== '' ? (+override.w || 0) : (+stage.weight || 0);
    };
    const stagePercent = stage => {
      const override = item.stg && item.stg[stage.id];
      return override && override.pct !== undefined && override.pct !== '' ? (+override.pct || 0) : (+stage.pct || 0);
    };
    const totalStageWeight = applicableStages.reduce((sum, stage) => sum + stageWeight(stage), 0) || 1;
    let cumulativeWeight = 0;
    let lastPlan = -Infinity;
    const progressStages = applicableStages.map(stage => {
      const override = item.stg && item.stg[stage.id] || {};
      let planned = dayNumber(override.plan);
      if (planned == null && lead != null) planned = Math.round(poDay + stagePercent(stage) / 100 * lead);
      if (stage.id === 'PO' && dayNumber(override.plan) == null && poDay != null) planned = poDay;
      if (planned != null) lastPlan = Math.max(lastPlan, planned);
      cumulativeWeight += stageWeight(stage) / totalStageWeight * 100;
      let actual = dayNumber(override.act);
      if (stage.id === 'PO' && actual == null && poDay != null) actual = poDay;
      if (stage.id === 'DOC' && actual == null && itemDocs.length && itemDocs.every(doc => doc.approved)) {
        const approvalDays = itemDocs.map(doc => {
        const value = docs[doc.doc.id] || {};
          const revisions = (value.revs || []).filter(revision => dayNumber(revision.sub) != null);
          const latest = revisions[revisions.length - 1];
          return latest ? (dayNumber(latest.ret) == null ? dayNumber(latest.sub) : dayNumber(latest.ret)) : null;
        }).filter(value => value != null);
        if (approvalDays.length) actual = Math.max(...approvalDays);
      }
      return { stage, weight: stageWeight(stage) / totalStageWeight * 100, planned: planned == null ? null : lastPlan, actual };
    });
    const hasPlan = progressStages.length > 0 && progressStages.every(stage => stage.planned != null);
    const rawActual = progressStages.reduce((sum, stage) => sum + (stage.actual != null && stage.actual <= reportDay ? stage.weight : 0), 0);
    const firstIncomplete = progressStages.find(stage => stage.actual == null || stage.actual > reportDay);
    const current = item.cur || {};
    const partial = firstIncomplete && current.stage === firstIncomplete.stage.id
      ? firstIncomplete.weight * Math.min(100, Math.max(0, +current.pct || 0)) / 100
      : 0;
    const actual = hasPlan ? Math.min(100, rawActual + partial) : 0;
    const planPoints = progressStages.map((stage, index) => {
      const cumulative = progressStages.slice(0, index + 1).reduce((sum, previous) => sum + previous.weight, 0);
      return [stage.planned, cumulative];
    });
    let planned = 0;
    if (hasPlan && planPoints.length) {
      if (reportDay >= planPoints[planPoints.length - 1][0]) planned = 100;
      else if (reportDay >= planPoints[0][0]) {
        for (let index = 1; index < planPoints.length; index++) {
          const [nextDay, nextPct] = planPoints[index];
          if (reportDay < nextDay) {
            const [previousDay, previousPct] = planPoints[index - 1];
            planned = reportDay === previousDay ? previousPct
              : previousPct + (nextPct - previousPct) * ((reportDay - previousDay) / Math.max(1, nextDay - previousDay));
            break;
          }
        }
      }
    }
    const dispatch = progressStages.find(stage => stage.stage.id === 'DSP');
    const dispatched = !!dispatch && dispatch.actual != null && dispatch.actual <= reportDay;
    const variance = hasPlan ? actual - planned : null;
    const status = !dispatched && cddDay != null && reportDay > cddDay ? 'critical'
      : variance != null && variance <= -25 ? 'critical'
        : variance != null && variance <= -10 ? 'behind' : 'on-track';
    itemRows.push({
      item,
      vendor: effective(item, 'vendor'),
      actual,
      weight: data.meta && data.meta.weighting === 'weight' ? Math.max(0, +item.weight || 0) : 1,
      delayed: !dispatched && ['critical', 'behind'].includes(status),
      stage: firstIncomplete && firstIncomplete.stage.name || '',
      cddDay
    });
  }

  const totalItemWeight = itemRows.reduce((sum, row) => sum + row.weight, 0) || 1;
  const overallProgress = itemRows.reduce((sum, row) => sum + row.actual * row.weight, 0) / totalItemWeight;
  const approvedDocuments = documentRows.filter(row => row.approved).length;
  const submittedDocuments = documentRows.filter(row => row.submitted).length;
  const criticalDelays = [];
  const seenDelays = new Set();
  for (const row of documentRows) {
    if (!row.delayReason) continue;
    const vendor = itemRows.find(itemRow => itemRow.item.id === row.item.id).vendor || 'Unassigned vendor';
    const key = `${row.item.id}|${row.doc.id}|${row.delayReason}`;
    if (seenDelays.has(key)) continue;
    seenDelays.add(key);
    criticalDelays.push({
      title: `${vendor} - ${row.doc.name || 'Document'} ${row.delayReason} Delay`,
      detail: `Item ${row.item.no || ''} ${row.item.desc || ''}`.trim(),
      projectId: row.item.projectId
    });
  }
  for (const row of itemRows) {
    if (!row.delayed) continue;
    const vendor = row.vendor || 'Unassigned vendor';
    const key = `${row.item.id}|schedule`;
    if (seenDelays.has(key)) continue;
    seenDelays.add(key);
    criticalDelays.push({
      title: `${vendor} - ${row.stage || 'Schedule'} Delay`,
      detail: `Item ${row.item.no || ''} ${row.item.desc || ''}`.trim(),
      projectId: row.item.projectId
    });
  }
  criticalDelays.sort((a, b) => a.title.localeCompare(b.title));

  const scopedInspections = inspections.filter(record => {
    const opened = dayNumber(record.openedAt || record.date || record.createdAt);
    return opened == null || opened <= reportDay;
  });
  const inspectionCompleted = scopedInspections.filter(record => {
    const completed = dayNumber(record.completedAt || record.completedDate);
    return (record.status === 'completed' || completed != null) && (completed == null || completed <= reportDay);
  }).length;
  const inspectionOpen = scopedInspections.filter(record => {
    const completed = dayNumber(record.completedAt || record.completedDate);
    return record.status !== 'completed' && completed == null || (completed != null && completed > reportDay);
  }).length;
  const openEscalations = escalations.filter(record => {
    const opened = dayNumber(record.openedAt || record.date || record.createdAt);
    const closed = dayNumber(record.closedAt);
    return (opened == null || opened <= reportDay) && (closed == null ? record.status !== 'closed' : closed > reportDay);
  });
  const fullyDispatched = items.filter(item => {
    const dispatches = Array.isArray(item.dispatches) ? item.dispatches : [];
    const delivered = dispatches.length ? dispatches.reduce((sum, dispatch) => sum + (Number(dispatch.qty) || 0), 0) : (Number(item.deliveredQty) || 0);
    return Number(item.qty) > 0 && delivered >= Number(item.qty);
  });
  const onTimeCount = fullyDispatched.filter(item => {
    const dispatches = Array.isArray(item.dispatches) ? item.dispatches : [];
    const last = dispatches.length ? dispatches.map(dispatch => dispatch.date).filter(Boolean).sort().pop() : '';
    const cdd = effective(item, 'cdd');
    return !!last && (!cdd || dayNumber(last) <= dayNumber(cdd));
  }).length;
  const onTimeDeliveryPercent = fullyDispatched.length ? Math.round(onTimeCount / fullyDispatched.length * 1000) / 10 : 0;
  const projectNames = new Map([...projects].map(([id, project]) => [id, project.name]));
  const clientNames = new Map([...clients].map(([id, client]) => [id, client.name]));
  const scopeName = projectId => {
    const project = projects.get(projectId);
    return project ? `${clientNames.get(project.clientId) || ''} · ${project.name}` : '';
  };

  return {
    date,
    period,
    periodStart: dayIso(periodStart),
    periodEnd: date,
    overallProgress: Math.round(overallProgress * 10) / 10,
    onTimeDeliveryPercent,
    quantityBalances,
    documents: {
      submitted: submittedDocuments,
      approved: approvedDocuments,
      pending: Math.max(0, documentRows.length - approvedDocuments),
      total: documentRows.length
    },
    inspections: { completed: inspectionCompleted, open: inspectionOpen },
    criticalDelays: criticalDelays.slice(0, 8),
    openEscalations: openEscalations.length,
    escalationItems: openEscalations.slice(0, 10).map(record => ({
      title: record.title || 'Open escalation',
      level: Number(record.level) || 1,
      project: scopeName(record.projectId)
    })),
    scope: { projects: projects.size, clients: clients.size },
    generatedAt: new Date().toISOString()
  };
}

module.exports = { summarizeState, dayNumber };
