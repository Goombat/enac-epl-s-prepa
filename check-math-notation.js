const assert = require('node:assert/strict');
const { formatMathText, entries } = require('./math-notation.js');
const slash = String.fromCharCode(92);
const kernel = formatMathText('Ker(f)={x:f(x)=0} et Im(f)={f(x):x dans E}.');
assert.ok(kernel.includes(slash + 'operatorname{Ker}'));
assert.ok(kernel.includes(slash + 'operatorname{Im}'));
assert.equal(formatMathText(kernel), kernel);
assert.equal(formatMathText('Déjà ' + slash + '(z = a + ib' + slash + ')'),
  'Déjà ' + slash + '(z = a + ib' + slash + ')');
assert.equal(formatMathText('texte sans formule'), 'texte sans formule');
assert.ok(formatMathText('(re^{iθ})ⁿ = rⁿe^{inθ}').includes(slash + 'theta'));
assert.ok(formatMathText('u(f)² ≈ Σ(∂f/∂xᵢ)²u(xᵢ)²').includes(slash + 'partial'));
assert.equal(new Set(entries.map(([plain]) => plain)).size, entries.length);
console.log('Notation des fiches et des cours vérifiée : ' + entries.length + ' expressions.');
