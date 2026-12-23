const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync(require.resolve('./index.html'), 'utf8');
const nav = html.match(/<nav class="mobile-bottom-nav"[\s\S]*?<\/nav>/)?.[0];
assert.ok(nav);
for (const page of ['dashboard', 'plan', 'flashcards', 'program']) {
  const buttons = [...nav.matchAll(/<button\b[\s\S]*?<\/button>/g)].map(m => m[0]);
  const matching = buttons.filter(b => b.includes(`data-mobile-nav="${page}"`));
  assert.equal(matching.length, 1);
  assert.ok(matching[0].includes(`App.navigateTo('${page}')`));
  assert.ok(html.includes(`id="page-${page}"`));
}
assert.ok(nav.includes("App.navigateTo('settings')"));
const app = fs.readFileSync(require.resolve('./app.js'), 'utf8');
assert.match(app, /page === 'flash-history' \|\| page === 'flash-card-detail'/);
console.log('Liens de navigation mobile vérifiés.');
