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
  state: {flashcardMode:'all', flashcardIdx:0, flashcardOrder:['card']}
};
vm.createContext(context);
vm.runInContext(extract('flashcardDueDate', 'flashcardPriority') + extract('markFlashcard', 'nextFlashcard'), context);
assert.equal(context.isFlashcardDue({repetitions:1, lastReviewedDate:'2026-12-21', dueDate:'2026-12-22'}, '2026-12-22'), false);
assert.equal(context.isFlashcardDue({repetitions:1, lastReviewedDate:'2026-12-15', dueDate:'2026-12-16'}, '2026-12-22'), true);
context.markFlashcard(3);
assert.equal(progress.card.dueDate, '2026-12-29');
assert.equal(progress.card.learned, true);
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
console.log('Échéances et répétitions des fiches vérifiées.');
