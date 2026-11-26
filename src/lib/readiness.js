export function computeReadiness(rule, checklist) {
  const items = rule?.requirements || [];
  const done = items.filter((r) => checklist[r.label] === 'done').length;
  const progress = items.filter((r) => checklist[r.label] === 'progress').length;
  const pct = items.length ? Math.round(((done + progress * 0.5) / items.length) * 100) : 0;
  return { pct, done, total: items.length, blockers: items.filter((r) => checklist[r.label] !== 'done') };
}
