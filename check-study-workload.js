const assert = require('node:assert/strict');
const { allocate } = require('./study-workload.js');
const chapter = (id, count, answered = 0, repeated = 0) => ({
  subject:'maths', id,
  questions:Array.from({length:count}, (_, i) => ({answered:i < answered, attempts:i < repeated ? 2 : i < answered ? 1 : 0}))
});
const initial = allocate([chapter('a', 50), chapter('b', 50)], 10);
assert.equal(initial.total, 100);
assert.equal(initial.repeatTotal, 10);
assert.equal(initial.remaining, 110);
assert.equal(initial.target, 11);
assert.equal(initial.focuses.reduce((sum, f) => sum + f.target, 0), 11);
assert.equal(allocate([chapter('a', 50, 50, 5), chapter('b', 50, 50, 5)], 1).remaining, 0);
assert.equal(allocate([chapter('a', 50, 50, 0), chapter('b', 50, 50, 0)], 2).target, 5);
assert.equal(allocate([chapter('b', 50, 50, 5), chapter('a', 50, 50, 5)], 1).remaining, 0);
assert.equal(allocate([chapter('a', 1)], 0).target, 2);
assert.equal(allocate([], 5).target, 0);
console.log('Charge automatique et marge de répétition vérifiées.');
