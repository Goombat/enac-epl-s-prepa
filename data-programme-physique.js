// Compléments complets du programme officiel de Physique-Chimie MPSI (2021)
// Balisage des domaines (skills), notions de cours manquantes, QCM ciblés et levée des lacunes.
(function () {
  const physics = window.SCIENCE_DATA?.physique?.chapters;
  if (!physics) return;

  const byId = new Map(physics.map(c => [c.id, c]));

  // 1. Balisage systématique des questions de physique non reliées à un domaine officiel
  const thermoCh = byId.get('thermodynamique');
  if (thermoCh) {
    for (const q of thermoCh.questions || []) {
      if (!q.skills || !q.skills.length) {
        q.skills = /entropie|carnot|second principe|irréversible|rendement/i.test(q.question + ' ' + q.explanation)
          ? ['phys-entropy']
          : ['phys-equilibrium', 'phys-energy'];
      }
    }
  }

  const elecCh = byId.get('electrocinetique');
  if (elecCh) {
    for (const q of elecCh.questions || []) {
      if (!q.skills || !q.skills.length) {
        const txt = q.question + ' ' + q.explanation;
        if (/filtre|bode|coupure|transfert|passe-bas|passe-haut|décibel/i.test(txt)) q.skills = ['phys-filtering'];
        else if (/rlc|résonance|amorti|facteur de qualité|pulsation propre|second ordre/i.test(txt)) q.skills = ['phys-oscillators'];
        else if (/transitoire|constante de temps|décharge|charge|rc\b|rl\b/i.test(txt)) q.skills = ['phys-first-order'];
        else q.skills = ['phys-arqs'];
      }
    }
  }

  const emCh = byId.get('electromagnetisme');
  if (emCh) {
    for (const q of emCh.questions || []) {
      if (!q.skills || !q.skills.length) {
        const txt = q.question + ' ' + q.explanation;
        q.skills = /lorentz|particule|charge|cyclotron|vitesse/i.test(txt)
          ? ['phys-charged']
          : ['phys-induction'];
      }
    }
  }

  const tbCh = byId.get('thermo_bilans');
  if (tbCh) {
    for (const q of tbCh.questions || []) {
      if (!q.skills || !q.skills.length) {
        const txt = q.question + ' ' + q.explanation;
        q.skills = /entropie|carnot|clausius|irréversible|machine|rendement|réfrigérateur|pompe à chaleur/i.test(txt)
          ? ['phys-entropy']
          : ['phys-energy'];
      }
    }
  }

  // 2. Ajout des notions de cours manquantes du programme MPSI 2021
  const addCourse = (id, html) => {
    const ch = byId.get(id);
    if (!ch) throw Error('Chapitre physique absent : ' + id);
    ch.theory = (ch.theory || '') + '<section class="course-complement">' + html + '</section>';
  };

  addCourse('mesures', `
    <h3>Types d'incertitudes et écriture d'un résultat</h3>
    <p><strong>Type A</strong> (répétition de \\(n\\) mesures indépendantes) : \\(u(\\bar{x}) = \\frac{s_{n-1}}{\\sqrt{n}}\\) où \\(s_{n-1} = \\sqrt{\\frac{1}{n-1}\\sum (x_i - \\bar{x})^2}\\). <strong>Type B</strong> : pour une graduation de résolution \\(q\\), l'intervalle \\([-q/2, q/2]\\) donne \\(u = \\frac{q}{\\sqrt{12}}\\) ; pour une demi-étendue \\(a\\) (tolérance constructeur \\(\\pm a\\)), \\(u = \\frac{a}{\\sqrt{3}}\\). On conserve 1 ou 2 chiffres significatifs sur l'incertitude et on aligne la dernière décimale de la valeur mesurée.</p>
    <h3>Propagation des incertitudes et régression</h3>
    <p>Pour des grandeurs indépendantes : si \\(y = x_1 \\pm x_2\\), \\(u(y)^2 = u(x_1)^2 + u(x_2)^2\\) ; si \\(y = k\\, x_1^{\\alpha} x_2^{\\beta}\\), \\(\\left(\\frac{u(y)}{y}\\right)^2 = \\alpha^2\\left(\\frac{u(x_1)}{x_1}\\right)^2 + \\beta^2\\left(\\frac{u(x_2)}{x_2}\\right)^2\\). Pour valider l'accord avec une valeur de référence \\(x_{\\text{réf}}\\), on calcule l'<strong>écart normalisé</strong> \\(E_n = \\frac{|x - x_{\\text{réf}}|}{\\sqrt{u(x)^2 + u(x_{\\text{réf}})^2}}\\) : compatibilité usuelle si \\(E_n \\le 2\\).</p>
  `);

  addCourse('electrocinetique', `
    <h3>Diviseurs, théorème de Millman et modèles de Thévenin/Norton</h3>
    <p><strong>Diviseur de tension</strong> (deux résistances en série parcourues par le même courant) : \\(U_1 = U_{\\text{tot}}\\frac{R_1}{R_1+R_2}\\). <strong>Diviseur de courant</strong> (deux conductances \\(G_i = 1/R_i\\) en parallèle) : \\(I_1 = I_{\\text{tot}}\\frac{G_1}{G_1+G_2} = I_{\\text{tot}}\\frac{R_2}{R_1+R_2}\\).</p>
    <p><strong>Théorème de Millman</strong> en un nœud \\(A\\) relié à \\(n\\) branches de potentiels \\(V_k\\) et d'admittances \\(Y_k = 1/Z_k\\) : \\(V_A = \\frac{\\sum_{k=1}^n Y_k V_k}{\\sum_{k=1}^n Y_k}\\). Tout dipôle linéaire actif équivaut à un modèle de <strong>Thévenin</strong> \\((E_{\\text{th}}, R_{\\text{th}})\\) en série ou de <strong>Norton</strong> \\((I_N = E_{\\text{th}}/R_{\\text{th}}, R_{\\text{th}})\\) en parallèle.</p>
  `);

  addCourse('circuits_avances', `
    <h3>Premier ordre RL et bilan énergétique</h3>
    <p>Dans un circuit RL série soumis à un échelon \\(E\\), \\(L\\frac{di}{dt} + R i = E\\), de constante de temps \\(\\tau = \\frac{L}{R}\\). Le courant \\(i(t)\\) traversant une bobine idéale est continu. L'énergie stockée vaut \\(\\frac{1}{2}Li^2\\) (et \\(\\frac{1}{2}Cu_C^2\\) pour un condensateur). Lors de la charge d'un condensateur \\(C\\) initialement déchargé sous tension constante \\(E\\) à travers \\(R\\), le générateur fournit \\(CE^2\\), le condensateur stocke \\(\\frac{1}{2}CE^2\\) et la moitié (\\(\\frac{1}{2}CE^2\\)) est dissipée par effet Joule dans \\(R\\), indépendamment de \\(R\\).</p>
    <h3>Second ordre RLC : régimes libres, résonance et bande passante</h3>
    <p>Pour un RLC série, \\(\\omega_0 = \\frac{1}{\\sqrt{LC}}\\) et le <strong>facteur de qualité</strong> vaut \\(Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{L\\omega_0}{R}\\). Régime <strong>apériodique</strong> si \\(Q < 1/2\\), <strong>critique</strong> si \\(Q = 1/2\\) (retour le plus rapide sans dépassement), <strong>pseudo-périodique</strong> si \\(Q > 1/2\\).</p>
    <p>En régime sinusoïdal forcé : l'amplitude du courant résonne toujours à \\(\\omega = \\omega_0\\), avec une bande passante à \\(-3\\text{ dB}\\) donnée par \\(\\Delta\\omega = \\frac{\\omega_0}{Q}\\). La tension aux bornes de \\(C\\) présente une résonance si et seulement si \\(Q > \\frac{1}{\\sqrt{2}}\\). La puissance moyenne reçue vaut \\(P = U_{\\text{eff}} I_{\\text{eff}} \\cos\\varphi\\) (\\(\\cos\\varphi\\) : facteur de puissance).</p>
    <h3>Diagrammes de Bode et filtres usuels</h3>
    <p>Le gain en décibels vaut \\(G_{\\text{dB}}(\\omega) = 20\\log_{10}|H(j\\omega)|\\). Une pente asymptotique de \\(-20\\text{ dB/décade}\\) correspond à un comportement intégrateur en haute fréquence (passe-bas d'ordre 1 : \\(H = \\frac{1}{1+j\\omega/\\omega_c}\\)) ; \\(+20\\text{ dB/décade}\\) en basse fréquence correspond à un passe-haut \\(H = \\frac{j\\omega/\\omega_c}{1+j\\omega/\\omega_c}\\), et \\(-40\\text{ dB/décade}\\) à un ordre 2. Un passe-bande du 2nd ordre s'écrit \\(H = \\frac{1}{1 + jQ(\\omega/\\omega_0 - \\omega_0/\\omega)}\\).</p>
  `);

  addCourse('charges_champs', `
    <h3>Déflexion électrostatique, mouvement cyclotron et filtre de Wien</h3>
    <p>Une particule accélérée depuis le repos sous une tension \\(U\\) acquiert une énergie cinétique \\(\\frac{1}{2}mv^2 = |q|U\\). Dans un condensateur plan (\\(\\vec{E}\\) uniforme perpendiculaire à \\(\\vec{v}_0\\)), la trajectoire est parabolique.</p>
    <p>Dans un champ \\(\\vec{B}\\) uniforme orthogonal à \\(\\vec{v}_0\\), le mouvement est circulaire uniforme de rayon \\(R = \\frac{mv}{|q|B}\\) et de <strong>pulsation cyclotron</strong> \\(\\omega_c = \\frac{|q|B}{m}\\) (période \\(T = \\frac{2\\pi m}{|q|B}\\) indépendante de la vitesse). Si \\(\\vec{v}_0\\) possède une composante parallèle à \\(\\vec{B}\\), la trajectoire est une hélice circulaire d'axe parallèle à \\(\\vec{B}\\). Dans un <strong>filtre de Wien</strong> (\\(\\vec{E} \\perp \\vec{B}\\)), seules les particules de vitesse \\(v = E/B\\) ne sont pas déviées.</p>
  `);

  addCourse('thermodynamique', `
    <h3>Changements d'état du corps pur</h3>
    <p>Dans le diagramme \\((P,T)\\), les courbes d'équilibre séparent solide, liquide et gaz ; elles se rejoignent au <strong>point triple</strong> (coexistence des 3 phases) et la courbe de vaporisation s'achève au <strong>point critique</strong> (au-delà : fluide supercritique). Dans le diagramme de Clapeyron \\((P,v)\\), l'intérieur de la courbe de saturation est le domaine diphasé liquide-vapeur (palier de liquéfaction isobare et isotherme). La <strong>règle des moments</strong> donne le titre massique en vapeur : \\(x_v = \\frac{v - v_L}{v_V - v_L}\\). La variation d'enthalpie lors d'une vaporisation à \\(T\\) et \\(P\\) constants vaut \\(\\Delta H = m\\,\\ell_{\\text{vap}}(T)\\).</p>
  `);

  addCourse('entropie', `
    <h3>Identités thermodynamiques et entropie des corps modèles</h3>
    <p>Pour un système fermé homogène sans autre travail que celui des forces de pression : \\(dU = T\\,dS - P\\,dV\\) et \\(dH = T\\,dS + V\\,dP\\). Pour \\(n\\) moles de gaz parfait à capacités constantes : \\(\\Delta S = nC_{V,m}\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} = nC_{P,m}\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}\\). Pour une phase condensée incompressible de capacité thermique \\(C\\) : \\(\\Delta S = C\\ln\\frac{T_2}{T_1}\\). Lors d'un changement d'état réversible à \\(T_{\\text{tr}}\\) : \\(\\Delta S = \\frac{\\Delta H_{\\text{tr}}}{T_{\\text{tr}}}\\).</p>
    <h3>Machines thermiques dithermes et inégalité de Clausius</h3>
    <p>Sur un cycle en contact avec des sources à \\(T_k\\), l'<strong>inégalité de Clausius</strong> s'écrit \\(\\sum \\frac{Q_k}{T_k} \\le 0\\) (égalité si réversible). Pour une machine ditherme (\\(T_F < T_C\\)) : <strong>moteur</strong> \\(\\eta = \\frac{-W}{Q_C} \\le 1 - \\frac{T_F}{T_C}\\) ; <strong>réfrigérateur</strong> \\(e_{\\text{frigo}} = \\frac{Q_F}{W} \\le \\frac{T_F}{T_C - T_F}\\) ; <strong>pompe à chaleur</strong> \\(e_{\\text{PAC}} = \\frac{-Q_C}{W} \\le \\frac{T_C}{T_C - T_F}\\).</p>
  `);

  addCourse('quantique', `
    <h3>Effet photoélectrique, puits infini 1D et spectres</h3>
    <p><strong>Effet photoélectrique</strong> : l'extraction d'un électron exige un travail d'extraction \\(W_s = h\\nu_0\\). L'émission n'a lieu que si \\(\\nu \\ge \\nu_0\\), avec \\(E_{c,\\max} = h\\nu - W_s\\). <strong>Puits de potentiel infini 1D</strong> de largeur \\(L\\) : l'onde stationnaire impose \\(\\lambda_n = \\frac{2L}{n}\\) (\\(n \\in \\mathbb{N}^*\\)), soit une quantification de l'énergie \\(E_n = \\frac{n^2 h^2}{8mL^2}\\) (énergie de point zéro \\(E_1 > 0\\)).</p>
    <p><strong>Spectres de l'hydrogène</strong> : \\(E_n = \\frac{-13{,}6\\text{ eV}}{n^2}\\). La série de <strong>Lyman</strong> (UV) correspond aux transitions vers \\(n=1\\), celle de <strong>Balmer</strong> (visible) vers \\(n=2\\). Ordre de grandeur utile : \\(hc \\approx 1240\\text{ eV}\\cdot\\text{nm}\\).</p>
  `);

  addCourse('optique', `
    <h3>Œil réduit, loupe et lunette astronomique afocale</h3>
    <p>L'<strong>œil réduit</strong> est modélisé par une lentille convergente de vergence variable devant une rétine à distance fixe. Sans accommoder, un œil emmétrope voit net à l'infini (PR à l'infini) ; un œil myope est trop convergent (PR à distance finie, corrigé par une lentille divergente) ; un œil hypermétrope pas assez convergent. Une <strong>lunette astronomique afocale</strong> associe deux lentilles convergentes (objectif \\(f'_1\\), oculaire \\(f'_2\\)) distantes de \\(e = f'_1 + f'_2\\) ; son grossissement vaut \\(G = -\\frac{f'_1}{f'_2}\\) en valeur absolue \\(|G| = \\frac{f'_1}{f'_2}\\).</p>
  `);

  addCourse('chimie_transformations', `
    <h3>Cinétique d'ordres 0, 1, 2 et dégénérescence de l'ordre</h3>
    <p>À volume constant pour \\(A \\to \\text{produits}\\) : <strong>ordre 0</strong> (\\(v = k\\)) : \\([A](t) = [A]_0 - kt\\) et \\(t_{1/2} = \\frac{[A]_0}{2k}\\). <strong>Ordre 1</strong> (\\(v = k[A]\\)) : \\([A](t) = [A]_0 e^{-kt}\\) et \\(t_{1/2} = \\frac{\\ln 2}{k}\\) (indépendant de \\([A]_0\\)). <strong>Ordre 2</strong> (\\(v = k[A]^2\\)) : \\(\\frac{1}{[A](t)} - \\frac{1}{[A]_0} = kt\\) et \\(t_{1/2} = \\frac{1}{k[A]_0}\\). Si un réactif \\(B\\) est introduit en large excès (\\([B]_0 \\gg [A]_0\\)), sa concentration reste quasi constante : il y a <strong>dégénérescence de l'ordre</strong>.</p>
    <h3>Mécanismes réactionnels et déplacement d'équilibre</h3>
    <p>Une réaction complexe se décompose en <strong>actes élémentaires</strong> faisant intervenir des intermédiaires réactionnels. Pour un acte élémentaire, la loi de vitesse suit l'ordre donné par la stœchiométrie (loi de van 't Hoff cinétique). Par la <strong>loi de van 't Hoff</strong> thermodynamique, une augmentation de température à pression fixée déplace l'équilibre dans le sens <strong>endothermique</strong> (\\(\\Delta_r H° > 0\\)).</p>
  `);

  addCourse('chimie_aqueuse', `
    <h3>Configuration électronique, classification périodique et VSEPR</h3>
    <p>La configuration électronique à l'état fondamental suit la règle de <strong>Klechkowski</strong> (ordre de remplissage \\(1s, 2s, 2p, 3s, 3p, 4s, 3d\\dots\\)), le <strong>principe d'exclusion de Pauli</strong> (au plus 2 électrons de spins opposés par orbitale) et la <strong>règle de Hund</strong> (spin total maximal dans une sous-couche). Dans le tableau périodique, l'électronégativité et l'énergie d'ionisation augmentent globalement de gauche à droite et de bas en haut (inverse du rayon atomique). En <strong>VSEPR</strong> (\\(AX_nE_m\\)), \\(AX_2\\) est linéaire, \\(AX_3\\) triangulaire plane, \\(AX_4\\) tétraédrique, \\(AX_3E\\) pyramidale à base triangulaire (\\(\\mathrm{NH_3}\\)), \\(AX_2E_2\\) coudée (\\(\\mathrm{H_2O}\\)).</p>
    <h3>Cristallographie : mailles cubiques et masse volumique</h3>
    <p><strong>Cubique simple (CS)</strong> : \\(Z=1\\), \\(a = 2r\\), compacité \\(C = \\pi/6 \\approx 0{,}52\\). <strong>Cubique centrée (CC)</strong> : \\(Z=2\\), tangence selon la grande diagonale \\(a\\sqrt{3} = 4r\\), compacité \\(C = \\frac{\\pi\\sqrt{3}}{8} \\approx 0{,}68\\). <strong>CFC</strong> : \\(Z=4\\), \\(a\\sqrt{2} = 4r\\), \\(C \\approx 0{,}74\\). Masse volumique : \\(\\rho = \\frac{Z \\cdot M}{\\mathcal{N}_A \\cdot a^3}\\).</p>
    <h3>Titrages acido-basiques et diagrammes E-pH</h3>
    <p>Lors du titrage d'un acide faible \\(HA\\) par une base forte, à la <strong>demi-équivalence</strong> (\\(V = V_E/2\\)), \\([HA] = [A^-]\\) donc \\(\\mathrm{pH} = \\mathrm{p}K_a\\) (zone tampon). Sur un diagramme potentiel-pH à \\(298\\text{ K}\\), une frontière \\(\\mathrm{Ox} + m\\,\\mathrm{H}^+ + n\\,e^- = \\mathrm{Red}\\) a pour pente \\(\\frac{dE}{d\\mathrm{pH}} = -0{,}059\\frac{m}{n}\\text{ V/pH}\\). On y lit les domaines d'<strong>immunité</strong> (métal stable), de <strong>corrosion</strong> (ion dissous) et de <strong>passivation</strong> (oxyde/hydroxyde solide). Si un degré d'oxydation intermédiaire a un domaine disjoint de lui-même (ou en dessous d'un autre), il subit une <strong>dismutation</strong>.</p>
  `);

  addCourse('securite_mesures', `
    <h3>Pictogrammes SGH/CLP, risques électriques et optiques</h3>
    <p><strong>Risque chimique</strong> : lire la FDS et les pictogrammes SGH (inflammable, comburant, corrosif, toxique aigu, danger pour la santé CMR, danger aquatique). Adapter les EPI (blouse 100 % coton, lunettes, gants) et travailler sous sorbonne pour les vapeurs toxiques/volatiles. <strong>Risque électrique</strong> : un courant alternatif supérieur à environ 30 mA peut provoquer une fibrillation cardiaque ; la protection associe mise à la terre des masses et disjoncteur différentiel 30 mA. <strong>Risque optique</strong> : les lasers de classes 3B et 4 imposent le port de lunettes filtrantes adaptées à la longueur d'onde.</p>
    <h3>Chimie verte et gestion des déchets</h3>
    <p>Limiter les quantités, privilégier des solvants moins toxiques (eau, éthanol), maximiser l'économie d'atomes et trier les déchets par nature (aqueux acides/basiques, organiques halogénés ou non halogénés, métaux lourds) sans rejet direct à l'évier.</p>
  `);

  // 3. Ajout de QCM ciblés sur tous les domaines précédemment partiels
  function addQuestions(chapId, prefix, rows) {
    const ch = byId.get(chapId);
    if (!ch) throw Error('Chapitre physique absent : ' + chapId);
    rows.forEach(([question, opts, correct, explanation, difficulty, skills], idx) => {
      ch.questions.push({
        id: prefix + '_' + (idx + 1),
        question,
        options: [0, 1, 2, 3].map(i => String.fromCharCode(65 + i) + ') ' + opts[i]).concat('E) Aucune de ces réponses'),
        correct: Array.isArray(correct) ? correct : [correct],
        explanation,
        difficulty: difficulty || 2,
        skills
      });
    });
  }

  addQuestions('mesures', 'prog_mes', [
    ['Pour une règle graduée au millimètre, la demi-étendue de lecture est modélisée par \\(a = 0{,}5\\text{ mm}\\) avec une loi uniforme sur \\([-a, a]\\). Quelle est l’incertitude-type correspondante ?', ['\\(0{,}5/\\sqrt{3}\\text{ mm}\\)', '\\(0{,}5/\\sqrt{12}\\text{ mm}\\)', '\\(0{,}5\\text{ mm}\\)', '\\(1{,}0/\\sqrt{3}\\text{ mm}\\)'], 0, 'L’écart-type d’une loi uniforme sur \\([-a,a]\\) (largeur \\(2a\\)) vaut \\(2a/\\sqrt{12} = a/\\sqrt{3}\\).', 2, ['phys-measures']],
    ['On mesure \\(g = \\frac{4\\pi^2 L}{T^2}\\). L’incertitude relative sur \\(L\\) est \\(1\\%\\) et celle sur \\(T\\) est \\(1\\%\\) (mesures indépendantes). Quelle est l’incertitude relative sur \\(g\\) ?', ['\\(2\\%\\)', '\\(3\\%\\)', '\\(\\sqrt{5}\\%\\)', '\\(\\sqrt{2}\\%\\)'], 2, '\\((u(g)/g)^2 = (u(L)/L)^2 + (2 u(T)/T)^2 = 1^2 + 2^2 = 5\\), soit \\(\\sqrt{5}\\% \\approx 2{,}2\\%\\).', 3, ['phys-measures']],
    ['On mesure \\(x = 9{,}85 \\pm 0{,}10\\text{ m}\\cdot\\text{s}^{-2}\\) (incertitude-type). La valeur de référence est \\(x_{\\text{réf}} = 9{,}81\\text{ m}\\cdot\\text{s}^{-2}\\) d’incertitude négligeable. Que vaut l’écart normalisé \\(E_n\\) ?', ['\\(0{,}04\\)', '\\(0{,}4\\)', '\\(2{,}5\\)', '\\(4{,}0\\)'], 1, '\\(E_n = |9{,}85 - 9{,}81|/0{,}10 = 0{,}4 \\le 2\\) : la mesure est compatible avec la référence.', 1, ['phys-measures']],
    ['Comment doit-on écrire le résultat d’une mesure de tension dont la moyenne vaut \\(5{,}1274\\text{ V}\\) et l’incertitude-type \\(0{,}032\\text{ V}\\) ?', ['\\((5{,}13 \\pm 0{,}03)\\text{ V}\\)', '\\((5{,}1274 \\pm 0{,}032)\\text{ V}\\)', '\\((5{,}1 \\pm 0{,}032)\\text{ V}\\)', '\\((5{,}127 \\pm 0{,}032)\\text{ V}\\)'], [0, 3], 'On garde 1 ou 2 chiffres significatifs sur l’incertitude (\\(0{,}03\\) ou \\(0{,}032\\)) et on arrondit la mesure au même rang décimal.', 2, ['phys-measures']],
    ['Multiplier par 4 le nombre de mesures indépendantes identiques permet de :', ['Diviser l’incertitude de type A sur la moyenne par 2', 'Diviser l’incertitude de type A sur la moyenne par 4', 'Diviser l’incertitude systématique par 2', 'Rendre nulle l’incertitude de type B'], 0, '\\(u(\\bar{x}) = s/\\sqrt{n}\\) est divisée par \\(\\sqrt{4}=2\\). Une erreur systématique n’est pas réduite par répétition.', 1, ['phys-measures']]
  ]);

  addQuestions('circuits_avances', 'prog_circ', [
    ['Un circuit RL série (\\(R = 100\\,\\Omega\\), \\(L = 50\\text{ mH}\\)) est soumis à un échelon de tension \\(E\\). Quelle est sa constante de temps \\(\\tau\\) ?', ['\\(0{,}5\\text{ ms}\\)', '\\(5\\text{ s}\\)', '\\(2\\text{ ms}\\)', '\\(0{,}5\\text{ s}\\)'], 0, '\\(\\tau = L/R = 50\\times 10^{-3}/100 = 5\\times 10^{-4}\\text{ s} = 0{,}5\\text{ ms}\\).', 1, ['phys-first-order']],
    ['Un condensateur \\(C\\) initialement déchargé est chargé à travers une résistance \\(R\\) par un générateur idéal de tension \\(E\\). Quelle énergie totale est dissipée par effet Joule dans \\(R\\) ?', ['\\(0\\)', '\\(\\frac{1}{4}CE^2\\)', '\\(\\frac{1}{2}CE^2\\)', '\\(CE^2\\)'], 2, 'Le générateur fournit \\(Q E = CE^2\\), le condensateur stocke \\(\\frac{1}{2}CE^2\\), donc \\(\\frac{1}{2}CE^2\\) est dissipée dans \\(R\\).', 2, ['phys-first-order']],
    ['Dans un circuit RLC série libre, à quelle condition sur le facteur de qualité \\(Q\\) observe-t-on un régime critique (retour à l’équilibre le plus rapide sans oscillations) ?', ['\\(Q = 1\\)', '\\(Q = 1/2\\)', '\\(Q > 1/2\\)', '\\(Q < 1/2\\)'], 1, 'Le discriminant de l’équation caractéristique est nul pour \\(Q = 1/2\\) (régime critique).', 1, ['phys-oscillators']],
    ['Pour un RLC série en régime sinusoïdal forcé, la bande passante à \\(-3\\text{ dB}\\) en intensité vaut \\(\\Delta\\omega = \\omega_0 / Q\\). Si on double \\(R\\) à \\(L\\) et \\(C\\) fixés :', ['\\(Q\\) est divisé par 2', 'La bande passante \\(\\Delta\\omega\\) double', '\\(\\omega_0\\) double', 'L’amplitude du courant à la résonance double'], [0, 1], '\\(Q = L\\omega_0/R\\) est divisé par 2, donc \\(\\Delta\\omega = R/L\\) double, tandis que \\(\\omega_0 = 1/\\sqrt{LC}\\) reste inchangé.', 2, ['phys-oscillators']],
    ['Quelle est la pente asymptotique haute fréquence du diagramme de Bode en gain pour un filtre passe-bas du second ordre ?', ['\\(-20\\text{ dB/décade}\\)', '\\(-40\\text{ dB/décade}\\)', '\\(+20\\text{ dB/décade}\\)', '\\(0\\text{ dB/décade}\\)'], 1, 'En haute fréquence, \\(|H| \\propto \\omega^{-2}\\), soit \\(G_{\\text{dB}} \\sim -40\\log_{10}(\\omega/\\omega_0)\\), pente de \\(-40\\text{ dB/décade}\\).', 1, ['phys-filtering']],
    ['Un dipôle en régime sinusoïdal reçoit \\(U_{\\text{eff}} = 10\\text{ V}\\), \\(I_{\\text{eff}} = 2\\text{ A}\\) avec un déphasage \\(\\varphi = \\pi/3\\). Quelle est la puissance moyenne consommée ?', ['\\(20\\text{ W}\\)', '\\(10\\text{ W}\\)', '\\(10\\sqrt{3}\\text{ W}\\)', '\\(5\\text{ W}\\)'], 1, '\\(P = U_{\\text{eff}} I_{\\text{eff}} \\cos(\\pi/3) = 20 \\times 0{,}5 = 10\\text{ W}\\).', 2, ['phys-filtering']]
  ]);

  addQuestions('charges_champs', 'prog_chg', [
    ['Un électron (charge \\(-e\\), masse \\(m\\)) initialement au repos est accéléré par une différence de potentiel \\(U > 0\\). Quelle est sa vitesse finale non relativiste ?', ['\\(\\sqrt{2eU/m}\\)', '\\(\\sqrt{eU/m}\\)', '\\(2eU/m\\)', '\\(\\sqrt{eU/(2m)}\\)'], 0, 'Conservation de l’énergie : \\(\\frac{1}{2}mv^2 = eU \\implies v = \\sqrt{2eU/m}\\).', 1, ['phys-charged']],
    ['Dans un champ magnétique uniforme \\(\\vec{B}\\) orthogonal à la vitesse initiale, la période cyclotron \\(T = \\frac{2\\pi m}{|q|B}\\) d’une particule :', ['Est proportionnelle à sa vitesse initiale', 'Est indépendante de sa vitesse initiale (modèle non relativiste)', 'Est inversement proportionnelle à sa masse', 'Est proportionnelle à \\(B\\)'], 1, 'Le rayon \\(R = mv/(|q|B)\\) croît linéairement avec \\(v\\), donc \\(T = 2\\pi R / v\\) est indépendant de \\(v\\).', 1, ['phys-charged']],
    ['Dans un sélecteur de vitesse (filtre de Wien) où \\(\\vec{E}\\) et \\(\\vec{B}\\) sont orthogonaux et perpendiculaires à \\(\\vec{v}\\), quelles particules traversent le dispositif sans déviation ?', ['Celles de vitesse \\(v = E/B\\)', 'Celles de vitesse \\(v = B/E\\)', 'Uniquement les particules neutres', 'Celles de masse \\(m = qE/B\\)'], [0, 2], 'La force de Lorentz s’annule pour \\(q(E - vB) = 0\\), soit \\(v = E/B\\) (indépendamment de \\(q \\neq 0\\) et \\(m\\)), ainsi que pour \\(q=0\\).', 2, ['phys-charged']],
    ['Une particule chargée pénètre dans un champ magnétique uniforme \\(\\vec{B}\\) avec un angle \\(\\alpha \\in ]0, \\pi/2[\\) entre \\(\\vec{v}_0\\) et \\(\\vec{B}\\). Sa trajectoire est :', ['Une droite', 'Un cercle', 'Une parabole', 'Une hélice circulaire'], 3, 'La composante parallèle à \\(\\vec{B}\\) reste uniforme tandis que la composante transverse décrit un cercle.', 2, ['phys-charged']],
    ['Dans un champ électrique uniforme \\(\\vec{E}\\) entre deux armatures parallèles, une particule chargée injectée perpendiculairement à \\(\\vec{E}\\) décrit :', ['Un arc de cercle', 'Un arc de parabole', 'Une hélice', 'Une droite'], 1, 'L’accélération \\(\\vec{a} = q\\vec{E}/m\\) est constante et orthogonale à \\(\\vec{v}_0\\) : mouvement parabolique.', 1, ['phys-charged']]
  ]);

  addQuestions('entropie', 'prog_ent', [
    ['Une mole de gaz parfait subit une détente isotherme réversible de \\(V_1\\) à \\(V_2 = 2V_1\\). Que vaut sa variation d’entropie \\(\\Delta S\\) ?', ['\\(0\\)', '\\(R\\ln 2\\)', '\\(-R\\ln 2\\)', '\\(C_V \\ln 2\\)'], 1, '\\(\\Delta S = nR\\ln(V_2/V_1) = R\\ln 2 > 0\\).', 1, ['phys-entropy']],
    ['Une pompe à chaleur réversible fonctionne entre l’extérieur à \\(T_F = 270\\text{ K}\\) et un logement à \\(T_C = 300\\text{ K}\\). Quelle est son efficacité maximale (COP) ?', ['\\(0{,}1\\)', '\\(9\\)', '\\(10\\)', '\\(1{,}1\\)'], 2, '\\(e_{\\text{PAC},\\max} = \\frac{T_C}{T_C - T_F} = \\frac{300}{30} = 10\\).', 2, ['phys-entropy']],
    ['Un réfrigérateur idéal extrait de la chaleur à \\(T_F = 250\\text{ K}\\) et la rejette à \\(T_C = 300\\text{ K}\\). Quel est son coefficient d’efficacité maximal ?', ['\\(5\\)', '\\(6\\)', '\\(1/6\\)', '\\(1/5\\)'], 0, '\\(e_{\\text{frigo},\\max} = \\frac{T_F}{T_C - T_F} = \\frac{250}{50} = 5\\).', 2, ['phys-entropy']],
    ['La fusion d’une masse \\(m = 100\\text{ g}\\) de glace à \\(T = 273\\text{ K}\\) nécessite \\(\\Delta H = 33{,}4\\text{ kJ}\\) à pression constante. L’entropie de fusion vaut environ :', ['\\(122\\text{ J}\\cdot\\text{K}^{-1}\\)', '\\(334\\text{ J}\\cdot\\text{K}^{-1}\\)', '\\(0\\text{ J}\\cdot\\text{K}^{-1}\\)', '\\(-122\\text{ J}\\cdot\\text{K}^{-1}\\)'], 0, '\\(\\Delta S = \\Delta H / T = 33400 / 273 \\approx 122\\text{ J}\\cdot\\text{K}^{-1}\\).', 2, ['phys-entropy']],
    ['Quelle identité thermodynamique est exacte pour un système fermé homogène sans autre travail que la pression ?', ['\\(dU = T\\,dS + P\\,dV\\)', '\\(dU = T\\,dS - P\\,dV\\)', '\\(dH = T\\,dS - V\\,dP\\)', '\\(dH = T\\,dS + V\\,dP\\)'], [1, 3], '\\(dU = TdS - PdV\\) et, par \\(H = U + PV\\), \\(dH = TdS + VdP\\).', 2, ['phys-entropy']],
    ['Lors d’une détente de Joule-Gay-Lussac (adiabatique dans le vide) d’un gaz parfait de \\(V\\) à \\(2V\\) :', ['\\(\\Delta U = 0\\) et \\(\\Delta T = 0\\)', '\\(\\Delta S = 0\\)', '\\(S_{\\text{créée}} = nR\\ln 2 > 0\\)', '\\(W = -nRT\\ln 2\\)'], [0, 2], 'Adiabatique et \\(W=0 \\implies \\Delta U = 0 \\implies \\Delta T = 0\\). Comme \\(S_{\\text{éch}}=0\\), \\(S_{\\text{créée}} = \\Delta S = nR\\ln 2 > 0\\).', 3, ['phys-entropy']]
  ]);

  addQuestions('quantique', 'prog_q', [
    ['Un métal a un travail d’extraction \\(W_s = 2{,}0\\text{ eV}\\). On l’éclaire avec des photons d’énergie \\(3{,}5\\text{ eV}\\). Quelle est l’énergie cinétique maximale des électrons émis ?', ['\\(0\\text{ eV}\\)', '\\(1{,}5\\text{ eV}\\)', '\\(2{,}0\\text{ eV}\\)', '\\(5{,}5\\text{ eV}\\)'], 1, '\\(E_{c,\\max} = h\\nu - W_s = 3{,}5 - 2{,}0 = 1{,}5\\text{ eV}\\).', 1, ['phys-quantum']],
    ['Dans un puits de potentiel infini 1D de largeur \\(L\\), si l’on divise \\(L\\) par 2, l’énergie du niveau fondamental \\(E_1\\) est :', ['Divisée par 2', 'Divisée par 4', 'Multipliée par 2', 'Multipliée par 4'], 3, '\\(E_n = \\frac{n^2 h^2}{8mL^2}\\), donc diviser \\(L\\) par 2 multiplie \\(E_1\\) par 4.', 2, ['phys-quantum']],
    ['Dans l’atome d’hydrogène, la transition du niveau \\(n=3\\) vers \\(n=2\\) (raie Hα de la série de Balmer) émet un photon d’énergie environ égale à (avec \\(E_1 = -13{,}6\\text{ eV}\\)) :', ['\\(1{,}89\\text{ eV}\\)', '\\(3{,}40\\text{ eV}\\)', '\\(10{,}2\\text{ eV}\\)', '\\(12{,}1\\text{ eV}\\)'], 0, '\\(\\Delta E = 13{,}6(1/4 - 1/9) = 13{,}6 \\times 5/36 \\approx 1{,}89\\text{ eV}\\).', 2, ['phys-quantum']],
    ['Un photon a une longueur d’onde \\(\\lambda = 620\\text{ nm}\\) dans le vide. Avec \\(hc \\approx 1240\\text{ eV}\\cdot\\text{nm}\\), son énergie vaut environ :', ['\\(1{,}0\\text{ eV}\\)', '\\(2{,}0\\text{ eV}\\)', '\\(3{,}1\\text{ eV}\\)', '\\(0{,}5\\text{ eV}\\)'], 1, '\\(E = hc/\\lambda \\approx 1240/620 = 2{,}0\\text{ eV}\\).', 1, ['phys-quantum']],
    ['Selon l’inégalité de Heisenberg spatiale \\(\\Delta x \\cdot \\Delta p_x \\gtrsim \\hbar/2\\), confiner une particule dans une région très petite \\(\\Delta x\\) entraîne :', ['Une incertitude \\(\\Delta p_x\\) très grande', 'Une incertitude \\(\\Delta p_x\\) nulle', 'Une vitesse nécessairement nulle', 'Une énergie fondamentale nulle'], 0, 'Plus \\(\\Delta x\\) est petit, plus la dispersion minimale en impulsion \\(\\Delta p_x\\) est grande.', 1, ['phys-quantum']]
  ]);

  addQuestions('chimie_transformations', 'prog_chimt', [
    ['Pour une réaction d’ordre 2 par rapport à l’unique réactif \\(A\\) (\\(v = k[A]^2\\)), le temps de demi-réaction \\(t_{1/2}\\) vaut :', ['\\(\\frac{\\ln 2}{k}\\)', '\\(\\frac{1}{k[A]_0}\\)', '\\(\\frac{[A]_0}{2k}\\)', '\\(k[A]_0\\)'], 1, 'L’intégration de \\(-d[A]/dt = k[A]^2\\) donne \\(1/[A] - 1/[A]_0 = kt\\), d’où \\(t_{1/2} = 1/(k[A]_0)\\).', 1, ['phys-matter']],
    ['Pour une réaction d’ordre 0 (\\(v = k\\)), si l’on double la concentration initiale \\([A]_0\\), le temps de demi-réaction \\(t_{1/2}\\) :', ['Reste inchangé', 'Est divisé par 2', 'Double', 'Quadruple'], 2, '\\(t_{1/2} = [A]_0 / (2k)\\) est proportionnel à \\([A]_0\\).', 2, ['phys-matter']],
    ['On réalise la réaction \\(A + B \\to C\\) avec \\([B]_0 = 1{,}0\\text{ mol}\\cdot\\text{L}^{-1}\\) et \\([A]_0 = 10^{-3}\\text{ mol}\\cdot\\text{L}^{-1}\\). La loi de vitesse est \\(v = k[A][B]\\). En première approximation :', ['On a une dégénérescence de l’ordre par rapport à \\(B\\)', 'La vitesse apparente vaut \\(k_{\\text{app}}[A]\\) avec \\(k_{\\text{app}} = k[B]_0\\)', 'La réaction devient d’ordre 2 en \\(A\\)', 'La réaction s’arrête immédiatement'], [0, 1], '\\([B]\\) varie au plus de \\(0{,}1\\%\\) : on peut le considérer constant et la cinétique devient pseudo-ordre 1 en \\(A\\).', 2, ['phys-matter']],
    ['Pour une réaction endothermique (\\(\\Delta_r H° > 0\\)), une augmentation de température à pression fixée déplace l’équilibre :', ['Dans le sens direct', 'Dans le sens inverse', 'Sans modifier \\(K°(T)\\)', 'Uniquement si un catalyseur est présent'], 0, 'D’après la loi de van ’t Hoff, \\(\\frac{d\\ln K°}{dT} = \\frac{\\Delta_r H°}{RT^2} > 0\\), donc \\(K°\\) augmente et l’équilibre se déplace dans le sens direct.', 2, ['phys-matter']],
    ['Un catalyseur :', ['Augmente la constante d’équilibre \\(K°\\)', 'Diminue l’énergie d’activation du chemin réactionnel', 'Est consommé stœchiométriquement en fin de réaction', 'Permet une réaction thermodynamiquement impossible'], 1, 'Un catalyseur abaisse la barrière d’activation sans modifier les états initial et final ni \\(K°\\).', 1, ['phys-matter']]
  ]);

  addQuestions('chimie_aqueuse', 'prog_chima', [
    ['Quelle est la configuration électronique à l’état fondamental de l’atome d’azote \\({}_7\\mathrm{N}\\) ?', ['\\(1s^2 2s^2 2p^3\\)', '\\(1s^2 2s^2 2p^5\\)', '\\(1s^2 2s^3 2p^2\\)', '\\(1s^2 2s^2 3s^3\\)'], 0, '7 électrons : \\(1s^2 2s^2 2p^3\\) (3 électrons célibataires dans \\(2p\\) par la règle de Hund).', 1, ['phys-matter']],
    ['Selon la méthode VSEPR, quelle est la géométrie de la molécule d’eau \\(\\mathrm{H_2O}\\) (type \\(AX_2E_2\\)) ?', ['Linéaire', 'Coudée (en V)', 'Trigonale plane', 'Tétraédrique'], 1, '4 paires électroniques (2 liantes, 2 non liantes) autour de O : figure de répulsion tétraédrique, géométrie coudée.', 1, ['phys-matter']],
    ['Une maille cubique centrée (CC) d’un métal pur de paramètre \\(a\\) et de rayon atomique \\(r\\) possède :', ['\\(Z = 2\\) atomes par maille', 'Une relation de tangence \\(a\\sqrt{3} = 4r\\)', '\\(Z = 4\\) atomes par maille', 'Une compacité égale à \\(0{,}74\\)'], [0, 1], 'CC : 8 sommets (\\(8\\times 1/8 = 1\\)) + 1 atome au centre = 2 atomes ; contact sur la grande diagonale \\(a\\sqrt{3}=4r\\) ; compacité \\(\\approx 0{,}68\\).', 2, ['phys-matter']],
    ['On titre \\(V_A\\) d’un acide faible \\(HA\\) (\\(\\mathrm{p}K_a = 4{,}8\\)) par une base forte. À la demi-équivalence (\\(V = V_E/2\\)), que vaut le pH ?', ['\\(7{,}0\\)', '\\(4{,}8\\)', '\\(2{,}4\\)', '\\(9{,}6\\)'], 1, 'À la demi-équivalence, \\([HA] = [A^-]\\), donc \\(\\mathrm{pH} = \\mathrm{p}K_a = 4{,}8\\).', 1, ['phys-matter']],
    ['Sur un diagramme \\(E\\text{-pH}\\) à \\(298\\text{ K}\\), quelle est la pente de la frontière du couple \\(\\mathrm{MnO_4^- / Mn^{2+}}\\) (demi-équation : \\(\\mathrm{MnO_4^- + 8H^+ + 5e^- = Mn^{2+} + 4H_2O}\\)) ?', ['\\(-0{,}059\\text{ V/pH}\\)', '\\(-0{,}094\\text{ V/pH}\\)', '\\(-0{,}037\\text{ V/pH}\\)', '\\(+0{,}094\\text{ V/pH}\\)'], 1, 'Pente \\(= -0{,}059 \\times \\frac{8}{5} = -0{,}0944\\text{ V/pH}\\).', 3, ['phys-matter']],
    ['Dans le tableau périodique, lorsqu’on se déplace de gauche à droite sur une même période (hors gaz nobles), en général :', ['Le rayon atomique diminue', 'L’électronégativité augmente', 'L’énergie de première ionisation diminue', 'Le nombre de couches occupées augmente'], [0, 1], 'La charge effective du noyau augmente sur la même couche, attirant plus fortement les électrons.', 2, ['phys-matter']]
  ]);

  addQuestions('securite_mesures', 'prog_sec', [
    ['Un disjoncteur différentiel domestique ou de laboratoire calibré à \\(30\\text{ mA}\\) protège les personnes en :', ['Coupant le circuit dès qu’un courant de fuite à la terre dépasse 30 mA', 'Limitant la tension à 30 V', 'Régulant la fréquence à 50 Hz', 'Empêchant tout court-circuit entre phase et neutre uniquement'], 0, 'Il détecte la différence entre courant entrant et sortant (fuite à travers une personne ou la terre) dès 30 mA.', 1, ['phys-risk']],
    ['Avant de manipuler un solvant organique volatil et toxique par inhalation, quel équipement de protection collective est indispensable ?', ['Une sorbonne (hotte aspirante) en fonctionnement', 'Uniquement des gants en coton', 'Un multimètre', 'Un extincteur à eau'], 0, 'La sorbonne évacue les vapeurs toxiques ou inflammables.', 1, ['phys-risk']],
    ['Comment doit-on éliminer des solutions aqueuses contenant des ions métalliques lourds (cuivre, plomb, chrome) en fin de TP ?', ['Les jeter à l’évier après dilution', 'Les verser dans le bidon de récupération dédié aux déchets métalliques/inorganiques', 'Les mélanger avec les solvants organiques halogénés', 'Les laisser s’évaporer sur la paillasse'], 1, 'Les métaux lourds sont toxiques pour l’environnement et doivent suivre la filière de récupération spécifique.', 1, ['phys-risk']],
    ['Lors de l’utilisation d’un laser de classe 3B ou 4 en optique, quelle règle est impérative ?', ['Porter des lunettes de protection filtrant la longueur d’onde du laser', 'Regarder le faisceau directement pour vérifier l’alignement', 'Travailler dans l’obscurité totale sans aucune consigne', 'Placer des objets métalliques brillants non fixés sur le trajet'], 0, 'Les classes 3B et 4 présentent un danger oculaire grave même par réflexion diffuse.', 1, ['phys-risk']],
    ['Dans le système SGH/CLP, un pictogramme représentant une flamme au-dessus d’un cercle (O) désigne un produit :', ['Comburant (favorise la combustion)', 'Inflammable seul', 'Explosif', 'Corrosif'], 0, 'La flamme sur un cercle caractérise les comburants (à ne pas confondre avec la flamme simple des inflammables).', 2, ['phys-risk']]
  ]);

  addQuestions('thermodynamique', 'prog_thermo', [
    ['Sur un diagramme \\((P,T)\\) d’un corps pur, que représente le point critique ?', ['La coexistence des trois phases solide, liquide et gaz', 'L’extrémité supérieure de la courbe d’équilibre liquide-vapeur', 'La température de fusion sous 1 bar', 'Le zéro absolu'], 1, 'Au-delà du point critique, il n’y a plus de transition discontinue entre liquide et gaz (fluide supercritique).', 1, ['phys-equilibrium']],
    ['À l’intérieur de la courbe de saturation liquide-vapeur d’un corps pur, le volume massique vaut \\(v = 0{,}4\\text{ m}^3\\cdot\\text{kg}^{-1}\\), avec \\(v_L \\approx 0{,}001\\text{ m}^3\\cdot\\text{kg}^{-1}\\) et \\(v_V = 1{,}0\\text{ m}^3\\cdot\\text{kg}^{-1}\\). Le titre massique en vapeur \\(x_v\\) vaut environ :', ['\\(0{,}20\\)', '\\(0{,}40\\)', '\\(0{,}60\\)', '\\(0{,}80\\)'], 1, 'Règle des moments : \\(x_v = \\frac{v - v_L}{v_V - v_L} \\approx \\frac{0{,}399}{0{,}999} \\approx 0{,}40\\).', 2, ['phys-equilibrium']],
    ['Deux enceintes rigides de volumes \\(V_1 = 1\\text{ L}\\) (pression \\(P_1 = 3\\text{ bar}\\)) et \\(V_2 = 2\\text{ L}\\) (pression \\(P_2 = 6\\text{ bar}\\)) contiennent le même gaz parfait à \\(T\\) fixée. On ouvre le robinet les reliant en maintenant \\(T\\) constante. Quelle est la pression finale ?', ['\\(4{,}5\\text{ bar}\\)', '\\(5\\text{ bar}\\)', '\\(4\\text{ bar}\\)', '\\(9\\text{ bar}\\)'], 1, 'Conservation de \\(n\\) à \\(T\\) fixée : \\(P_f(V_1+V_2) = P_1V_1 + P_2V_2 = 3 + 12 = 15\\text{ bar}\\cdot\\text{L}\\), d’où \\(P_f = 15/3 = 5\\text{ bar}\\).', 3, ['phys-equilibrium']],
    ['Dans un mélange idéal de \\(1\\text{ mol}\\) de \\(\\mathrm{N_2}\\) et \\(3\\text{ mol}\\) de \\(\\mathrm{O_2}\\) sous pression totale \\(P = 2\\text{ bar}\\), quelle est la pression partielle de \\(\\mathrm{N_2}\\) ?', ['\\(0{,}5\\text{ bar}\\)', '\\(1{,}0\\text{ bar}\\)', '\\(1{,}5\\text{ bar}\\)', '\\(0{,}25\\text{ bar}\\)'], 0, 'Loi de Dalton : \\(p(\\mathrm{N_2}) = x(\\mathrm{N_2})\\,P = \\frac{1}{4} \\times 2 = 0{,}5\\text{ bar}\\).', 3, ['phys-equilibrium']]
  ]);

  addQuestions('electrocinetique', 'prog_elec', [
    ['Un nœud \\(A\\) est relié à trois branches de résistances égales \\(R\\), portées aux potentiels \\(V_1 = 3\\text{ V}\\), \\(V_2 = 6\\text{ V}\\) et \\(V_3 = 9\\text{ V}\\). Par le théorème de Millman, que vaut \\(V_A\\) ?', ['\\(3\\text{ V}\\)', '\\(6\\text{ V}\\)', '\\(9\\text{ V}\\)', '\\(18\\text{ V}\\)'], 1, '\\(V_A = \\frac{(V_1+V_2+V_3)/R}{3/R} = \\frac{3+6+9}{3} = 6\\text{ V}\\).', 1, ['phys-arqs']],
    ['Un générateur de Thévenin \\((E_{\\text{th}} = 12\\text{ V}, R_{\\text{th}} = 4\\,\\Omega)\\) est équivalent à un générateur de Norton de courant de court-circuit \\(I_N\\) et résistance \\(R_N\\) égaux à :', ['\\(I_N = 3\\text{ A},\\; R_N = 4\\,\\Omega\\)', '\\(I_N = 48\\text{ A},\\; R_N = 4\\,\\Omega\\)', '\\(I_N = 3\\text{ A},\\; R_N = 0{,}25\\,\\Omega\\)', '\\(I_N = 12\\text{ A},\\; R_N = 4\\,\\Omega\\)'], 0, '\\(I_N = E_{\\text{th}}/R_{\\text{th}} = 12/4 = 3\\text{ A}\\) et \\(R_N = R_{\\text{th}} = 4\\,\\Omega\\).', 1, ['phys-arqs']],
    ['Un pont de Wheatstone alimenté en tension comporte 4 résistances \\(R_1, R_2, R_3, R_4\\) (\\(R_1, R_2\\) sur la branche supérieure, \\(R_3, R_4\\) sur la branche inférieure). À quelle condition la tension entre les points milieux est-elle nulle ?', ['\\(R_1 R_4 = R_2 R_3\\)', '\\(R_1 R_2 = R_3 R_4\\)', '\\(R_1 + R_4 = R_2 + R_3\\)', '\\(R_1 = R_2 + R_3 + R_4\\)'], 0, 'Égalité des diviseurs de tension : \\(\\frac{R_2}{R_1+R_2} = \\frac{R_4}{R_3+R_4} \\iff R_1 R_4 = R_2 R_3\\).', 3, ['phys-arqs']],
    ['On associe en parallèle deux générateurs de Thévenin identiques \\((E, r)\\). Quel est le modèle de Thévenin équivalent ?', ['\\((E, r/2)\\)', '\\((2E, r/2)\\)', '\\((E/2, r/2)\\)', '\\((E, 2r)\\)'], 0, 'En passant en Norton \\((E/r, r)\\), les courants s’ajoutent (\\(2E/r\\)) et les résistances en parallèle donnent \\(r/2\\), d’où \\(E_{\\text{eq}} = (2E/r)(r/2) = E\\).', 3, ['phys-arqs']]
  ]);

  addQuestions('optique', 'prog_opt', [
    ['Un œil myope est trop convergent au repos (son punctum remotum est à distance finie). Pour voir net à l’infini sans accommoder, on le corrige par :', ['Une lentille divergente', 'Une lentille convergente', 'Un miroir plan', 'Une lame à faces parallèles'], 0, 'La lentille divergente forme d’un objet à l’infini une image virtuelle au punctum remotum de l’œil myope.', 1, ['phys-imaging']]
  ]);

  // 4. Lever le drapeau `gap` sur les 9 domaines MPSI désormais pourvus en cours, fiches et QCM
  const physSyllabus = window.ENAC_SYLLABUS?.subjects?.find(s => s.key === 'physique');
  if (physSyllabus) {
    for (const sec of physSyllabus.sections || []) {
      if (sec.gap) sec.gap = false;
    }
  }
})();
