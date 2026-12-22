// Vérification locale du chargement et de la structure des contenus.
const fs = require('node:fs');
const vm = require('node:vm');
const context = { console: { log() {}, warn() {}, error: console.error } };
context.window = context;
vm.createContext(context);
const scripts = ['data-sciences.js','data-sciences-niveau3.js','data-english.js',
  'program-epls.js','data-physique-complements.js','data-cours-complements.js','data-audit-complements.js','data-concours.js','data-approfondissement.js','data-synthese.js','data-format-epls.js','data-programme-maths.js','data-programme-physique.js','data-programme-anglais.js','data-review-cards.js','data-cours-scientifiques.js'];
for (const file of scripts) vm.runInContext(fs.readFileSync(file, 'utf8'), context, {filename:file});
const html = fs.readFileSync('index.html', 'utf8');
if (!html.includes('src="app.js"') || !html.includes('href="app.css"')) throw Error('Ressources principales absentes');
new vm.Script(fs.readFileSync('app.js', 'utf8'), {filename:'app.js'});
const errors = [], ids = new Set(), skillIds = new Set(context.ENAC_SYLLABUS.subjects.flatMap(s => s.sections.map(x => x.id)));
let questions = 0, synthesis = 0;
for (const data of [...Object.values(context.SCIENCE_DATA), context.ENGLISH_DATA.english]) {
  for (const chapter of data.chapters) {
    if (!chapter.theory?.includes('Compétence à travailler') ||
        !chapter.theory.includes('Application guidée')) {
      errors.push('Complément pédagogique absent : '+chapter.id);
    }
  }
}
for (const subject of context.ENAC_SYLLABUS.subjects) {
  const data = subject.key === 'anglais' ? context.ENGLISH_DATA.english : context.SCIENCE_DATA[subject.key];
  const chapters = data.chapters || data.sections.flatMap(s => s.chapters || [s]);
  for (const section of subject.sections) for (const id of section.chapters) {
    if (!chapters.some(ch => ch.id === id)) errors.push('Chapitre absent : '+id);
  }
  for (const chapter of chapters) for (const q of chapter.questions || []) {
    questions++;
    if (q.synthesis) synthesis++;
    if (ids.has(q.id)) errors.push('Identifiant répété : '+q.id);
    ids.add(q.id);
    const answers = Array.isArray(q.correct) ? q.correct : [q.correct];
    if (q.options?.length !== 5 || !answers.length || answers.some(n => !Number.isInteger(n) || n < 0 || n >= 5) || !q.explanation)
      errors.push('Question invalide : '+q.id);
    if (subject.key !== 'anglais' && (answers.length > 2 || new Set(answers).size !== answers.length ||
        (answers.includes(4) && answers.length !== 1) || !/^E[)] Aucune de ces réponses[.!]?$/.test(q.options?.[4])))
      errors.push('Format scientifique EPL/S invalide : '+q.id);
    if ((q.skills || []).some(id => !skillIds.has(id))) errors.push('Domaine inconnu : '+q.id);
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log('Structure valide : '+questions+' questions, dont '+synthesis+' de synthèse.');
