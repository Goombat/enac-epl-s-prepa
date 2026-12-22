// Vérifications locales ciblées des fonctions de suivi et de fusion.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const app = fs.readFileSync('app.js', 'utf8');
function extract(name, next) {
  const start = app.indexOf('  function ' + name + '(');
  const end = app.indexOf('  function ' + next + '(', start);
  if (start < 0 || end < 0) throw Error('Fonction absente : ' + name);
  return app.slice(start, end);
}
const progress = {};
const context = {
  validateBackup: b => b.data,
  BACKUP_FORMAT: 'test', BACKUP_VERSION: 1,
  getProgress: () => progress,
  localDateKey: date => date.toISOString().slice(0, 10)
};
vm.createContext(context);
vm.runInContext(extract('mergeCloudBackups', 'accountCacheKey') +
  extract('isProgramQuestion', 'getSkillEvidence') +
  extract('getSkillEvidence', 'getProgramItems'), context);
const cloud = {data:{progress:{q:{answered:true, correct:false, lastAttempt:'2026-01-01', attempts:[{lastAttempt:'2026-01-01',correct:false}]}}, generalReviews:[{id:'a'}]}};
const local = {data:{progress:{q:{answered:true, correct:true, lastAttempt:'2026-01-02', attempts:[{lastAttempt:'2026-01-02',correct:true}]}}, generalReviews:[{id:'b'}]}};
const merged = context.mergeCloudBackups(cloud, local, true).data;
assert.equal(merged.progress.q.correct, true);
assert.equal(merged.progress.q.attempts.length, 2);
assert.equal(merged.generalReviews.length, 2);
const section = {id:'skill', chapters:[{id:'ch', questions:Array.from({length:5}, (_,i) => ({id:'q'+i, skills:['skill']}))}]};
section.chapters[0].questions.forEach((q,i) => {
  progress['sub_ch_' + q.id] = {answered:true, correct:true, lastAttempt:i ? '2026-01-02' : '2026-01-01'};
});
assert.equal(context.getSkillEvidence(section, 'sub').mastered, true);
assert.equal(context.getSkillEvidence({...section, gap:true}, 'sub').mastered, false);
section.chapters[0].questions[0].skills = [];
assert.equal(context.getSkillEvidence(section, 'sub').mastered, false);
console.log('Fusion et validation des domaines vérifiées.');
