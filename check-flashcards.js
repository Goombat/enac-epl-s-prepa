const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const app = fs.readFileSync('app.js', 'utf8');
function extract(first, next) {
  const start = app.indexOf('  function ' + first + '(');
  const end = app.indexOf('  function ' + next + '(', start);
  assert.ok(start >= 0 && end > start);
  return app.slice(start, end);
}
const progress = {};
const context = {
  localDateKey: () => '2026-12-22',
  addDaysToDateKey: (key, days) => new Date(Date.parse(key + 'T12:00:00Z') + days * 86400000).toISOString().slice(0, 10),
  getFlashProgress: () => progress,
  setFlashProgress: () => {},
  getCurrentFlashcards: () => [{id:'card'}],
  nextFlashcard: () => {},
  renderFlashcards: () => {},
  state: {flashcardMode:'all', flashcardIdx:0, flashcardOrder:['card']}
};
vm.createContext(context);
vm.runInContext(extract('flashcardDueDate', 'flashcardPriority') + extract('markFlashcard', 'nextFlashcard'), context);
assert.equal(context.isFlashcardDue({repetitions:1, lastReviewedDate:'2026-12-21', dueDate:'2026-12-22'}, '2026-12-22'), false);
assert.equal(context.isFlashcardDue({repetitions:1, lastReviewedDate:'2026-12-15', dueDate:'2026-12-16'}, '2026-12-22'), true);
context.markFlashcard(3);
assert.equal(progress.card.dueDate, '2026-12-29');
assert.equal(progress.card.learned, true);
assert.equal(progress.card.reviewHistory.length, 1);
assert.equal(progress.card.reviewHistory[0].rating, 3);
assert.equal(context.flashcardSessionsUntil('2026-12-29', '2026-12-22'), 7);
assert.equal(context.flashcardSessionsUntil('2026-12-20', '2026-12-22'), 0);
assert.equal(context.flashcardSessionsUntil('', '2026-12-22'), null);
assert.equal(context.flashcardReviewHistory({lastReviewedDate:'2026-12-20', dueDate:'2026-12-25', rating:2}).length, 1);
context.markFlashcard(4);
assert.equal(progress.card.repetitions, 1);
const next = context.scheduleFlashcard(progress.card, 3, '2026-12-29');
assert.ok(next.intervalDays > progress.card.intervalDays);
context.scheduleFlashcard({}, 0, '2026-12-22');
progress.card = context.scheduleFlashcard({}, 0, '2026-12-22');
assert.equal(progress.card.dueDate, '2026-12-22');
assert.equal(context.isFlashcardDue(progress.card, '2026-12-22'), true);
context.markFlashcard(2);
assert.equal(progress.card.dueDate, '2026-12-25');
assert.equal(context.isFlashcardDue(progress.card, '2026-12-22'), false);
progress.card = {};
context.markFlashcard(1);
assert.equal(progress.card.dueDate, '2026-12-23');
assert.equal(progress.card.learned, false);
const queueProgress = {};
const queue = {
  localDateKey: () => '2026-12-22',
  addDaysToDateKey: context.addDaysToDateKey,
  getFlashProgress: () => queueProgress,
  setFlashProgress: () => {},
  getAllFlashcards: () => [{id:'a', chapter:'A'}, {id:'b', chapter:'B'}],
  renderFlashcards: () => {},
  state: {flashcardMode:'due', flashcardSubject:'all', flashcardIdx:0,
    flashcardOrder:['a','b'], flashcardDeferred:new Set(), guidedSession:false, flashcardSingleReview:false}
};
vm.createContext(queue);
vm.runInContext(extract('flashcardDueDate', 'flashcardPriority') +
  extract('getCurrentFlashcards', 'renderFlashcards') +
  extract('markFlashcard', 'deferFlashcard'), queue);
queue.markFlashcard(3);
assert.equal(queue.getCurrentFlashcards().map(c => c.id).join(','), 'b');
assert.equal(queueProgress.a.dueDate, '2026-12-29');
queue.markFlashcard(0);
assert.equal(queue.getCurrentFlashcards().map(c => c.id).join(','), 'b');
queue.markFlashcard(2);
assert.equal(queue.getCurrentFlashcards().length, 0);
assert.equal(queueProgress.b.reviewHistory.length, 2);
assert.equal(queueProgress.b.dueDate, '2026-12-25');
// A failed card waits behind other due cards and new guided cards.
queue.state.flashcardOrder = ['a', 'b', 'c'];
queueProgress.a = {lastReviewedDate:'2026-12-20', dueDate:'2026-12-22', rating:2};
queueProgress.b = {lastReviewedDate:'2026-12-19', dueDate:'2026-12-22', rating:2};
queue.getAllFlashcards = () => [{id:'a', chapter:'A'}, {id:'b', chapter:'B'}, {id:'c', chapter:'C'}];
queue.state.flashcardRetryLast = null;
queueProgress.a.customCard = {front:'Question personnelle',back:'Réponse personnelle',updatedAt:'2026-12-20T00:00:00.000Z'};
queue.state.guidedSession = true;
queue.markFlashcard(0);
assert.equal(queue.getCurrentFlashcards().map(c => c.id).join(','), 'b,c,a');
assert.equal(queueProgress.a.customCard.front, 'Question personnelle');
queue.markFlashcard(3);
assert.equal(queue.getCurrentFlashcards().map(c => c.id).join(','), 'c,a');
queue.markFlashcard(2);
assert.equal(queue.getCurrentFlashcards().map(c => c.id).join(','), 'a');
queue.markFlashcard(0);
assert.equal(queue.getCurrentFlashcards().map(c => c.id).join(','), 'a');
queue.markFlashcard(3);
assert.equal(queue.getCurrentFlashcards().length, 0);
assert.equal(queueProgress.a.reviewHistory.length, 4);
assert.ok(queueProgress.a.dueDate > '2026-12-22');
queue.state.flashcardOrder = ['future'];
queueProgress.future = {lastReviewedDate:'2026-12-22', dueDate:'2027-01-05', rating:3};
queue.getAllFlashcards = () => [{id:'future', chapter:'Future'}];
queue.state.flashcardSingleReview = true;
assert.equal(queue.getCurrentFlashcards().map(c => c.id).join(','), 'future');

// Integrity checks on the canonical deduplicated flashcard deck and alias migration.
const dataCtx = { console: { log() {}, warn() {}, error: console.error }, state: {} };
dataCtx.window = dataCtx;
vm.createContext(dataCtx);
const indexHtml = fs.readFileSync('index.html', 'utf8');
for (const [, file] of indexHtml.matchAll(/<script src="([^"]+)"/g)) {
  if (/^(data-|program-epls)/.test(file)) vm.runInContext(fs.readFileSync(file, 'utf8'), dataCtx, { filename: file });
}
const allDeck = [];
for (const [sub, chapters] of [
  ['mathematiques', dataCtx.SCIENCE_DATA.mathematiques.chapters],
  ['physique', dataCtx.SCIENCE_DATA.physique.chapters],
  ['anglais', dataCtx.ENGLISH_DATA.english.chapters]
]) {
  for (const ch of chapters) {
    assert.equal((ch.flashcards || []).length, 0, 'Double source flashcards : ' + ch.id);
    for (const fc of ch.courseQuestions || []) {
      const id = `flash_${sub}_${ch.id}_${fc.id}`;
      allDeck.push({ id, sub, ch: ch.id, front: fc.front, back: fc.back });
    }
  }
}
assert.equal(Object.keys(dataCtx.ENAC_EXTRA_REVIEW_CARDS || {}).length, 0, 'ENAC_EXTRA_REVIEW_CARDS doit être vide');
assert.equal(Object.keys(dataCtx.ENAC_EXTRA_GAP_CARDS || {}).length, 0, 'ENAC_EXTRA_GAP_CARDS doit être vide');
for (const s of dataCtx.ENAC_SYLLABUS.subjects) {
  for (const sec of s.sections) {
    assert.equal((sec.reviewCards || []).length, 0, 'reviewCards résiduel : ' + sec.id);
  }
}
const deckIds = new Set(allDeck.map(c => c.id));
assert.equal(deckIds.size, allDeck.length, 'Identifiants de flashcards dupliqués');
const normFront = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
assert.equal(new Set(allDeck.map(c => c.sub + '|' + normFront(c.front))).size, allDeck.length, 'Intitulés de flashcards en doublon');
for (const c of allDeck) {
  for (const field of ['front', 'back']) {
    const txt = c[field];
    assert.ok(txt && txt.trim().length > 0, 'Carte vide : ' + c.id);
    const opens = (txt.match(/\\\(/g) || []).length;
    const closes = (txt.match(/\\\)/g) || []).length;
    assert.equal(opens, closes, 'Délimiteurs LaTeX non appariés : ' + c.id + ' (' + field + ')');
    assert.ok(!/∫ᵃᵇ|\[\[a,b\]|Σ\(k=0/.test(txt), 'Notation dégradée détectée : ' + c.id);
    assert.ok(!txt.replace(/\\\([\s\S]*?\\\)/g, '').includes('*'), 'Astérisque markdown résiduel : ' + c.id);
  }
  assert.ok(c.back.length >= 100, 'Réponse trop sommaire : ' + c.id);
}
const aliases = dataCtx.ENAC_FLASHCARD_ID_ALIASES || {};
for (const [from, to] of Object.entries(aliases)) {
  assert.notEqual(from, to, 'Alias circulaire trivial : ' + from);
  let cur = to;
  const seen = new Set([from]);
  while (aliases[cur]) {
    assert.ok(!seen.has(cur), 'Cycle d’alias : ' + from);
    seen.add(cur);
    cur = aliases[cur];
  }
  assert.ok(deckIds.has(cur), 'Cible d’alias absente : ' + from + ' -> ' + cur);
}
// Verify migrateFlashProgressAliases merges progress, reviewHistory and customCard safely.
const migCtx = { window: { ENAC_FLASHCARD_ID_ALIASES: aliases } };
vm.createContext(migCtx);
vm.runInContext(extract('resolveFlashcardAlias', 'getFlashProgress'), migCtx);
const sampleOld = 'flash_physique_electrocinetique_card_2';
const sampleCanon = 'flash_physique_circuits_avances_c1';
const migRes = migCtx.migrateFlashProgressAliases({
  [sampleOld]: {
    lastReviewedDate: '2026-12-20',
    dueDate: '2026-12-27',
    rating: 3,
    repetitions: 2,
    intervalDays: 7,
    learned: true,
    reviewHistory: [{ date: '2026-12-20', rating: 3, dueDate: '2026-12-27' }],
    customCard: { front: 'Q perso', back: 'R perso', updatedAt: '2026-12-21T00:00:00.000Z' }
  },
  [sampleCanon]: {
    lastReviewedDate: '2026-12-19',
    dueDate: '2026-12-22',
    rating: 2,
    repetitions: 1,
    intervalDays: 3,
    learned: false,
    reviewHistory: [{ date: '2026-12-19', rating: 2, dueDate: '2026-12-22' }]
  }
});
assert.equal(migRes.changed, true);
assert.equal(migRes.data[sampleOld], undefined);
assert.equal(migRes.data[sampleCanon].lastReviewedDate, '2026-12-20');
assert.equal(migRes.data[sampleCanon].reviewHistory.length, 2);
assert.equal(migRes.data[sampleCanon].customCard.front, 'Q perso');
console.log('Échéances, intégrité canonique (' + allDeck.length + ' cartes, ' + Object.keys(aliases).length + ' alias) et répétitions vérifiées.');
