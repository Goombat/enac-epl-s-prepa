/* Référentiel de travail EPL/S : périmètre indiqué par la notice ENAC 2026
   et programmes nationaux PCSI/MPSI. Les liens aux chapitres sont un
   rapprochement éditorial, pas une validation officielle de leur contenu. */
window.ENAC_SYLLABUS = {
  sources: [
    {label:'Calendrier officiel ENAC EPL/S 2027', url:'https://concours.enac.fr/calendrier/concours/13648'},
    {label:'Notice officielle ENAC EPL/S 2026', url:'https://concours.enac.fr/concours/c13608/N_fr_NOTICE_EPLS_2026.pdf'},
    {label:'Programme officiel de mathématiques PCSI (2021)', url:'https://cache.media.education.gouv.fr/file/SPE1-MEN-MESRI-4-2-2021/65/0/spe780_annexe_1373650.pdf'},
    {label:'Programme officiel de physique-chimie MPSI', url:'https://www.education.gouv.fr/bo/21/Special1/ESRS2035779A.htm'}
  ],
  subjects: [
    {key:'mathematiques', label:'Mathématiques', source:1, sections:[
      {id:'math-logic', title:'Raisonnement et vocabulaire ensembliste', chapters:['logique_ensembles'], items:['Quantificateurs, implications, équivalences et raisonnements usuels','Ensembles, applications, images, antécédents et relations']},
      {id:'math-complex', title:'Nombres complexes et trigonométrie', chapters:['complexes','calcul_trigo'], items:['Formes algébrique, trigonométrique et exponentielle ; module et argument','Racines, équations, géométrie complexe et trigonométrie']},
      {id:'math-algebra', title:'Calculs algébriques et inégalités', chapters:['calcul_trigo'], items:['Manipulations algébriques, sommes et produits','Ordre, valeur absolue, inégalités et encadrements']},
      {id:'math-analysis-tools', title:'Techniques fondamentales d’analyse', chapters:['fonctions','equadiff'], items:['Fonctions réelles ou complexes : transformations, parité, périodicité et inverse','Primitives et équations différentielles linéaires usuelles','Inégalités et techniques de calcul en analyse']},
      {id:'math-real-sequences', title:'Nombres réels et suites numériques', chapters:['suites'], items:['Propriétés des réels, bornes et intervalles','Suites : récurrence, monotonie, convergence et suites usuelles']},
      {id:'math-limits', title:'Limites, continuité et dérivabilité', chapters:['fonctions'], items:['Limites, continuité, théorèmes de comparaison et valeurs intermédiaires','Dérivées, accroissements finis, variations et extremums']},
      {id:'math-asymptotic', title:'Analyse asymptotique', chapters:['dl'], items:['Équivalents, négligeabilité et développements limités','Calculs de limites et comportements asymptotiques']},
      {id:'math-linear-systems', title:'Systèmes linéaires et calcul matriciel', chapters:['matrices','algebre_lineaire'], items:['Résolution et structure des systèmes linéaires','Opérations matricielles, inverse et puissances']},
      {id:'math-counting', title:'Entiers et dénombrement', chapters:['probabilites','logique_ensembles'], items:['Divisibilité dans Z, PGCD, PPCM et algorithme d’Euclide','Dénombrement, arrangements, combinaisons et coefficients binomiaux']},
      {id:'math-polynomials', title:'Polynômes', chapters:['polynomes'], items:['Degré, divisibilité, racines et factorisation des polynômes']},
      {id:'math-vector-spaces', title:'Espaces vectoriels et applications linéaires', chapters:['algebre_lineaire'], items:['Sous-espaces, familles, bases et dimension','Applications linéaires, noyau, image, rang et représentation']},
      {id:'math-matrices-determinants', title:'Matrices et déterminants', chapters:['matrices'], items:['Matrices, rang, inversibilité et changement de base','Déterminants et propriétés']},
      {id:'math-integration', title:'Intégration', chapters:['integration'], items:['Intégrale, primitives, intégration par parties et changement de variable']},
      {id:'math-series', title:'Séries numériques', chapters:['series'], items:['Convergence, séries usuelles et critères au programme']},
      {id:'math-euclidean', title:'Produit scalaire et espaces euclidiens', chapters:['geometrie_euclidienne'], items:['Produit scalaire, norme, orthogonalité et projections']},
      {id:'math-probability', title:'Probabilités', chapters:['probabilites'], items:['Probabilités sur un univers fini et conditionnement','Variables aléatoires finies, loi, espérance et variance']}
    ]},
    {key:'physique', label:'Physique MPSI', source:2, sections:[
      {id:'phys-measures', title:'Formation expérimentale : mesures et incertitudes', chapters:[], items:['Incertitudes de type A et B, incertitudes composées et écriture d’un résultat','Écart normalisé, comparaison à un modèle et validation graphique','Régression linéaire et analyse critique des mesures'], gap:true, reviewCards:[
        {id:'uncertainty-types',front:'Quelle différence entre une incertitude de type A et une incertitude de type B ?',back:'Le type A est évalué par analyse statistique de mesures répétées. Le type B repose sur d’autres informations : résolution d’un appareil, certificat d’étalonnage ou données de référence.'},
        {id:'uncertainty-combine',front:'Comment combiner des incertitudes-types indépendantes, et comment écrire le résultat ?',back:'Pour des contributions indépendantes, on les combine quadratiquement : u_c = √(u₁² + u₂² + …). On donne la mesure avec son incertitude, dans la même unité, en arrondissant de façon cohérente.'}
      ]},
      {id:'phys-imaging', title:'Formation des images', chapters:['optique'], items:['Optique géométrique, réfraction, lentilles minces et instruments optiques']},
      {id:'phys-arqs', title:'Signaux électriques en ARQS', chapters:['electrocinetique'], items:['Dipôles, lois de Kirchhoff, régimes continu et conventions']},
      {id:'phys-first-order', title:'Circuits linéaires du premier ordre', chapters:['electrocinetique'], items:['Établissement des régimes transitoires et constante de temps'], gap:true, reviewCards:[
        {id:'first-order-tau',front:'Quelles sont les constantes de temps d’un circuit RC et d’un circuit RL série ?',back:'RC : τ = RC. RL série : τ = L/R, où R est la résistance équivalente vue par la bobine.'},
        {id:'first-order-response',front:'Quelle forme prend la réponse libre d’un système linéaire du premier ordre après une commutation ?',back:'La grandeur évolue exponentiellement vers sa valeur finale : x(t) = x∞ + [x(0) − x∞]e^(−t/τ). Après une constante de temps, l’écart à la valeur finale vaut environ 37 % de l’écart initial.'}
      ]},
      {id:'phys-oscillators', title:'Oscillateurs libres et forcés', chapters:['electrocinetique'], items:['Circuits du second ordre, régime libre, réponse forcée et résonance'], gap:true, reviewCards:[
        {id:'oscillator-frequency',front:'Quelle est la pulsation propre d’un circuit LC idéal ?',back:'ω₀ = 1/√(LC), donc sa fréquence propre vaut f₀ = 1/(2π√(LC)).'},
        {id:'oscillator-damping',front:'Que change l’amortissement dans un oscillateur électrique ?',back:'La dissipation d’énergie réduit l’amplitude des oscillations. Selon l’amortissement, le régime est pseudo-périodique, critique ou apériodique ; une excitation périodique peut produire une résonance.'}
      ]},
      {id:'phys-filtering', title:'Filtrage linéaire', chapters:['electrocinetique'], items:['Fonction de transfert, diagrammes fréquentiels et filtres usuels'], gap:true, reviewCards:[
        {id:'filter-transfer',front:'Que représente la fonction de transfert complexe H(jω) d’un filtre en régime sinusoïdal ?',back:'Le rapport complexe entre la sortie et l’entrée : H(jω) = Us/Ue. Son module donne le gain en amplitude et son argument le déphasage.'},
        {id:'filter-cutoff',front:'Que signifie la fréquence de coupure d’un filtre du premier ordre ?',back:'Pour un passe-bas ou passe-haut du premier ordre, elle marque la limite de bande usuelle : le gain vaut 1/√2 de sa valeur de bande passante, soit −3 dB.'}
      ]},
      {id:'phys-propagation', title:'Propagation d’un signal', chapters:['ondes'], items:['Signaux progressifs, retard, célérité et phénomènes de propagation']},
      {id:'phys-kinematics', title:'Mouvement d’un point', chapters:['cinematique'], items:['Repérage, vitesse, accélération et bases adaptées']},
      {id:'phys-newton', title:'Lois de Newton et approche énergétique', chapters:['dynamique','quantite_mouvement'], items:['Principe fondamental, quantité de mouvement et bilans','Travail, puissance, énergie cinétique et énergie mécanique']},
      {id:'phys-charged', title:'Particules chargées dans des champs', chapters:['electromagnetisme'], items:['Mouvements dans des champs électrique et magnétostatique uniformes'], gap:true, reviewCards:[
        {id:'lorentz-force',front:'Quelle force s’exerce sur une particule de charge q et de vitesse v dans les champs E et B ?',back:'La force de Lorentz : F = q(E + v × B). Le signe de q détermine le sens de la force.'},
        {id:'magnetic-work',front:'Un champ magnétique uniforme réalise-t-il un travail sur une particule chargée ?',back:'Non : la force magnétique q(v × B) est perpendiculaire à la vitesse. Elle dévie la trajectoire sans changer la valeur de la vitesse ni l’énergie cinétique.'}
      ]},
      {id:'phys-angular', title:'Moment cinétique et force centrale', chapters:['forces_centrales'], items:['Moment cinétique et conservation','Mouvements dans un champ central conservatif et gravitation']},
      {id:'phys-solid', title:'Mouvement d’un solide', chapters:['solides'], items:['Translation et rotation autour d’un axe fixe, moments et énergie cinétique']},
      {id:'phys-equilibrium', title:'Système à l’équilibre : descriptions micro et macroscopique', chapters:['thermodynamique'], items:['Équation d’état, pression, température et modèle du gaz parfait']},
      {id:'phys-energy', title:'Énergie échangée et premier principe', chapters:['thermo_bilans','thermodynamique'], items:['Travail, transferts thermiques, énergie interne et premier principe']},
      {id:'phys-entropy', title:'Second principe et machines thermiques', chapters:['thermo_bilans'], items:['Entropie, irréversibilité et bilans','Machines thermiques et rendements'], gap:true, reviewCards:[
        {id:'entropy-principle',front:'Que dit le second principe pour l’entropie d’un système isolé ?',back:'Son entropie ne peut pas diminuer : elle reste constante lors d’une transformation réversible et augmente lors d’une transformation irréversible.'},
        {id:'carnot-limit',front:'Quelle est la limite de rendement d’un moteur fonctionnant entre une source chaude à Tₕ et une source froide à T𝒸 ?',back:'Le rendement est au plus celui de Carnot : η ≤ 1 − T𝒸/Tₕ, avec les températures exprimées en kelvins.'}
      ]},
      {id:'phys-induction', title:'Induction et forces de Laplace', chapters:['induction','electromagnetisme'], items:['Champ magnétique, flux et forces de Laplace','Lois de Faraday et de Lenz ; circuits fixes ou mobiles']},
      {id:'phys-quantum', title:'Introduction à la physique quantique', chapters:[], items:['Dualité onde-corpuscule et quantification au niveau exigible'], gap:true, reviewCards:[
        {id:'quantum-photon',front:'Quelle énergie transporte un photon de fréquence ν ?',back:'E = hν, où h est la constante de Planck. L’énergie est quantifiée : elle dépend de la fréquence.'},
        {id:'debroglie',front:'Quelle longueur d’onde associer à une particule de quantité de mouvement p ?',back:'La longueur d’onde de de Broglie vaut λ = h/p.'}
      ]},
      {id:'phys-matter', title:'Constitution et transformations de la matière', chapters:[], items:['Description d’un système chimique et évolution vers l’état final','Cinétique chimique et suivi temporel','Structure des entités et propriétés physiques macroscopiques','Solides, transformations aqueuses, acide-base, précipitation et oxydo-réduction'], gap:true, reviewCards:[
        {id:'matter-advancement',front:'À quoi sert le tableau d’avancement d’une réaction chimique ?',back:'Il relie les quantités de matière à l’avancement ξ et aux coefficients stœchiométriques, afin de déterminer le réactif limitant et la composition finale.'},
        {id:'matter-kinetics',front:'Comment définir le temps de demi-réaction t₁/₂ ?',back:'C’est la durée nécessaire pour atteindre la moitié de l’avancement final : ξ(t₁/₂) = ξ_f/2. Il caractérise la vitesse d’évolution dans les conditions considérées.'}
      ]},
      {id:'phys-risk', title:'Sécurité au laboratoire et impact environnemental', chapters:[], items:['Prévention des risques chimiques, électriques, optiques, thermiques et de pression','Choix de pratiques limitant les impacts environnementaux'], gap:true, reviewCards:[
        {id:'risk-labels',front:'Quelles informations consulter avant de manipuler un produit chimique ?',back:'Lire l’étiquette et la fiche de données de sécurité : dangers et pictogrammes, conseils de prudence, équipements de protection et conduite à tenir en cas d’incident.'},
        {id:'risk-waste',front:'Comment choisir une conduite de laboratoire qui limite les risques et l’impact environnemental ?',back:'Réduire les quantités utilisées, porter les protections adaptées et trier les déchets dans les filières prévues. Ne jamais évacuer un produit sans vérifier la procédure du laboratoire.'}
      ]}
    ]},
    {key:'anglais', label:'Anglais', source:0, sections:[
      {id:'eng-structures', title:'Structures de la langue', chapters:['grammar_tenses','grammar_modals','grammar_articles','grammar_relatives','grammar_conditionals','grammar_passive','grammar_advanced','grammar_prepositions','error_detection'], items:['Grammaire, temps, syntaxe et structures idiomatiques en contexte']},
      {id:'eng-vocabulary', title:'Vocabulaire en contexte', chapters:['vocab_general','vocab_aviation','vocab_collocations','vocab_press_society'], items:['Vocabulaire de la vie pratique et de sujets d’actualité générale']},
      {id:'eng-reading', title:'Compréhension écrite', chapters:['reading_comprehension'], items:['Comprendre le sens, les détails et les références d’un texte']}
    ]}
  ]
};
