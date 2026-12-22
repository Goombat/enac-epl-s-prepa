// Contrôles indépendants ciblés des compléments PCSI et de physique MPSI.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const context = {console:{log(){},warn(){},error:console.error}};
context.window = context;
vm.createContext(context);
const html = fs.readFileSync("index.html","utf8");
for (const [,file] of html.matchAll(/<script src="([^"]+)"/g)) {
  if (/^(data-|program-epls)/.test(file)) vm.runInContext(fs.readFileSync(file,"utf8"),context,{filename:file});
}
const near = (a,b,tol=1e-10) => assert.ok(Math.abs(a-b) < tol, a+" ≠ "+b);
const physics = context.ENAC_SYLLABUS.subjects.find(s => s.key === "physique");
assert.deepEqual(Array.from(physics.sections.filter(s => s.optional).map(s => s.id)),["phys-matter","phys-risk"]);
assert.deepEqual(Array.from(context.ENAC_OPTIONAL_PHYSICS_CHAPTERS),["chimie_transformations","chimie_aqueuse","securite_mesures"]);
for (const subject of context.ENAC_SYLLABUS.subjects.filter(s => s.key !== "anglais")) {
  const chapters = context.SCIENCE_DATA[subject.key].chapters;
  for (const section of subject.sections.filter(s => !s.optional)) {
    const questions = chapters.flatMap(ch => ch.questions).filter(q => q.skills?.includes(section.id) && !q.enrichment);
    assert.ok(questions.length >= 5, "Moins de cinq questions ciblées : "+section.id);
    for (const chapter of chapters) for (const question of chapter.questions) {
      if (question.id.startsWith("scientifique_") && question.skills?.includes(section.id)) {
        assert.ok(section.chapters.includes(chapter.id), "Lien de chapitre absent : "+question.id);
      }
    }
  }
}
const expRemainder = x => Math.abs(Math.exp(x)-1-x-x*x/2);
for (const x of [-0.2,-0.1,0,0.1,0.2]) {
  assert.ok(expRemainder(x) <= Math.exp(0.2)*Math.abs(x)**3/6 + 1e-15);
}
near(-10*Math.log10(2),-3.010299956639812);
near(-10*Math.log10(101),-20.043213737826427);
near(-Math.atan(1),-Math.PI/4);
near(3*(1/4)**2*(3/4)/2+3*(3/4)**2*(1/4)/2,9/32);
near(9/16+9/16,9/8);
near(1-300/500,0.4);
near(13.6*(1/4-1/9),1.888888888888889);
const hbar = 1.054571817e-34, electronMass = 9.1093837e-31;
near(hbar/(2*electronMass*1e-10)/1e5,5.789,0.002);
const find = id => Object.values(context.SCIENCE_DATA).flatMap(s => s.chapters).flatMap(c => c.questions).find(q => q.id === id);
assert.ok(find("scientifique_concours_2_2").options[find("scientifique_concours_2_2").correct[0]].includes("9/8"));
assert.ok(find("scientifique_concours_3_2").options[find("scientifique_concours_3_2").correct[0]].includes("ω₀/2"));
console.log("Périmètre, questions ciblées et calculs PCSI/MPSI vérifiés.");
