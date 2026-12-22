// Compléments d'anglais ENAC EPL/S : structures avancées et questions de niveau 3
(function () {
  const eng = window.ENGLISH_DATA?.english?.chapters;
  if (!eng) return;

  const byId = new Map(eng.map(c => [c.id, c]));

  const addCourse = (id, html) => {
    const ch = byId.get(id);
    if (!ch) throw Error('Chapitre anglais absent : ' + id);
    ch.theory = (ch.theory || '') + '<section class="course-complement">' + html + '</section>';
  };

  addCourse('grammar_advanced', `
    <h3>Structures causatives, subjonctif et phrases clivées</h3>
    <p><strong>Causatif</strong> : <em>have/get something done</em> (faire faire quelque chose : <em>We had the engine inspected</em>), <em>have someone do</em> (sans <em>to</em>) vs <em>get someone to do</em> (avec <em>to</em>). <strong>Subjonctif mandatif</strong> : après <em>insist, recommend, suggest, demand</em> ou <em>it is essential that</em>, on emploie la base verbale sans <em>-s</em> (<em>The captain insisted that the checklist be completed</em>). <strong>Phrases clivées</strong> : <em>It was the crosswind that delayed the landing</em> ; <em>What matters most is safety</em>.</p>
  `);

  addCourse('grammar_modals', `
    <h3>Had better, Would rather et Should have</h3>
    <p><strong>Had better + BV</strong> exprime un conseil pressant ou un avertissement (<em>You'd better check the fuel</em> ; négation : <em>had better not</em>). <strong>Would rather + sujet + prétérit modal</strong> exprime une préférence portant sur autrui (<em>I'd rather you didn't smoke here</em>). Ne pas confondre <em>must have + PP</em> (déduction passée) avec <em>should have + PP</em> (regret / reproche sur le passé).</p>
  `);

  function addQuestions(chapId, prefix, rows) {
    const ch = byId.get(chapId);
    if (!ch) throw Error('Chapitre anglais absent : ' + chapId);
    rows.forEach(([question, options, correct, explanation, difficulty, skills], idx) => {
      ch.questions.push({
        id: prefix + '_' + (idx + 1),
        question,
        options: options.map((o, i) => String.fromCharCode(65 + i) + ') ' + o),
        correct: [correct],
        explanation,
        difficulty: difficulty || 3,
        skills
      });
    });
  }

  addQuestions('grammar_articles', 'prog_eng_art', [
    ['"___ Mount Everest is the highest peak in ___ Himalayas, whereas ___ Lake Geneva lies between France and Switzerland."', ['Ø / the / Ø', 'The / the / the', 'Ø / Ø / Ø', 'The / Ø / the', 'Ø / the / the'], 0, 'Pas d’article devant un sommet isolé (Mount Everest) ni un lac isolé (Lake Geneva), mais "the" devant une chaîne de montagnes (the Himalayas).', 3, ['eng-structures']],
    ['"Scarcely ___ of the passengers realized how close the aircraft had come to ___ emergency landing."', ['any / an', 'some / a', 'few / the', 'none / an', 'little / Ø'], 0, 'Après un adverbe restrictif (scarcely), on emploie "any"; devant "emergency" (son voyelle), on emploie "an".', 3, ['eng-structures']]
  ]);

  addQuestions('grammar_prepositions', 'prog_eng_prep', [
    ['"The newly appointed director is widely credited ___ having turned the airline ___ in less than two years."', ['with / around', 'for / over', 'of / up', 'to / down', 'by / off'], 0, 'Collocation : "to be credited with + -ing" (se voir attribuer le mérite de) et phrasal verb "turn something around" (redresser une situation).', 3, ['eng-structures']],
    ['"___ no account must unauthorized personnel enter the restricted apron area."', ['On', 'In', 'By', 'Under', 'At'], 0, 'Expression figée : "On no account" (en aucun cas), qui déclenche l’inversion auxiliaire-sujet.', 3, ['eng-structures']]
  ]);

  addQuestions('grammar_advanced', 'prog_eng_adv', [
    ['"The safety board insisted that the maintenance log ___ reviewed before the next flight."', ['be', 'is', 'was', 'would be', 'to be'], 0, 'Subjonctif mandatif après "insist that": base verbale invariable ("be").', 3, ['eng-structures']],
    ['"Not until the black boxes were recovered ___ what had caused the sudden loss of cabin pressure."', ['did investigators understand', 'investigators understood', 'understood investigators', 'have investigators understood', 'would investigators understand'], 0, 'Inversion obligatoire dans la proposition principale après "Not until..." en tête de phrase : auxiliaire "did" + sujet + base verbale.', 3, ['eng-structures']],
    ['"We need to get the altimeter ___ before we file the IFR flight plan."', ['calibrated', 'calibrate', 'calibrating', 'to calibrate', 'be calibrated'], 0, 'Structure causative passive : "get + object + past participle" (faire calibrer l’altimètre).', 3, ['eng-structures']]
  ]);

  addQuestions('vocab_general', 'prog_eng_voc', [
    ['"Despite the CEO’s optimistic forecast, the quarterly figures ___ a rather bleak picture of the carrier’s finances."', ['paint', 'draw', 'make', 'sketch', 'show up'], 0, 'Collocation idiomatique : "to paint a bleak/rosy picture of something".', 3, ['eng-vocabulary']],
    ['"The two aviation authorities finally reached a compromise after months of ___ negotiations."', ['protracted', 'prohibited', 'protruded', 'provoked', 'proclaimed'], 0, '"Protracted" signifie qui traîne en longueur, prolongé (souvent pour des négociations ou conflits).', 3, ['eng-vocabulary']]
  ]);
})();
