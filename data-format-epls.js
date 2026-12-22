// Dans les sujets EPL/S, E désigne l’absence de proposition correcte parmi A à D.
// Les anciennes propositions E de la banque étaient des distracteurs.
(function () {
  for (const subject of Object.values(window.SCIENCE_DATA)) {
    for (const chapter of subject.chapters) {
      if (chapter.id === 'reduction' || chapter.id === 'fluides') {
        chapter.theory = '<p><strong>Approfondissement</strong> — Ce chapitre reste disponible en révision. Il est exclu des examens blancs ciblés.</p>' + chapter.theory;
      }
      for (const question of chapter.questions) {
        // Ces sujets restent accessibles en révision comme approfondissements.
        // Le programme PCSI exclut l’étude systématique de l’arithmétique et
        // ne demande pas la réduction générale. Le roulement composé est hors MPSI.
        if (chapter.id === 'reduction' || chapter.id === 'fluides' ||
            question.id.startsWith('approfondissement_euclide_') ||
            question.id.startsWith('concours_solides_') ||
            ['phys_em_2','phys_em_3','phys_em_5','phys_em_6','phys_em_8','phys_em_9','phys_em_11','phys_em_12','phys_em_13','phys_em_15','phys_em_19'].includes(question.id) ||
            ['phys_sol_4','phys_sol_5','phys_sol_6','phys_sol_16'].includes(question.id)) {
          question.enrichment = true;
        }
        if (/^E\) Aucune de ces réponses[.!]?$/.test(question.options[4])) continue;
        if (question.correct.includes(4)) {
          throw Error('Proposition E à réexaminer : ' + question.id);
        }
        question.options[4] = 'E) Aucune de ces réponses';
      }
    }
  }
})();
