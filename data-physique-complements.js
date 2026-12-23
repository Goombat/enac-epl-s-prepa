// Compléments de cours et exercices originaux de physique-chimie MPSI.
// Les identifiants sont stables pour préserver les sauvegardes.
(function () {
  const chapters = window.SCIENCE_DATA?.physique?.chapters;
  if (!chapters) return;
  const make = (id, name, theory, cards, exercises) => ({
    id, name, icon:'📘', theory,
    flashcards:cards.map(([front, back], i) => ({id:'c'+(i+1), front, back})),
    questions:exercises.map(([question, options, correct, explanation], i) => ({
      id:'supp_'+id+'_'+(i+1), question,
      options:options.map((option, j) => String.fromCharCode(65+j)+') '+option),
      correct:[correct], explanation, difficulty:2, tags:[id]
    }))
  });
  chapters.push(
    make('mesures', 'Mesures et incertitudes',
      `<h2>Mesurer et comparer</h2><p>Une mesure s’écrit avec son unité et une incertitude-type. Le type A provient de la dispersion de mesures répétées. Pour \\(n\\) mesures indépendantes, l’incertitude sur la moyenne est \\(\\frac{s}{\\sqrt{n}}\\). Le type B repose sur les autres informations disponibles.</p><p>Pour des grandeurs indépendantes, la propagation au premier ordre donne \\(u(f)^2 = \\sum_i\\left(\\frac{\\partial f}{\\partial x_i}\\right)^2 u(x_i)^2\\). Comparer une valeur à une référence en tenant compte des incertitudes des deux valeurs si nécessaire.</p><h3>Exemple</h3><p>Pour \\(25\\) mesures de dispersion \\(0{,}10\\,\\mathrm{V}\\), \\(u\\) de la moyenne vaut \\(0{,}020\\,\\mathrm{V}\\). Une incertitude systématique ne disparaît pas en répétant la mesure.</p>`,
      [['Comment calculer l’incertitude de la moyenne de n mesures indépendantes ?', 'u = s/√n, où s est l’écart type expérimental.'], ['Que distingue une incertitude de type B ?', 'Elle est évaluée à partir d’informations autres que l’analyse statistique de répétitions, par exemple la résolution.']],
      [['Une série de 16 mesures indépendantes a un écart type de 0,08 V. Quelle est l’incertitude de type A sur la moyenne ?', ['0,005 V','0,020 V','0,080 V','0,32 V','1,28 V'], 1, 'On divise 0,08 V par √16 = 4.'],
       ['Deux mesures indépendantes de même incertitude u sont additionnées. Quelle est l’incertitude composée ?', ['2u','u/2','√2 u','u²','0'], 2, 'Les variances indépendantes s’additionnent : u² + u².']]),
    make('circuits_avances', 'Circuits, oscillations et filtrage',
      `<h2>Réponses des circuits linéaires</h2><p>Un circuit RC série vérifie \\(RC\\frac{du_C}{dt} + u_C = E\\). Après une commutation, \\(u_C\\) est continue et évolue exponentiellement vers sa valeur finale, avec \\(\\tau = RC\\). Pour un RL série, \\(\\tau = \\frac{L}{R}\\).</p><p>Un RLC série libre vérifie \\(q'' + \\frac{R}{L}q' + \\frac{q}{LC} = 0\\). La pulsation propre non amortie vaut \\(\\frac{1}{\\sqrt{LC}}\\). L’amortissement dépend de \\(R\\) et les oscillations forcées dépendent de la fréquence.</p><h3>Filtres</h3><p>En régime sinusoïdal, \\(H(j\\omega) = \\frac{\\text{sortie}}{\\text{entrée}}\\). Un passe-bas RC dont la sortie est prise aux bornes du condensateur a \\(H = \\frac{1}{1+j\\omega RC}\\). La coupure à \\(-3\\,\\mathrm{dB}\\) vaut \\(\\frac{1}{2\\pi RC}\\). Vérifier où est prise la sortie avant de choisir le modèle.</p>`,
      [['Quelle est la constante de temps d’un circuit RC série ?', 'τ = RC.'], ['Quelle est la coupure du passe-bas RC aux bornes du condensateur ?', 'f_c = 1/(2πRC).']],
      [['Pour R = 1 kΩ et C = 1 µF, quelle est τ ?', ['1 s','1 ms','1 µs','1 ns','1 kHz'], 1, 'RC = 10³ × 10⁻⁶ s = 10⁻³ s.'],
       ['À la fréquence de coupure du passe-bas RC de gain statique 1, quel est |H| ?', ['0','1','1/2','1/√2','√2'], 3, 'À ωRC = 1, |1/(1+j)| = 1/√2.']]),
    make('charges_champs', 'Particules chargées dans les champs',
      `<h2>Force de Lorentz</h2><p>Une particule de charge \\(q\\) subit \\(\\vec F = q(\\vec E + \\vec v \\times \\vec B)\\). Dans un champ électrique uniforme seul, son accélération est constante si les autres forces sont négligeables. Dans un champ magnétique uniforme seul, la force ne travaille pas.</p><p>Si \\(\\vec v\\) est perpendiculaire à \\(\\vec B\\), le mouvement est circulaire de rayon \\(r = \\frac{mv}{|q|B}\\) dans le régime non relativiste. Une composante parallèle donne une hélice. Le signe de \\(q\\) fixe le sens de rotation.</p>`,
      [['Le champ magnétique seul modifie-t-il l’énergie cinétique ?', 'Non, la force magnétique est perpendiculaire à la vitesse.'], ['Quel est le rayon de la trajectoire dans un champ magnétique uniforme perpendiculaire à v ?', 'r = mv/(|q|B), en régime non relativiste.']],
      [['Une particule entre perpendiculairement dans un champ magnétique uniforme deux fois plus intense. À vitesse identique, son rayon est', ['doublé','divisé par deux','inchangé','multiplié par quatre','nul'], 1, 'Le rayon est inversement proportionnel à B.'],
       ['Dans un champ électrique uniforme seul, l’accélération d’une particule non relativiste vaut', ['qE/m','qB/m','mE/q','qE/v','zéro'], 0, 'La deuxième loi de Newton donne ma = qE.']]),
    make('entropie', 'Second principe et machines thermiques',
      `<h2>Entropie et échanges</h2><p>Pour un système fermé, la variation d’entropie est la somme de l’entropie échangée et de l’entropie créée. La création est positive ou nulle. Un système isolé ne reçoit ni chaleur ni matière et son entropie ne diminue pas.</p><p>Un moteur cyclique reçoit de la chaleur d’une source chaude et en rejette vers une source froide. Son rendement est le travail utile divisé par la chaleur reçue. Entre deux sources à températures absolues \\(T_h\\) et \\(T_c\\), le rendement réversible maximal vaut \\(1 - \\frac{T_c}{T_h}\\).</p>`,
      [['Quelle est la limite de Carnot pour un moteur entre deux sources ?', 'η ≤ 1 − T_f/T_c, avec les températures en kelvins.'], ['Que signifie une création d’entropie positive ?', 'La transformation est irréversible.']],
      [['Un moteur fonctionne entre 600 K et 300 K. Son rendement maximal vaut', ['25 %','50 %','75 %','100 %','200 %'], 1, 'Le rendement de Carnot vaut 1 − 300/600 = 0,5.'],
       ['Pour un système isolé, une transformation irréversible entraîne', ['une baisse d’entropie','une entropie nulle','une hausse d’entropie','un échange de chaleur imposé','un rendement unité'], 2, 'La création d’entropie est positive pour une transformation irréversible.']]),
    make('quantique', 'Introduction à la physique quantique',
      `<h2>Quantification et dualité</h2><p>Un photon de fréquence \\(\\nu\\) porte l’énergie \\(E = h\\nu\\). Dans le vide, \\(\\nu = \\frac{c}{\\lambda}\\). À une particule de quantité de mouvement \\(p\\) on associe la longueur d’onde de de Broglie \\(\\lambda = \\frac{h}{p}\\).</p><p>Ces relations permettent de comparer une longueur d’onde à la taille d’un dispositif. Une transition entre deux niveaux d’énergie peut s’accompagner de l’absorption ou de l’émission d’un photon d’énergie égale à leur différence.</p>`,
      [['Quelle énergie porte un photon ?', 'E = hν = hc/λ dans le vide.'], ['Quelle relation donne la longueur d’onde de de Broglie ?', 'λ = h/p.']],
      [['Si la fréquence d’un photon double, son énergie', ['est divisée par deux','double','reste constante','quadruple','devient nulle'], 1, 'E = hν.'],
       ['Si la quantité de mouvement double, la longueur d’onde de de Broglie', ['double','quadruple','est divisée par deux','reste constante','est multipliée par quatre'], 2, 'λ = h/p.']]),
    make('chimie_transformations', 'Transformations chimiques et cinétique',
      `<h2>Avancement et équilibre</h2><p>Pour \\(a\\mathrm{A} + b\\mathrm{B} \\to c\\mathrm{C}\\), les quantités évoluent selon \\(n_A = n_{A,0} - a\\xi\\) et \\(n_C = n_{C,0} + c\\xi\\). L’avancement maximal est fixé par le réactif limitant. Le quotient réactionnel se compare à la constante d’équilibre à température fixée.</p><h3>Cinétique</h3><p>À volume constant, la vitesse volumique est \\(v = \\frac{1}{V}\\frac{d\\xi}{dt}\\). Le temps de demi-réaction correspond à \\(\\xi = \\frac{\\xi_f}{2}\\). Un catalyseur accélère l’atteinte de l’équilibre sans modifier sa constante.</p>`,
      [['Comment déterminer le réactif limitant ?', 'Comparer les quantités initiales divisées par leurs coefficients stœchiométriques. La plus petite fixe ξ_max.'], ['Que change un catalyseur ?', 'Il accélère la réaction sans modifier la constante d’équilibre à température donnée.']],
      [['Pour 2A + B → C, on dispose de 4 mol de A et 3 mol de B. Quel est ξ_max ?', ['1 mol','2 mol','3 mol','4 mol','7 mol'], 1, 'min(4/2, 3/1) = 2 mol.'],
       ['À volume constant, la vitesse volumique de réaction est', ['V dξ/dt','(1/V)dξ/dt','ξV','dV/dξ','ξ/t²'], 1, 'La vitesse d’avancement est rapportée au volume.']]),
    make('chimie_aqueuse', 'Transformations aqueuses et structure',
      `<h2>Acides, bases et oxydoréduction</h2><p>Un acide de Brønsted cède un proton à une base. Pour une solution aqueuse diluée, \\(\\mathrm{pH} \\simeq -\\log_{10}\\!\\left(\\frac{[\\mathrm{H_3O^+}]}{c^\\circ}\\right)\\), avec \\(c^\\circ = 1\\,\\mathrm{mol\\cdot L^{-1}}\\). Un couple oxydant/réducteur échange des électrons. Équilibrer les demi-équations en conservant éléments et charges.</p><h3>Solides et structure</h3><p>Un précipité peut apparaître lorsque le produit ionique dépasse le produit de solubilité. La structure électronique et les liaisons influencent les propriétés des solides. Utiliser les données de l’énoncé pour identifier le modèle pertinent.</p>`,
      [['Comment calculer le pH d’une solution diluée ?', 'pH ≈ −log₁₀([H₃O⁺]/c°), avec c° = 1 mol/L.'], ['Quand un précipité peut-il apparaître ?', 'Lorsque le produit ionique dépasse le produit de solubilité.']],
      [['Une solution diluée a [H₃O⁺] = 10⁻³ mol/L. Son pH vaut environ', ['−3','3','7','11','14'], 1, '−log₁₀(10⁻³) = 3.'],
       ['Si le produit ionique dépasse le produit de solubilité, la solution est', ['nécessairement acide','sous-saturée','sursaturée','toujours neutre','sans ions'], 2, 'La sursaturation rend la précipitation thermodynamiquement possible.']]),
    make('securite_mesures', 'Sécurité et démarche expérimentale',
      `<h2>Préparer une manipulation</h2><p>Identifier les dangers à partir des étiquettes et fiches de données de sécurité. Choisir les protections et les moyens adaptés, vérifier le montage et respecter les consignes du laboratoire. Trier les déchets dans les filières prévues.</p><p>Pour exploiter des mesures, tracer les grandeurs avec unités, estimer les incertitudes et comparer les écarts au modèle. Une régression ne suffit pas à démontrer une loi si les hypothèses du modèle ne sont pas vérifiées.</p>`,
      [['Que consulter avant de manipuler un produit ?', 'Son étiquette, sa fiche de données de sécurité et les consignes du laboratoire.'], ['Comment juger un ajustement expérimental ?', 'Examiner les résidus, les incertitudes et les hypothèses du modèle.']],
      [['Avant de choisir les protections pour un produit, il faut consulter', ['sa couleur seule','sa fiche de données de sécurité','sa masse seule','le résultat attendu','uniquement son prix'], 1, 'La fiche indique les dangers et mesures de prévention.'],
       ['Des résidus structurés autour d’un ajustement suggèrent', ['que le modèle peut être inadapté','que le modèle est prouvé','que les unités sont inutiles','que toutes les mesures sont exactes','que l’incertitude est nulle'], 0, 'Une structure dans les résidus peut révéler un défaut du modèle.']])
  );
  // Les sections restent marquées partielles tant que toutes leurs capacités
  // n'ont pas été relues et évaluées individuellement.
  const links = {
    'phys-measures':['mesures','securite_mesures'],
    'phys-first-order':['circuits_avances'],
    'phys-oscillators':['circuits_avances'],
    'phys-filtering':['circuits_avances'],
    'phys-charged':['charges_champs'],
    'phys-entropy':['entropie'],
    'phys-quantum':['quantique'],
    'phys-matter':['chimie_transformations','chimie_aqueuse'],
    'phys-risk':['securite_mesures']
  };
  const physics = window.ENAC_SYLLABUS?.subjects.find(subject => subject.key === 'physique');
  (physics?.sections || []).forEach(section => {
    if (links[section.id]) section.chapters.push(...links[section.id]);
  });
  const extra = {
    mesures:[
      ['Une longueur est mesurée par L = vt. Si v et t sont indépendants et leurs incertitudes relatives valent 3 % et 4 %, celle de L vaut environ', ['1 %','5 %','7 %','12 %','25 %'],1,'Pour un produit, les incertitudes relatives indépendantes se composent quadratiquement.'],
      ['Une résolution de 0,1 V est modélisée par une loi uniforme sur un intervalle de largeur 0,1 V. Son incertitude-type vaut', ['0,1 V','0,05 V','0,1/√12 V','0,1/12 V','1 V'],2,'L’écart type d’une loi uniforme de largeur a vaut a/√12.']
    ],
    circuits_avances:[
      ['Un condensateur initialement déchargé se charge dans un RC série sous une tension constante E. À t = RC, u_C vaut', ['0,37 E','0,63 E','E','2 E','0'],1,'u_C = E(1 − exp(−t/RC)).'],
      ['Pour un RLC série libre, augmenter R à L et C fixés augmente', ['l’amortissement','la pulsation propre non amortie','la capacité','l’énergie initiale nécessairement','la tension de source'],0,'Le coefficient d’amortissement de l’équation en q est R/L.'],
      ['Un passe-bas RC a f_c = 100 Hz. À fréquence très supérieure à f_c, son gain en amplitude tend vers', ['1','2','0','∞','−1'],2,'Le module vaut 1/√(1+(f/f_c)²).']
    ],
    charges_champs:[
      ['Dans un champ magnétique uniforme seul, une particule a une vitesse parallèle au champ. La force magnétique vaut', ['qvB','zéro','mv²/r','qB/v','toujours qE'],1,'Le produit vectoriel de vecteurs parallèles est nul.']
    ],
    entropie:[
      ['Un moteur réversible reçoit 800 J d’une source à 400 K et rejette vers une source à 300 K. Son travail vaut', ['100 J','200 J','400 J','600 J','800 J'],1,'Le rendement vaut 1 − 300/400 = 0,25.'],
      ['Pour un échange thermique réversible à température constante T, l’entropie échangée vaut', ['Q/T','QT','T/Q','Q²/T','zéro'],0,'La définition de l’entropie échangée donne Q/T pour cet échange réversible.']
    ],
    quantique:[
      ['Un photon de longueur d’onde λ a pour énergie dans le vide', ['hλ/c','hc/λ','cλ/h','λ/hc','h/λ'],1,'Combiner E = hν et ν = c/λ.'],
      ['Une transition émet un photon de fréquence ν. La différence positive entre les niveaux vaut', ['h/ν','hν','ν/h','hcν','zéro'],1,'La conservation de l’énergie impose ΔE = hν.']
    ],
    chimie_transformations:[
      ['Pour A → B, si n_A diminue de 0,6 mol en 30 s à volume constant de 2 L, la vitesse volumique moyenne vaut', ['0,01 mol·L⁻¹·s⁻¹','0,02 mol·L⁻¹·s⁻¹','0,3 mol·L⁻¹·s⁻¹','0,6 mol·L⁻¹·s⁻¹','15 mol·L⁻¹·s⁻¹'],0,'La variation d’avancement est 0,6 mol, divisée par 2 L et 30 s.'],
      ['Une réaction du premier ordre a un temps de demi-réaction de 10 s. Après 20 s, la fraction de réactif restant vaut', ['1/2','1/4','1/3','3/4','zéro'],1,'Deux demi-vies donnent (1/2)².'],
      ['À température fixée, si le quotient réactionnel Q est inférieur à K, le système évolue spontanément dans le sens', ['inverse','direct','sans réaction possible','imposé par un catalyseur','indépendant de Q'],1,'Le sens direct augmente Q vers K.']
    ],
    chimie_aqueuse:[
      ['Pour un couple acide/base de pKa = 5, à pH = 5 en solution diluée, le rapport [base]/[acide] vaut environ', ['0,01','0,1','1','10','100'],2,'La relation de Henderson–Hasselbalch donne pH = pKa + log du rapport.'],
      ['Pour le couple Fe³⁺/Fe²⁺, la demi-équation de réduction est', ['Fe³⁺ + e⁻ → Fe²⁺','Fe²⁺ → Fe³⁺ + e⁻','Fe³⁺ → Fe²⁺ + e⁻','Fe²⁺ + e⁻ → Fe³⁺','Fe³⁺ + 3e⁻ → Fe²⁺'],0,'La réduction consomme un électron et conserve la charge.'],
      ['Un sel AB peu soluble donne A⁺ et B⁻. Dans l’eau pure, sa solubilité molaire s vérifie, en approximation idéale', ['K_s = s','K_s = s²','K_s = 2s','K_s = 1/s','K_s = s³'],1,'Les deux concentrations valent s, rapportées à la concentration standard.']
    ],
    securite_mesures:[
      ['Avant de comparer une mesure à une référence, il faut notamment vérifier', ['que les unités sont compatibles','que les chiffres sont identiques','que le graphique est coloré','que l’incertitude est nulle','que la référence est plus grande'],0,'Les unités doivent être compatibles et les incertitudes prises en compte.']
    ]
  };
  chapters.forEach(chapter => {
    (extra[chapter.id] || []).forEach(([question, options, correct, explanation], i) => {
      chapter.questions.push({id:'supp_'+chapter.id+'_extra_'+(i+1), question,
        options:options.map((text,j) => String.fromCharCode(65+j)+') '+text),
        correct:[correct], explanation, difficulty:2, tags:[chapter.id]});
    });
  });
  const questionSkills = {
    mesures:['phys-measures','phys-measures'],
    circuits_avances:['phys-first-order','phys-filtering','phys-first-order','phys-oscillators','phys-filtering'],
    charges_champs:['phys-charged','phys-charged'],
    entropie:['phys-entropy','phys-entropy'],
    quantique:['phys-quantum','phys-quantum'],
    chimie_transformations:['phys-matter','phys-matter'],
    chimie_aqueuse:['phys-matter','phys-matter'],
    securite_mesures:['phys-risk','phys-measures']
  };
  chapters.forEach(chapter => {
    if (!questionSkills[chapter.id]) return;
    chapter.questions.forEach((question, index) => {
      question.skills = [questionSkills[chapter.id][index] || questionSkills[chapter.id][0]].filter(Boolean);
    });
  });
})();
