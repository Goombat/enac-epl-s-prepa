(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StudyWorkload = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  // Each question contributes one first pass and up to one repeat.
  // Distribute the 10% repeat quota across chapters without rounding it up per chapter.
  function allocate(chapters, days) {
    const total = chapters.reduce((sum, ch) => sum + ch.questions.length, 0);
    const repeatTotal = Math.ceil(total * 0.1);
    let offset = 0;
    const quotas = new Map();
    const key = ch => JSON.stringify([ch.subject, ch.id]);
    // Keep quotas stable when the priority order changes between days.
    for (const ch of [...chapters].sort((a, b) => key(a).localeCompare(key(b), 'en'))) {
      const start = offset;
      offset += ch.questions.length;
      const quota = Math.floor(offset * repeatTotal / Math.max(1, total)) -
        Math.floor(start * repeatTotal / Math.max(1, total));
      quotas.set(key(ch), quota);
    }
    const entries = chapters.map(ch => {
      const quota = quotas.get(key(ch)) || 0;
      const answered = ch.questions.filter(q => q.answered).length;
      const repeated = ch.questions.filter(q => q.answered && q.attempts >= 2).length;
      return { ...ch, remaining: ch.questions.length - answered + Math.max(0, quota - repeated) };
    });
    const remaining = entries.reduce((sum, ch) => sum + ch.remaining, 0);
    const target = Math.ceil(remaining / Math.max(1, days));
    let budget = target;
    const focuses = [];
    for (const ch of entries) {
      if (!budget || !ch.remaining) continue;
      const count = Math.min(ch.remaining, budget, 5);
      focuses.push({ subject:ch.subject, id:ch.id, reason:ch.reason, target:count, attempts:0 });
      budget -= count;
    }
    // A small number of chapters may still contain more than five tasks each.
    while (budget > 0) {
      let added = 0;
      for (const focus of focuses) {
        const ch = entries.find(c => c.subject === focus.subject && c.id === focus.id);
        const count = Math.min(budget, ch.remaining - focus.target, 5);
        if (count > 0) { focus.target += count; budget -= count; added += count; }
      }
      if (!added) break;
    }
    return { total, repeatTotal, remaining, target, focuses };
  }
  return { allocate };
});
