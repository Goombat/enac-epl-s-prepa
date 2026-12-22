// Vérifications indépendantes de quelques calculs de la revue scientifique.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = {};
context.window = context;
vm.createContext(context);
for (const file of ['data-sciences.js','data-sciences-niveau3.js','data-english.js',
  'program-epls.js','data-physique-complements.js','data-cours-complements.js','data-audit-complements.js','data-concours.js','data-approfondissement.js','data-synthese.js','data-format-epls.js','data-programme-maths.js','data-programme-physique.js','data-review-cards.js','data-cours-scientifiques.js']) {
  vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
const questions = [...context.SCIENCE_DATA.mathematiques.chapters, ...context.SCIENCE_DATA.physique.chapters]
  .flatMap(ch => ch.questions);
function expectAnswer(id, index) {
  const q = questions.find(q => q.id === id);
  assert.ok(q, id);
  assert.deepEqual(Array.from(q.correct), [index], id);
}
function close(a,b,tol=1e-10) { assert.ok(Math.abs(a-b)<tol, a+' ≠ '+b); }
function expectOption(id, text) {
  const q = questions.find(q => q.id === id);
  assert.ok(q, id);
  assert.deepEqual(Array.from(q.correct, i => q.options[i].slice(3)), [text], id);
}
// Deux condensateurs identiques, dont un seul initialement chargé.
const C=2e-6, U=12, finalVoltage=C*U/(2*C);
close(finalVoltage,U/2);
close(C*U**2/2 - (2*C)*finalVoltage**2/2, C*U**2/4);
expectAnswer('audit_circuits_avances_1',1);
expectAnswer('audit_circuits_avances_2',2);
expectAnswer('audit_circuits_avances_3',2);
// Bessel : x(D−x)=Df' et cas limite D=4f'.
close(30*(90-30),90*20);
close(60*(90-60),90*20);
close((4*20)**2-4*(4*20)*20,0);
// Entropie créée sur un cycle ditherme de l’annale analogue.
close(-1000/600+700/300,2/3);
// Maille CFC : quatre sphères de rayon r=a√2/4.
const r=Math.SQRT2/4;
close(4*(4*Math.PI*r**3/3),Math.PI/(3*Math.SQRT2));
expectAnswer('audit_chimie_aqueuse_1',2);
// Plan tangent et règle de chaîne pour f=x²+y², (x,y)=(t,2t).
close(((1.00001)**2*5-(0.99999)**2*5)/(2e-5),10,1e-8);
expectAnswer('audit_deux_variables_2',3);
// Somme de Riemann et intégrale exacte.
const n=10000;
let sum=0;
for(let k=1;k<=n;k++) sum+=Math.sin(Math.PI*k/n)/n;
close(sum,2/Math.PI,1e-8);
expectAnswer('audit_riemann_1',2);
// Équivalence de titrage et pH=pKa+1.
close(0.10*10/20,0.050);
close(10**(1),10);
expectAnswer('audit_chimie_aqueuse_3',2);
expectAnswer('audit_chimie_aqueuse_4',0);
// Matrice à diagonale unité et coefficients hors diagonale égaux à t.
for (const t of [-2,-0.5,0,0.3,1,2]) {
  const determinant = 1+2*t**3-3*t**2;
  close(determinant,(1-t)**2*(1+2*t));
}
expectOption('approfondissement_parametre_1','(1−t)²(1+2t)');
expectOption('approfondissement_parametre_4','b/(1+2t)');
// Homographie et transformation en suite géométrique.
let u=2, v0=(u-Math.SQRT2)/(u+Math.SQRT2);
const ratio=(3-Math.SQRT2)/(3+Math.SQRT2);
for(let k=1;k<=8;k++) {
  u=(3*u+2)/(u+3);
  close((u-Math.SQRT2)/(u+Math.SQRT2),ratio**k*v0);
}
expectOption('approfondissement_homographie_3','√2');
// Reste de (1+X)^n modulo X²+1, évalué en i.
let a=1,b=1;
for(let k=1;k<6;k++) [a,b]=[a+b,b-a];
close(a,-8); close(b,0);
expectOption('approfondissement_reste_complexe_3','−8X');
// Intégrales : récurrence par parties et quadrature indépendante.
let j=1-1/Math.E;
for(let k=1;k<=4;k++) {
  j=k*j-1/Math.E;
  let numeric=0, m=20000;
  for(let i=0;i<m;i++) { const x=(i+0.5)/m; numeric+=x**k*Math.exp(-x)/m; }
  close(j,numeric,2e-9);
}
expectOption('approfondissement_integrale_exponentielle_3','2−5/e');
// Équation de Bézout et solutions positives.
assert.equal(4*252-5*198,18);
assert.equal(252*20-198*25,90);
let solutions=0;
for(let x=0;x<=11;x++) for(let y=0;y<=14;y++) if(252*x+198*y===2772) solutions++;
assert.equal(solutions,2);
expectOption('approfondissement_euclide_6','2');
// Équilibre gazeux après compression à température constante.
const xi=(9-Math.sqrt(17))/8;
close(0.5*xi/(1-xi)**2,2);
expectOption('approfondissement_equilibre_gaz_4','(9−√17)/8');
// Loi d’Arrhenius et temps de demi-réaction.
close(Math.log(2)/(1/300-1/320),4800*Math.log(2),1e-9);
close(Math.exp(-2*Math.log(2)/10*20),1/16);
expectOption('approfondissement_arrhenius_3','4800 ln 2');
// Compression adiabatique irréversible : bilan et entropie créée.
close(1.5*(7/5-1),2-7/5);
assert.ok(1.5*Math.log(7/5)+Math.log(7/10)>0);
expectOption('approfondissement_compression_2','7/5');
// Fibre, filtre et circuit RLC.
close(Math.sqrt((1.5)**2-2),0.5);
close(1.5/Math.sqrt(1-(1/3)**2),9/(4*Math.sqrt(2)));
expectOption('approfondissement_fibre_3','(9/4)L/(c√2)');
close(Math.sqrt((1/2+1/10)/2),Math.sqrt(3/10));
expectOption('approfondissement_spectre_4','√(3/10)');
close(1/Math.sqrt(1+(2*(2-1/2))**2),1/Math.sqrt(10));
expectOption('approfondissement_rlc_force_6','U²/(20R)');
// Tige et ressort, puis lunette de Galilée.
const inertia=3*4**2/3, stiffness=3*9.81*4/2+5*4**2;
close(Math.sqrt(stiffness/inertia)**2,3*9.81/(2*4)+3*5/3);
close(1/(-1/10+1/8),40);
expectOption('approfondissement_lunette_4','+40 cm');
// Potentiels de réduction et couplage inductif.
close((0.8-0.2)/(0.118-0.059),600/59);
close((0.8-0.118*4)-(0.2-0.059*4),0.364);
expectOption('approfondissement_potentiel_ph_4','La médiamutation de Ox et Red en Int');
const reflectedReal=25*10/(10**2+10**2);
const reflectedImag=-25*10/(10**2+10**2);
close(2+reflectedReal,3.25);
close(10+reflectedImag,8.75);
close((2+reflectedReal)*2**2,13);
expectOption('approfondissement_bobines_couplees_2','3,25+8,75j Ω');
// Euler explicite : comparaison de trois pas et du facteur d’erreur.
for (const ratio of [0.5,1.5,2,2.2]) {
  let x=0;
  for(let k=0;k<6;k++) x+=ratio*(1-x);
  close(1-x,(1-ratio)**6);
  assert.equal(Math.abs(1-ratio)<1,ratio<2);
}
expectOption('approfondissement_euler_rc_2','3/4');
// Forme quadratique à deux variables.
for (const a of [-2,-1,-0.5,0,0.5,1,2]) {
  const x=0.7,y=-0.2;
  close(x*x+2*a*x*y+y*y,(x+a*y)**2+(1-a*a)*y*y);
}
expectOption('approfondissement_points_critiques_3','un minimum strict');
// Les groupes restent contigus dans une épreuve, sans doublons.
for (const [subjectKey,subject] of Object.entries(context.SCIENCE_DATA)) {
  const chapterIds = new Set(context.ENAC_SYLLABUS.subjects.find(s => s.key === subjectKey)
    .sections.flatMap(section => section.chapters));
  const bank = subject.chapters.filter(ch => chapterIds.has(ch.id)).flatMap(ch => ch.questions);
  const exam = context.buildScientificExam(bank,36,() => 0.37,subjectKey);
  assert.equal(exam.length,36);
  assert.equal(new Set(exam.map(q => q.id)).size,36);
  assert.ok(exam.every(q => !q.enrichment));
  for (const group of new Set(exam.map(q => q.examGroup).filter(Boolean))) {
    const indices = exam.flatMap((q,i) => q.examGroup === group ? [i] : []);
    assert.ok(indices.length >= 3);
    assert.equal(indices[indices.length-1]-indices[0],indices.length-1);
  }
  assert.ok(exam.some(q => q.examGroup));
  assert.ok(exam.filter(q => q.difficulty === 3).length >= 15);
  for (let seed=1;seed<=30;seed++) {
    let s=seed;
    const random=() => ((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
    const sample=context.buildScientificExam(bank,36,random,subjectKey);
    assert.equal(sample.length,36);
    assert.equal(new Set(sample.map(q=>q.id)).size,36);
    assert.ok(sample.every(q=>!q.enrichment));
    assert.ok(sample.filter(q=>q.difficulty===3).length >= 24);
    assert.ok(sample.filter(q=>q.examGroup).length >= (subjectKey === 'mathematiques' ? 18 : 25));
    for (const group of new Set(sample.map(q=>q.examGroup).filter(Boolean))) {
      const positions=sample.flatMap((q,i)=>q.examGroup===group?[i]:[]);
      assert.equal(positions.at(-1)-positions[0],positions.length-1);
      const numbers=positions.map(i=>Number(sample[i].id.split('_').at(-1)));
      assert.deepEqual(numbers,numbers.slice().sort((a,b)=>a-b));
    }
  }
}
console.log('Calculs scientifiques ciblés vérifiés.');
