// Vérifie le périmètre des entraînements automatiques et la conservation des options.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const context = {console:{log(){},warn(){},error:console.error}, state:{}, getFlashProgress:()=>({})};
context.window = context;
vm.createContext(context);
const html = fs.readFileSync('index.html','utf8');
for (const [,file] of html.matchAll(/<script src="([^"]+)"/g)) {
  if (/^(data-|program-epls)/.test(file)) vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
const app = fs.readFileSync('app.js','utf8');
function extract(first, next) {
  const start = app.indexOf('  function '+first+'(');
  const end = app.indexOf('  function '+next+'(', start);
  assert.ok(start >= 0 && end > start, first);
  return app.slice(start,end);
}
vm.runInContext(extract('getAllSubjects','getTheory') +
  extract('isProgramQuestion','getSkillEvidence') +
  extract('isProgramFlashcard','flashcardDueDate'), context);
for (const id of context.ENAC_OPTIONAL_PHYSICS_CHAPTERS) {
  assert.equal(context.isProgramChapter('physique',id),false,id);
  const chapter = context.getChapters('physique').find(ch => ch.id === id);
  assert.ok(chapter, id);
  for (const q of chapter.questions) assert.equal(context.isProgramQuestion('physique',chapter,q),false,q.id);
}
const all = context.getAllFlashcards(true), training = context.getAllFlashcards();
assert.ok(all.length > training.length, 'Les cartes optionnelles sont conservées');
for (const card of training.filter(c => c.subject === 'physique')) {
  assert.equal(context.isProgramChapter('physique',card.chapterId) ||
    context.ENAC_SYLLABUS.subjects.find(s => s.key === 'physique').sections.some(s => !s.optional && s.id === card.chapterId),true,card.id);
  assert.ok(!context.ENAC_OPTIONAL_PHYSICS_CHAPTERS.includes(card.chapterId),card.id);
}
const physics = context.ENAC_SYLLABUS.subjects.find(s => s.key === 'physique');
for (const section of physics.sections.filter(s => !s.optional)) for (const id of section.chapters) {
  if (!context.isProgramChapter('physique',id)) continue;
  const chapter = context.getChapters('physique').find(ch => ch.id === id);
  for (const q of chapter.questions.filter(q => context.isProgramQuestion('physique',chapter,q))) {
    assert.ok(!q.skills?.includes('phys-matter'), 'Question de chimie dans le parcours : '+q.id);
  }
}
console.log('Périmètre des QCM, chapitres et flash cards vérifié.');
