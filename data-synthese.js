// Exercices originaux de synthèse. Chaque question est reliée aux domaines travaillés.
(function () {
  const add = (subject, chapter, rows) => {
    const target = window.SCIENCE_DATA?.[subject]?.chapters.find(c => c.id === chapter);
    if (!target) return;
    rows.forEach(([question, options, correct, explanation, skills], i) => {
      target.questions.push({
        id:'synth_'+chapter+'_'+(i+1), question,
        options:options.map((text, j) => String.fromCharCode(65+j)+') '+text),
        correct:[correct], explanation, skills, synthesis:true, difficulty:3
      });
    });
  };
  add('mathematiques','integration',[
    ['Pour a > 0, on pose I(a) = ∫₀¹ x/(1+ax) dx. Quelle expression obtient-on ?', ['(a − ln(1+a))/a²','ln(1+a)/a','1/(1+a)','a² − ln(a)','0'],0,'Écrire x/(1+ax) = 1/a − 1/[a(1+ax)], puis intégrer. Les primitives donnent 1/a − ln(1+a)/a².',['math-integration','math-limits']],
    ['Pour n ≥ 1, Iₙ = ∫₀¹ xⁿ dx. Quelle est la limite de nIₙ ?', ['0','1','2','+∞','−1'],1,'Iₙ = 1/(n+1), puis n/(n+1) tend vers 1.',['math-integration','math-real-sequences']]
  ]);
  add('mathematiques','probabilites',[
    ['Une urne contient 2 boules rouges et 1 bleue. Deux tirages indépendants avec remise donnent X, le nombre de rouges. Quelle est E(X) ?', ['2/3','4/3','1/3','2','1'],1,'X est la somme de deux indicatrices de moyenne 2/3. Par linéarité, E(X)=4/3.',['math-probability','math-counting']]
  ]);
  add('physique','circuits_avances',[
    ['Un passe-bas RC a R = 1 kΩ et C = 1 µF. Pour une entrée sinusoïdale de pulsation 1000 rad/s, le gain en amplitude vaut environ', ['0','0,707','1','2','1000'],1,'RC = 10⁻³ s, donc ωRC = 1. Le module de H = 1/(1+jωRC) vaut 1/√2.',['phys-first-order','phys-filtering']]
  ]);
  add('physique','chimie_transformations',[
    ['Pour A → B, une quantité de A passe de 0,8 mol à 0,4 mol en 20 s à volume constant de 2 L. Quelle est la vitesse volumique moyenne ?', ['0,01 mol·L⁻¹·s⁻¹','0,02 mol·L⁻¹·s⁻¹','0,04 mol·L⁻¹·s⁻¹','0,4 mol·L⁻¹·s⁻¹','2 mol·L⁻¹·s⁻¹'],0,'L’avancement augmente de 0,4 mol. La vitesse moyenne vaut 0,4/(2 × 20).',['phys-matter','phys-measures']]
  ]);
  // Texte original fondé sur une publication datée de l’ESA.
  const reading = window.ENGLISH_DATA?.english?.chapters.find(c => c.id === 'reading_comprehension');
  if (reading) {
    const passage = 'On 15 September 2026, a Vega-C rocket launched FLEX and Sentinel-3C from French Guiana. FLEX is designed to measure fluorescence emitted by plants during photosynthesis. Sentinel-3C observes oceans, land, ice and the atmosphere. The two satellites were released separately into orbit.';
    [
      ['What is the main purpose of FLEX?', ['To measure plant fluorescence','To carry passengers','To map only ice','To launch rockets','To measure aircraft speed'],0,'Le texte indique que FLEX mesure la fluorescence des plantes.'],
      ['In the passage, “released separately” means that the satellites', ['stayed on the rocket','were deployed individually','were launched from different countries','were joined in orbit','failed to reach orbit'],1,'Separately signifie séparément.']
    ].forEach(([question, options, correct, explanation], i) => reading.questions.push({
      id:'eng_esa_2026_'+(i+1), question, passage,
      options:options.map((text,j) => String.fromCharCode(65+j)+') '+text),
      correct:[correct], explanation, difficulty:2, skills:['eng-reading'],
      source:'https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/flex-and-sentinel-3c-launched'
    }));
  }
  // Les anciennes questions sont associées au premier domaine du chapitre.
  // Cette indication sert à orienter les révisions. Une validation par
  // compétence exige une association explicite et une relecture pédagogique.
  (window.ENAC_SYLLABUS?.subjects || []).forEach(subject => {
    const data = subject.key === 'anglais' ? window.ENGLISH_DATA : window.SCIENCE_DATA?.[subject.key];
    const chapters = data?.chapters || data?.english?.chapters || data?.sections?.flatMap(s => s.chapters || [s]) || [];
    chapters.forEach(chapter => {
      const sections = subject.sections.filter(section => section.chapters.includes(chapter.id));
      (chapter.questions || []).forEach(question => {
        if (question.skills?.length || !sections.length) return;
        question.suggestedSkills = sections.map(section => section.id);
        // Une correspondance unique permet un suivi au niveau du domaine.
        // Les chapitres partagés exigent une attribution explicite.
        if (sections.length === 1 && !sections[0].gap) question.skills = [sections[0].id];
      });
    });
  });
})();
