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
console.log('Échéances et répétitions des fiches vérifiées.');
