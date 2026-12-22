// Compléments complets du programme officiel de Mathématiques PCSI (2021)
// Balisage des domaines (skills), notions de cours manquantes, fiches et QCM ciblés.
(function () {
  const maths = window.SCIENCE_DATA?.mathematiques?.chapters;
  if (!maths) return;

  const byId = new Map(maths.map(c => [c.id, c]));

  // 1. Balisage systématique des questions non reliées à un domaine officiel
  const defaultSkills = {
    fonctions: ['math-limits', 'math-analysis-tools'],
    algebre_lineaire: ['math-vector-spaces', 'math-linear-systems'],
    matrices: ['math-matrices-determinants', 'math-linear-systems'],
    calcul_trigo: ['math-algebra', 'math-complex']
  };

  for (const [chapId, skills] of Object.entries(defaultSkills)) {
    const ch = byId.get(chapId);
    if (!ch) continue;
    for (const q of ch.questions || []) {
      if (!q.skills || !q.skills.length) q.skills = skills.slice();
    }
  }

  const logCh = byId.get('logique_ensembles');
  if (logCh) {
    for (const q of logCh.questions || []) {
      if (!q.skills || !q.skills.length) {
        q.skills = q.id.startsWith('approfondissement_euclide_') ? ['math-counting'] : ['math-logic'];
      }
    }
  }

  const probCh = byId.get('probabilites');
  if (probCh) {
    const countingRx = /dénombr|combinaison|arrangement|permutation|anagramme|tirage|binom|coefficient|façons|poignées/i;
    for (const q of probCh.questions || []) {
      if (!q.skills || !q.skills.length) {
        q.skills = countingRx.test(q.question + ' ' + q.explanation) ? ['math-counting'] : ['math-probability'];
      }
    }
  }

  // 2. Ajout des notions de cours manquantes du programme PCSI 2021
  const addCourse = (id, html) => {
    const ch = byId.get(id);
    if (!ch) throw Error('Chapitre maths absent : ' + id);
    ch.theory = (ch.theory || '') + '<section class="course-complement">' + html + '</section>';
  };

  addCourse('logique_ensembles', `
    <h3>Relations binaires : équivalence et ordre</h3>
    <p>Une relation \\(\\mathcal{R}\\) sur \\(E\\) est une <strong>relation d'équivalence</strong> si elle est réflexive, symétrique et transitive (exemple : la congruence modulo \\(n\\)). Les classes d'équivalence forment une partition de \\(E\\). Elle est une <strong>relation d'ordre</strong> si elle est réflexive, antisymétrique et transitive (exemple : \\(\\le\\) sur \\(\\mathbb{R}\\), ou la divisibilité sur \\(\\mathbb{N}^*\\) qui est un ordre partiel).</p>
    <h3>Image directe et image réciproque</h3>
    <p>Pour \\(f : E \\to F\\), \\(A, B \\subset E\\) et \\(C, D \\subset F\\) : \\(f(A \\cup B) = f(A) \\cup f(B)\\) et \\(f(A \\cap B) \\subset f(A) \\cap f(B)\\) (l'égalité n'a lieu en général que si \\(f\\) est injective). Pour l'image réciproque : \\(f^{-1}(C \\cup D) = f^{-1}(C) \\cup f^{-1}(D)\\) et \\(f^{-1}(C \\cap D) = f^{-1}(C) \\cap f^{-1}(D)\\) sans hypothèse sur \\(f\\).</p>
    <h3>Théorème de Bézout et lemme de Gauss</h3>
    <p>Deux entiers \\(a, b\\) sont premiers entre eux (\\(\\mathrm{pgcd}(a,b)=1\\)) si et seulement s'il existe \\(u, v \\in \\mathbb{Z}\\) tels que \\(au + bv = 1\\) (<strong>Bézout</strong>). Si \\(a \\mid bc\\) et \\(\\mathrm{pgcd}(a,b)=1\\), alors \\(a \\mid c\\) (<strong>lemme de Gauss</strong>). Tout entier \\(n \\ge 2\\) se décompose de manière unique en produit de facteurs premiers : la valuation \\(p\\)-adique \\(v_p(n)\\) est l'exposant de \\(p\\) dans cette décomposition.</p>
  `);

  addCourse('calcul_trigo', `
    <h3>Partie entière</h3>
    <p>Pour tout réel \\(x\\), \\(\\lfloor x \\rfloor\\) est l'unique entier relatif vérifiant \\(\\lfloor x \\rfloor \\le x < \\lfloor x \\rfloor + 1\\) (soit \\(x - 1 < \\lfloor x \\rfloor \\le x\\)). Pour \\(n \\in \\mathbb{Z}\\), \\(\\lfloor x + n \\rfloor = \\lfloor x \\rfloor + n\\).</p>
    <h3>Transformation de \\(a\\cos x + b\\sin x\\) et formules de Simpson</h3>
    <p>Pour \\((a,b) \\neq (0,0)\\), \\(a\\cos x + b\\sin x = \\sqrt{a^2+b^2}\\cos(x - \\varphi)\\) où \\(\\cos\\varphi = \\frac{a}{\\sqrt{a^2+b^2}}\\) et \\(\\sin\\varphi = \\frac{b}{\\sqrt{a^2+b^2}}\\). Les formules de transformation somme-produit (Simpson) donnent \\(\\cos p + \\cos q = 2\\cos\\frac{p+q}{2}\\cos\\frac{p-q}{2}\\) et \\(\\sin p - \\sin q = 2\\sin\\frac{p-q}{2}\\cos\\frac{p+q}{2}\\). Avec \\(t = \\tan(x/2)\\) (\\(x \\not\\equiv \\pi [2\\pi]\\)), \\(\\cos x = \\frac{1-t^2}{1+t^2}\\) et \\(\\sin x = \\frac{2t}{1+t^2}\\).</p>
    <h3>Inégalités classiques : Cauchy-Schwarz et AM-GM</h3>
    <p>Pour tous réels \\(a_1,\\dots,a_n\\) et \\(b_1,\\dots,b_n\\), \\(\\left(\\sum_{k=1}^n a_k b_k\\right)^2 \\le \\left(\\sum_{k=1}^n a_k^2\\right)\\left(\\sum_{k=1}^n b_k^2\\right)\\). Pour \\(x, y \\ge 0\\), l'inégalité arithmético-géométrique donne \\(\\sqrt{xy} \\le \\frac{x+y}{2}\\), avec égalité si et seulement si \\(x = y\\).</p>
  `);

  addCourse('complexes', `
    <h3>Cas d'égalité dans l'inégalité triangulaire</h3>
    <p>Pour \\(z_1, z_2 \\in \\mathbb{C}\\), \\(|z_1 + z_2| \\le |z_1| + |z_2|\\), avec égalité si et seulement si \\(z_1 = 0\\), ou \\(z_2 = 0\\), ou \\(\\exists \\lambda > 0,\\; z_2 = \\lambda z_1\\) (même argument modulo \\(2\\pi\\)).</p>
    <h3>Exponentielle complexe et technique de l'angle moitié</h3>
    <p>Pour \\(z = x + iy\\), \\(e^z = e^x e^{iy}\\), de module \\(e^x\\) et d'argument \\(y\\,[2\\pi]\\). L'équation \\(e^z = e^w\\) équivaut à \\(z \\equiv w\\,[2i\\pi]\\). Pour simplifier \\(e^{i\\alpha} \\pm e^{i\\beta}\\), factoriser par l'angle moitié : \\(e^{i\\alpha} + e^{i\\beta} = 2\\cos\\frac{\\alpha-\\beta}{2}\\,e^{i\\frac{\\alpha+\\beta}{2}}\\) et \\(e^{i\\alpha} - e^{i\\beta} = 2i\\sin\\frac{\\alpha-\\beta}{2}\\,e^{i\\frac{\\alpha+\\beta}{2}}\\).</p>
  `);

  addCourse('suites', `
    <h3>Borne supérieure, borne inférieure et densité de \\(\\mathbb{Q}\\)</h3>
    <p>Toute partie non vide et majorée de \\(\\mathbb{R}\\) admet une borne supérieure \\(\\sup A\\) : c'est le plus petit des majorants, caractérisé par \\(\\forall a \\in A,\\, a \\le M\\) et \\(\\forall \\varepsilon > 0,\\, \\exists a \\in A,\\, M - \\varepsilon < a\\). L'ensemble \\(\\mathbb{Q}\\) est dense dans \\(\\mathbb{R}\\) : entre deux réels distincts il existe toujours un rationnel (et un irrationnel).</p>
    <h3>Suites adjacentes et suites récurrentes \\(u_{n+1} = f(u_n)\\)</h3>
    <p>Deux suites \\((u_n)\\) et \\((v_n)\\) sont <strong>adjacentes</strong> si \\((u_n)\\) est croissante, \\((v_n)\\) décroissante et \\(v_n - u_n \\to 0\\) ; elles convergent alors vers la même limite \\(\\ell\\), avec \\(u_n \\le \\ell \\le v_n\\). Pour \\(u_{n+1}=f(u_n)\\), si \\(f\\) est croissante sur un intervalle stable, \\((u_n)\\) est monotone (selon le signe de \\(u_1 - u_0\\)) ; si \\(f\\) est décroissante, les sous-suites \\((u_{2n})\\) et \\((u_{2n+1})\\) sont monotones de sens contraires.</p>
  `);

  addCourse('fonctions', `
    <h3>Théorème de la bijection et fonctions réciproques</h3>
    <p>Si \\(f\\) est continue et strictement monotone sur un intervalle \\(I\\), alors \\(f\\) réalise une bijection de \\(I\\) sur l'intervalle \\(J = f(I)\\), et \\(f^{-1}\\) est continue et strictement monotone de même sens sur \\(J\\). En particulier : \\(\\arcsin : [-1,1] \\to [-\\pi/2,\\pi/2]\\) (dérivée \\(\\frac{1}{\\sqrt{1-x^2}}\\)), \\(\\arccos : [-1,1] \\to [0,\\pi]\\) (avec \\(\\arcsin x + \\arccos x = \\frac{\\pi}{2}\\)), \\(\\arctan : \\mathbb{R} \\to ]-\\pi/2,\\pi/2[\\) (dérivée \\(\\frac{1}{1+x^2}\\), et \\(\\arctan x + \\arctan(1/x) = \\operatorname{sgn}(x)\\frac{\\pi}{2}\\)).</p>
    <h3>Fonctions hyperboliques, formule de Leibniz et IAF</h3>
    <p>\\(\\operatorname{ch} x = \\frac{e^x+e^{-x}}{2}\\), \\(\\operatorname{sh} x = \\frac{e^x-e^{-x}}{2}\\), vérifiant \\(\\operatorname{ch}^2 x - \\operatorname{sh}^2 x = 1\\) et \\(\\operatorname{th}'(x) = 1 - \\operatorname{th}^2 x = \\frac{1}{\\operatorname{ch}^2 x}\\). Pour \\(f, g\\) de classe \\(\\mathcal{C}^n\\), la <strong>formule de Leibniz</strong> donne \\((fg)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} f^{(k)} g^{(n-k)}\\). L'<strong>inégalité des accroissements finis</strong> stipule que si \\(|f'| \\le M\\) sur \\([a,b]\\), alors \\(|f(b)-f(a)| \\le M|b-a|\\). Pour une fonction convexe, \\(f(\\lambda x + (1-\\lambda)y) \\le \\lambda f(x) + (1-\\lambda)f(y)\\) pour \\(\\lambda \\in [0,1]\\) (<strong>Jensen</strong>).</p>
  `);

  addCourse('dl', `
    <h3>Formule de Taylor avec reste intégral et Taylor-Lagrange</h3>
    <p>Si \\(f\\) est de classe \\(\\mathcal{C}^{n+1}\\) sur \\(I\\), pour \\(a, x \\in I\\) : \\(f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x-a)^k + \\int_a^x \\frac{(x-t)^n}{n!} f^{(n+1)}(t)\\,dt\\). Si de plus \\(|f^{(n+1)}| \\le M\\) entre \\(a\\) et \\(x\\), l'<strong>inégalité de Taylor-Lagrange</strong> donne \\(\\left|f(x) - \\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x-a)^k\\right| \\le M \\frac{|x-a|^{n+1}}{(n+1)!}\\).</p>
    <h3>Intégration d'un DL, asymptotes et position relative</h3>
    <p>On peut toujours intégrer terme à terme un DL (en ajoutant \\(f(0)\\)), mais on ne dérive un DL que si l'on sait à l'avance que la dérivée admet un DL à l'ordre \\(n-1\\). Si \\(f(x) = ax + b + \\frac{c}{x^k} + o(x^{-k})\\) en \\(+\\infty\\) (\\(c \\neq 0, k \\ge 1\\)), la droite \\(y = ax + b\\) est asymptote et le signe de \\(c/x^k\\) donne la position de la courbe par rapport à l'asymptote.</p>
  `);

  addCourse('integration', `
    <h3>Dérivation d'une intégrale à bornes variables et Cauchy-Schwarz</h3>
    <p>Si \\(f\\) est continue et \\(u, v\\) sont dérivables à valeurs dans l'intervalle de continuité, la fonction \\(G(x) = \\int_{u(x)}^{v(x)} f(t)\\,dt\\) est dérivable de dérivée \\(G'(x) = v'(x)f(v(x)) - u'(x)f(u(x))\\). Pour \\(f, g\\) continues sur \\([a,b]\\) (\\(a \\le b\\)), l'inégalité de Cauchy-Schwarz intégrale donne \\(\\left(\\int_a^b f(t)g(t)\\,dt\\right)^2 \\le \\left(\\int_a^b f(t)^2\\,dt\\right)\\left(\\int_a^b g(t)^2\\,dt\\right)\\).</p>
  `);

  addCourse('equadiff', `
    <h3>Méthode de variation de la constante et raccordement</h3>
    <p>Pour \\(y' + a(x)y = b(x)\\), si \\(y_H(x) = C e^{-A(x)}\\) est la solution homogène, on cherche une solution particulière sous la forme \\(y_p(x) = C(x)e^{-A(x)}\\), ce qui donne \\(C'(x) = b(x)e^{A(x)}\\). Lorsque le coefficient dominant s'annule (ex : \\(x y' - y = 0\\)), on résout séparément sur \\(]-\\infty,0[\\) et \\(]0,+\\infty[\\), puis on étudie le raccordement en \\(0\\) (continuité et dérivabilité).</p>
  `);

  addCourse('series', `
    <h3>Comparaison série-intégrale et série exponentielle</h3>
    <p>Si \\(f : [0,+\\infty[ \\to \\mathbb{R}_+\\) est continue, positive et décroissante, alors \\(\\int_k^{k+1} f(t)\\,dt \\le f(k) \\le \\int_{k-1}^k f(t)\\,dt\\) pour \\(k \\ge 1\\). La série \\(\\sum f(n)\\) converge si et seulement si \\(\\int_0^x f(t)\\,dt\\) a une limite finie quand \\(x \\to +\\infty\\). Cela permet aussi d'encadrer les sommes partielles (ex : \\(\\sum_{k=1}^n \\frac{1}{k} \\sim \\ln n\\)) ou les restes. La série exponentielle \\(\\sum_{n=0}^{+\\infty} \\frac{z^n}{n!}\\) converge absolument pour tout \\(z \\in \\mathbb{C}\\) et vaut \\(e^z\\).</p>
  `);

  addCourse('polynomes', `
    <h3>Formule de Taylor pour les polynômes et interpolation de Lagrange</h3>
    <p>Pour tout polynôme \\(P \\in \\mathbb{K}[X]\\) de degré \\(\\le n\\) et tout \\(a \\in \\mathbb{K}\\), \\(P(X) = \\sum_{k=0}^n \\frac{P^{(k)}(a)}{k!}(X-a)^k\\) (identité exacte sans reste). Les polynômes irréductibles sont de degré 1 dans \\(\\mathbb{C}[X]\\), et de degré 1 ou de degré 2 à discriminant strictement négatif dans \\(\\mathbb{R}[X]\\). Étant donnés \\(n+1\\) points distincts \\(x_0,\\dots,x_n\\) et valeurs \\(y_0,\\dots,y_n\\), il existe un unique polynôme \\(P\\) de degré \\(\\le n\\) tel que \\(P(x_i) = y_i\\), donné par la formule d'interpolation de Lagrange.</p>
  `);

  addCourse('algebre_lineaire', `
    <h3>Somme directe, formule de Grassmann, projecteurs et hyperplans</h3>
    <p>Deux sous-espaces \\(F\\) et \\(G\\) sont en somme directe (\\(F \\oplus G\\)) si \\(F \\cap G = \\{0\\}\\). En dimension finie, la <strong>formule de Grassmann</strong> énonce \\(\\dim(F+G) = \\dim F + \\dim G - \\dim(F \\cap G)\\). Un <strong>projecteur</strong> \\(p\\) vérifie \\(p^2 = p\\), et on a alors \\(E = \\ker p \\oplus \\operatorname{Im} p\\) ; une <strong>symétrie</strong> \\(s\\) vérifie \\(s^2 = \\mathrm{Id}_E\\). Une forme linéaire non nulle \\(\\varphi : E \\to \\mathbb{K}\\) a pour noyau un <strong>hyperplan</strong> \\(H = \\ker\\varphi\\), de dimension \\(\\dim E - 1\\).</p>
  `);

  addCourse('matrices', `
    <h3>Trace, changement de base et matrices semblables</h3>
    <p>La <strong>trace</strong> d'une matrice carrée est la somme de ses termes diagonaux. Elle est linéaire et vérifie \\(\\operatorname{Tr}(AB) = \\operatorname{Tr}(BA)\\). Si \\(u \\in \\mathcal{L}(E)\\), \\(\\mathcal{B}, \\mathcal{B}'\\) sont deux bases et \\(P = P_{\\mathcal{B}}^{\\mathcal{B}'}\\) est la matrice de passage, alors \\(M_{\\mathcal{B}'}(u) = P^{-1} M_{\\mathcal{B}}(u) P\\). Deux matrices semblables (\\(B = P^{-1}AP\\)) ont même rang, même déterminant et même trace.</p>
  `);

  addCourse('geometrie_euclidienne', `
    <h3>Orthonormalisation de Gram-Schmidt et isométries orthogonales</h3>
    <p>Toute famille libre \\((e_1,\\dots,e_p)\\) d'un espace euclidien peut être transformée en famille orthonormée \\((u_1,\\dots,u_p)\\) engendrant les mêmes sous-espaces successifs par le procédé de <strong>Gram-Schmidt</strong>. La distance d'un vecteur \\(x\\) à un sous-espace \\(F\\) vaut \\(\\|x - p_F(x)\\|\\), où \\(p_F(x)\\) est le projeté orthogonal de \\(x\\) sur \\(F\\). Une matrice \\(M \\in \\mathcal{M}_n(\\mathbb{R})\\) est orthogonale (\\(M \\in O_n(\\mathbb{R})\\)) si \\(M^T M = I_n\\), ce qui entraîne \\(\\det M = \\pm 1\\). En dimension 2, \\(SO_2(\\mathbb{R})\\) regroupe les rotations et \\(O_2^-(\\mathbb{R})\\) les symétries orthogonales.</p>
  `);

  addCourse('probabilites', `
    <h3>Formules combinatoires, indépendance mutuelle et formule de transfert</h3>
    <p>Formule de Pascal : \\(\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}\\). Formule de Vandermonde : \\(\\sum_{k=0}^p \\binom{m}{k}\\binom{n}{p-k} = \\binom{m+n}{p}\\). L'indépendance deux à deux d'événements n'implique pas l'indépendance mutuelle (qui exige \\(P(\\bigcap_{i\\in I} A_i) = \\prod_{i\\in I} P(A_i)\\) pour toute partie \\(I\\)). La <strong>formule de transfert</strong> donne \\(\\mathbb{E}(g(X)) = \\sum_{x \\in X(\\Omega)} g(x)\\,P(X=x)\\).</p>
  `);

  addCourse('fonctions_deux_variables', `
    <h3>Dérivées partielles d'ordre 2, théorème de Schwarz et extrema</h3>
    <p>Si \\(f\\) est de classe \\(\\mathcal{C}^2\\) sur un ouvert \\(U \\subset \\mathbb{R}^2\\), le <strong>théorème de Schwarz</strong> garantit \\(\\frac{\\partial^2 f}{\\partial x \\partial y} = \\frac{\\partial^2 f}{\\partial y \\partial x}\\). Si \\(f\\) de classe \\(\\mathcal{C}^1\\) admet un extremum local en un point intérieur \\((a,b) \\in U\\), alors nécessairement \\(\\nabla f(a,b) = (0,0)\\) (point critique). Attention : la réciproque est fausse (point selle, comme \\(f(x,y)=x^2-y^2\\) en \\((0,0)\\)). Sur un fermé borné, une fonction continue atteint son maximum et son minimum (soit en un point critique intérieur, soit sur le bord).</p>
  `);

  // 3. Fiches de mémorisation pour fonctions_deux_variables (qui n'en avait pas)
  const f2v = byId.get('fonctions_deux_variables');
  if (f2v) {
    f2v.flashcards = [
      { id: 'c1', front: 'Quelle est la condition nécessaire d’extremum local en un point intérieur pour f de classe C¹ ?', back: 'Son gradient doit être nul en ce point : ∇f(a,b) = (0,0). C’est une condition nécessaire, pas suffisante.' },
      { id: 'c2', front: 'Que dit le théorème de Schwarz pour une fonction de classe C² ?', back: 'Les dérivées partielles croisées d’ordre 2 sont égales : ∂²f/(∂x∂y) = ∂²f/(∂y∂x).' },
      { id: 'c3', front: 'Quelle direction indique le gradient ∇f(a,b) lorsqu’il est non nul ?', back: 'Il est orthogonal à la courbe de niveau passant par (a,b) et dirigé dans le sens de plus forte croissance de f.' },
      { id: 'c4', front: 'Quelle est la règle de la chaîne pour g(t) = f(x(t), y(t)) ?', back: 'g′(t) = ∂ₓf(x(t),y(t))·x′(t) + ∂ᵧf(x(t),y(t))·y′(t).' }
    ];
  }

  // 4. Ajout de QCM ciblés sur les notions manquantes (tous au format EPL/S)
  function addQuestions(chapId, prefix, rows) {
    const ch = byId.get(chapId);
    if (!ch) throw Error('Chapitre absent : ' + chapId);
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

  addQuestions('fonctions_deux_variables', 'prog_f2v', [
    ['Pour \\(f(x,y) = x^3 + 2xy - y^2\\), que vaut \\(\\frac{\\partial f}{\\partial y}(1,2)\\) ?', ['\\(2\\)', '\\(-2\\)', '\\(5\\)', '\\(0\\)'], 1, '\\(\\partial_y f(x,y) = 2x - 2y\\), donc en \\((1,2)\\) on obtient \\(2 - 4 = -2\\).', 1, ['math-two-variables']],
    ['Pour \\(f(x,y) = e^{xy}\\), que vaut \\(\\nabla f(0,3)\\) ?', ['\\((3,0)\\)', '\\((0,3)\\)', '\\((1,0)\\)', '\\((3,1)\\)'], 0, '\\(\\partial_x f = y e^{xy}\\) et \\(\\partial_y f = x e^{xy}\\), donc en \\((0,3)\\) le gradient vaut \\((3,0)\\).', 1, ['math-two-variables']],
    ['Soit \\(f(x,y) = x^2 - y^2\\). Que peut-on dire du point \\((0,0)\\) ?', ['C’est un point critique qui est un minimum local', 'C’est un point critique qui est un maximum local', 'C’est un point critique qui n’est pas un extremum local', 'Le gradient n’y est pas nul'], 2, '\\(\\nabla f(0,0)=(0,0)\\), mais \\(f(x,0)=x^2>0\\) et \\(f(0,y)=-y^2<0\\) : c’est un point selle.', 1, ['math-two-variables']],
    ['Pour \\(f(x,y) = x^2 \\sin y\\) de classe \\(\\mathcal{C}^2\\), que vaut \\(\\frac{\\partial^2 f}{\\partial x \\partial y}(1,0)\\) ?', ['\\(0\\)', '\\(1\\)', '\\(2\\)', '\\(-2\\)'], 2, '\\(\\partial_y f = x^2\\cos y\\), puis \\(\\partial_x(\\partial_y f) = 2x\\cos y\\), qui vaut \\(2\\) en \\((1,0)\\).', 2, ['math-two-variables']],
    ['Si \\(f : \\mathbb{R}^2 \\to \\mathbb{R}\\) admet des dérivées partielles en \\((0,0)\\), quelles affirmations sont toujours vraies ?', ['\\(f\\) est continue en \\((0,0)\\)', '\\(f\\) admet un extremum si \\(\\nabla f(0,0)=0\\)', '\\(f\\) est de classe \\(\\mathcal{C}^1\\)', 'Les dérivées directionnelles selon les axes existent'], 3, 'L’existence des dérivées partielles n’implique ni la continuité, ni le caractère \\(\\mathcal{C}^1\\), et \\(\\nabla f=0\\) n’assure pas un extremum.', 2, ['math-two-variables']],
    ['Soit \\(g(x,y) = \\ln(1 + x^2 + y^2)\\). Quel est le plan tangent à \\(z = g(x,y)\\) en \\((1,0)\\) ?', ['\\(z = \\ln 2 + (x-1)\\)', '\\(z = \\ln 2 + 2(x-1)\\)', '\\(z = \\ln 2 + y\\)', '\\(z = x - 1\\)'], 0, '\\(g(1,0)=\\ln 2\\), \\(\\partial_x g(1,0)=\\frac{2}{2}=1\\), \\(\\partial_y g(1,0)=0\\).', 2, ['math-two-variables']],
    ['Sur le disque fermé \\(D = \\{(x,y)\\in\\mathbb{R}^2 : x^2+y^2 \\le 1\\}\\), quel est le maximum de \\(f(x,y) = x + y\\) ?', ['\\(1\\)', '\\(\\sqrt{2}\\)', '\\(2\\)', '\\(1/\\sqrt{2}\\)'], 1, 'Par Cauchy-Schwarz, \\(|x+y| \\le \\sqrt{2}\\sqrt{x^2+y^2} \\le \\sqrt{2}\\), atteint en \\((1/\\sqrt{2}, 1/\\sqrt{2})\\).', 3, ['math-two-variables']],
    ['Pour \\(f(x,y) = x^2 + y^2 - 2x + 4y\\), quel est l’unique point critique de \\(f\\) et sa nature ?', ['\\((1,-2)\\), minimum global', '\\((-1,2)\\), minimum global', '\\((1,-2)\\), point selle', '\\((2,-4)\\), maximum global'], 0, '\\(f(x,y) = (x-1)^2 + (y+2)^2 - 5 \\ge -5\\), atteint uniquement en \\((1,-2)\\).', 2, ['math-two-variables']]
  ]);

  addQuestions('logique_ensembles', 'prog_log', [
    ['Soit \\(f : E \\to F\\) et \\(A, B \\subset E\\). Quelle inclusion ou égalité est toujours vraie ?', ['\\(f(A \\cap B) = f(A) \\cap f(B)\\)', '\\(f(A \\cap B) \\subset f(A) \\cap f(B)\\)', '\\(f(A \\cup B) \\subsetneq f(A) \\cup f(B)\\)', '\\(f^{-1}(f(A)) = A\\)'], 1, 'On a toujours \\(f(A \\cap B) \\subset f(A) \\cap f(B)\\) et \\(A \\subset f^{-1}(f(A))\\) ; les égalités exigent l’injectivité.', 2, ['math-logic']],
    ['Parmi les relations suivantes sur \\(\\mathbb{Z}\\), lesquelles sont des relations d’équivalence ?', ['\\(x \\mathcal{R} y \\iff x \\le y\\)', '\\(x \\mathcal{R} y \\iff x - y \\in 5\\mathbb{Z}\\)', '\\(x \\mathcal{R} y \\iff x^2 = y^2\\)', '\\(x \\mathcal{R} y \\iff x \\mid y\\)'], [1, 2], 'La congruence modulo 5 et l’égalité des carrés sont réflexives, symétriques et transitives. \\(\\le\\) et la divisibilité ne sont pas symétriques.', 2, ['math-logic']],
    ['La relation de divisibilité sur \\(\\mathbb{N}^*\\) est :', ['Une relation d’ordre total', 'Une relation d’ordre partiel', 'Une relation d’équivalence', 'Symétrique'], 1, 'Elle est réflexive, antisymétrique sur \\(\\mathbb{N}^*\\) et transitive, mais \\(2\\) et \\(3\\) ne sont pas comparables.', 1, ['math-logic']],
    ['Si \\(a, b \\in \\mathbb{Z}\\) vérifient \\(5a + 7b = 1\\), que peut-on en déduire par le théorème de Bézout ?', ['\\(\\mathrm{pgcd}(a,b) = 1\\)', '\\(\\mathrm{pgcd}(5,b) = 1\\)', '\\(a\\) et \\(b\\) sont premiers', '\\(a = 3\\) et \\(b = -2\\)'], [0, 1], '\\(5a+7b=1\\) implique directement \\(\\mathrm{pgcd}(a,b)=1\\) et \\(\\mathrm{pgcd}(5,b)=1\\) (toute combinaison linéaire entière égale à 1 prouve la primalité entre eux des coefficients).', 2, ['math-counting']],
    ['Combien vaut la valuation \\(2\\)-adique \\(v_2(12!)\\) (exposant de \\(2\\) dans \\(12!\\)) ?', ['\\(6\\)', '\\(9\\)', '\\(10\\)', '\\(11\\)'], 2, 'Formule de Legendre : \\(\\lfloor 12/2\\rfloor + \\lfloor 12/4\\rfloor + \\lfloor 12/8\\rfloor = 6 + 3 + 1 = 10\\).', 3, ['math-counting']],
    ['On cherche les entiers \\(x \\in \\mathbb{Z}\\) tels que \\(3x \\equiv 1\\,[7]\\). L’ensemble des solutions est :', ['\\(x \\equiv 5\\,[7]\\)', '\\(x \\equiv 2\\,[7]\\)', '\\(x \\equiv 3\\,[7]\\)', 'Aucune solution'], 0, '\\(3 \\times 5 = 15 \\equiv 1\\,[7]\\), et comme \\(\\mathrm{pgcd}(3,7)=1\\), \\(x \\equiv 5\\,[7]\\) par le lemme de Gauss.', 2, ['math-counting']]
  ]);

  addQuestions('calcul_trigo', 'prog_calc', [
    ['Pour tout réel \\(x\\), quelles propriétés de la partie entière \\(\\lfloor x \\rfloor\\) sont vraies ?', ['\\(\\lfloor x + 1 \\rfloor = \\lfloor x \\rfloor + 1\\)', '\\(\\lfloor -x \\rfloor = -\\lfloor x \\rfloor\\)', '\\(x - 1 < \\lfloor x \\rfloor \\le x\\)', '\\(\\lfloor 2x \\rfloor = 2\\lfloor x \\rfloor\\)'], [0, 2], '\\(\\lfloor -0{,}5 \\rfloor = -1 \\neq -0\\), et \\(\\lfloor 2\\times 0{,}5 \\rfloor = 1 \\neq 0\\). A et C sont toujours vraies.', 2, ['math-algebra']],
    ['L’expression \\(\\cos x + \\sqrt{3}\\sin x\\) peut s’écrire :', ['\\(2\\cos(x - \\pi/3)\\)', '\\(2\\cos(x + \\pi/3)\\)', '\\(2\\sin(x + \\pi/6)\\)', '\\(\\sqrt{2}\\cos(x - \\pi/4)\\)'], [0, 2], '\\(2(\\frac{1}{2}\\cos x + \\frac{\\sqrt{3}}{2}\\sin x) = 2\\cos(x - \\pi/3) = 2\\sin(x + \\pi/6)\\).', 2, ['math-complex']],
    ['Pour \\(a, b, c > 0\\) tels que \\(a + b + c = 1\\), quelle est la valeur minimale de \\(a^2 + b^2 + c^2\\) ?', ['\\(1\\)', '\\(1/2\\)', '\\(1/3\\)', '\\(1/9\\)'], 2, 'Par Cauchy-Schwarz, \\(1 = (a+b+c)^2 \\le 3(a^2+b^2+c^2)\\), atteint pour \\(a=b=c=1/3\\).', 2, ['math-algebra']],
    ['Que vaut \\(\\cos\\frac{\\pi}{12} + \\cos\\frac{5\\pi}{12}\\) ?', ['\\(\\sqrt{6}/2\\)', '\\(\\sqrt{2}/2\\)', '\\(\\sqrt{3}/2\\)', '\\(1\\)'], 0, 'Simpson : \\(2\\cos(\\pi/4)\\cos(\\pi/6) = 2 \\cdot \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{6}}{2}\\).', 2, ['math-complex']],
    ['Pour \\(x, y > 0\\), si \\(xy = 9\\), quelle est la valeur minimale de \\(x + y\\) ?', ['\\(3\\)', '\\(6\\)', '\\(9\\)', '\\(18\\)'], 1, 'AM-GM : \\(x + y \\ge 2\\sqrt{xy} = 6\\), atteint pour \\(x = y = 3\\).', 1, ['math-algebra']]
  ]);

  addQuestions('suites', 'prog_suites', [
    ['Soit \\(A = \\{1 - \\frac{1}{n} : n \\in \\mathbb{N}^*\\}\\). Quelles affirmations sont vraies ?', ['\\(\\inf A = 0\\) et \\(0 \\in A\\)', '\\(\\sup A = 1\\) et \\(1 \\notin A\\)', '\\(A\\) possède un plus grand élément', '\\(A\\) n’est pas bornée'], [0, 1], 'Pour \\(n=1\\), on obtient \\(0\\) (minimum). \\(1\\) est la borne supérieure mais n’est jamais atteint.', 1, ['math-real-sequences']],
    ['Les suites \\(u_n = \\sum_{k=0}^n \\frac{1}{k!}\\) et \\(v_n = u_n + \\frac{1}{n\\cdot n!}\\) (\\(n \\ge 1\\)) sont :', ['Toutes deux croissantes', 'Adjacentes et convergent vers \\(e\\)', 'Divergentes', 'Non bornées'], 1, '\\((u_n)\\) croît, \\(v_n - v_{n-1} < 0\\) donc \\((v_n)\\) décroît, et \\(v_n - u_n \\to 0\\).', 3, ['math-real-sequences']],
    ['Soit \\(u_0 = 1/2\\) et \\(u_{n+1} = u_n^2\\). Quelle est la limite de \\((u_n)\\) ?', ['\\(0\\)', '\\(1/2\\)', '\\(1\\)', '\\(+\\infty\\)'], 0, '\\(u_n = (1/2)^{2^n} \\to 0\\).', 1, ['math-real-sequences']]
  ]);

  addQuestions('fonctions', 'prog_fonctions', [
    ['Que vaut \\(\\arctan(2) + \\arctan(1/2)\\) ?', ['\\(0\\)', '\\(\\pi/4\\)', '\\(\\pi/2\\)', '\\(\\pi\\)'], 2, 'Pour \\(x > 0\\), \\(\\arctan(x) + \\arctan(1/x) = \\pi/2\\).', 1, ['math-analysis-tools']],
    ['Que vaut la dérivée de \\(f(x) = \\operatorname{ch}^2(x) - \\operatorname{sh}^2(x)\\) sur \\(\\mathbb{R}\\) ?', ['\\(2\\operatorname{ch} x\\operatorname{sh} x\\)', '\\(0\\)', '\\(1\\)', '\\(2\\operatorname{sh}(2x)\\)'], 1, 'Pour tout réel \\(x\\), \\(\\operatorname{ch}^2 x - \\operatorname{sh}^2 x = 1\\), donc la dérivée est nulle.', 1, ['math-analysis-tools']],
    ['Par la formule de Leibniz, que vaut la dérivée d’ordre \\(n\\) (\\(n \\ge 2\\)) de \\(h(x) = x^2 e^x\\) ?', ['\\((x^2 + 2nx + n(n-1))e^x\\)', '\\((x^2 + nx + n)e^x\\)', '\\(x^2 e^x\\)', '\\((x^2 + 2x + 2)e^x\\)'], 0, '\\(\\binom{n}{0}x^2 e^x + \\binom{n}{1}(2x)e^x + \\binom{n}{2}(2)e^x = (x^2 + 2nx + n(n-1))e^x\\).', 2, ['math-limits']],
    ['La fonction \\(f(x) = \\sin x\\) vérifie \\(|f\'(x)| \\le 1\\) sur \\(\\mathbb{R}\\). Par l’IAF, pour tous \\(a, b \\in \\mathbb{R}\\) :', ['\\(|\\sin b - \\sin a| \\le |b - a|\\)', '\\(|\\sin b - \\sin a| = |b - a|\\)', '\\(|\\sin b - \\sin a| \\ge |b - a|\\)', '\\(\\sin b \\le \\sin a\\)'], 0, 'L’inégalité des accroissements finis donne directement \\(|\\sin b - \\sin a| \\le 1\\cdot |b - a|\\).', 1, ['math-limits']]
  ]);

  addQuestions('algebre_lineaire', 'prog_al', [
    ['Dans un espace vectoriel \\(E\\) de dimension 5, \\(F\\) et \\(G\\) sont deux sous-espaces de dimension 3. Quelle est la dimension minimale de \\(F \\cap G\\) ?', ['\\(0\\)', '\\(1\\)', '\\(2\\)', '\\(3\\)'], 1, 'Grassmann : \\(\\dim(F\\cap G) = \\dim F + \\dim G - \\dim(F+G) \\ge 3 + 3 - 5 = 1\\).', 2, ['math-vector-spaces']],
    ['Soit \\(p \\in \\mathcal{L}(E)\\) un projecteur (\\(p^2 = p\\)). Quelles affirmations sont vraies ?', ['\\(E = \\ker p \\oplus \\operatorname{Im} p\\)', '\\(\\operatorname{Im} p = \\ker(p - \\mathrm{Id})\\)', '\\(p\\) est toujours bijectif', '\\(\\ker p = \\{0\\}\\)'], [0, 1], 'Tout \\(x\\) s’écrit \\((x - p(x)) + p(x)\\) avec \\(x - p(x) \\in \\ker p\\) et \\(p(x) \\in \\operatorname{Im} p = \\ker(p-\\mathrm{Id})\\).', 2, ['math-vector-spaces']],
    ['Dans \\(\\mathbb{R}^4\\), quelle est la dimension d’un hyperplan \\(H = \\{(x,y,z,t) : x - 2y + z + 3t = 0\\}\\) ?', ['\\(1\\)', '\\(2\\)', '\\(3\\)', '\\(4\\)'], 2, 'C’est le noyau d’une forme linéaire non nulle sur \\(\\mathbb{R}^4\\), donc de dimension \\(4 - 1 = 3\\).', 1, ['math-vector-spaces']]
  ]);

  addQuestions('matrices', 'prog_mat', [
    ['Soient \\(A, B \\in \\mathcal{M}_n(\\mathbb{R})\\) deux matrices semblables. Quelles affirmations sont nécessairement vraies ?', ['Elles ont même déterminant et même trace', 'Elles ont même rang', 'Elles ont les mêmes coefficients diagonaux un à un', 'La matrice de passage est unique'], [0, 1], 'Deux matrices semblables (\\(B = P^{-1}AP\\)) ont même rang, même déterminant et même trace, mais pas forcément les mêmes coefficients diagonaux.', 2, ['math-matrices-determinants']],
    ['Si \\(A \\in \\mathcal{M}_n(\\mathbb{R})\\) est antisymétrique (\\(A^T = -A\\)) avec \\(n\\) impair, que vaut \\(\\det A\\) ?', ['\\(1\\)', '\\(-1\\)', '\\(0\\)', '\\(n\\)'], 2, '\\(\\det(A) = \\det(A^T) = \\det(-A) = (-1)^n \\det(A) = -\\det(A)\\), d’où \\(\\det(A)=0\\).', 2, ['math-matrices-determinants']]
  ]);

  addQuestions('geometrie_euclidienne', 'prog_eucl', [
    ['Soit \\(M \\in O_2(\\mathbb{R})\\) une matrice orthogonale de taille 2 avec \\(\\det M = -1\\). Quelle transformation représente-t-elle ?', ['Une rotation', 'Une symétrie orthogonale (réflexion)', 'Une homothétie', 'Une projection'], 1, 'Dans \\(O_2(\\mathbb{R})\\), \\(\\det M = 1\\) correspond aux rotations (\\(SO_2\\)) et \\(\\det M = -1\\) aux symétries orthogonales.', 2, ['math-euclidean']],
    ['Dans \\(\\mathbb{R}^3\\) muni du produit scalaire usuel, on applique Gram-Schmidt à \\(e_1=(1,1,0)\\) et \\(e_2=(1,0,1)\\). Quel est le vecteur \\(u_2\\) orthogonal à \\(e_1\\) avant normalisation ?', ['\\((1/2, -1/2, 1)\\)', '\\((1, -1, 1)\\)', '\\((0, -1, 1)\\)', '\\((1/2, 1/2, 1)\\)'], 0, '\\(e_2 - \\frac{\\langle e_2, e_1\\rangle}{\\|e_1\\|^2}e_1 = (1,0,1) - \\frac{1}{2}(1,1,0) = (1/2, -1/2, 1)\\).', 2, ['math-euclidean']],
    ['Quelle est la distance du point \\(A(1, 2, 3)\\) au plan \\(P : x + y + z = 0\\) ?', ['\\(6\\)', '\\(2\\sqrt{3}\\)', '\\(\\sqrt{3}\\)', '\\(6/3\\)'], 1, '\\(d(A,P) = \\frac{|1+2+3|}{\\sqrt{1^2+1^2+1^2}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}\\).', 2, ['math-euclidean']]
  ]);

  addQuestions('series', 'prog_series', [
    ['Par comparaison série-intégrale, quel est l’équivalent de \\(H_n = \\sum_{k=1}^n \\frac{1}{k}\\) lorsque \\(n \\to +\\infty\\) ?', ['\\(\\ln n\\)', '\\(\\sqrt{n}\\)', '\\(n\\)', '\\(\\pi^2/6\\)'], 0, '\\(\\ln(n+1) \\le H_n \\le 1 + \\ln n\\), donc \\(H_n \\sim \\ln n\\).', 1, ['math-series']],
    ['Que vaut la somme de la série \\(\\sum_{n=0}^{+\\infty} \\frac{2^n}{n!}\\) ?', ['\\(e\\)', '\\(e^2\\)', '\\(2e\\)', 'Elle diverge'], 1, 'C’est la série exponentielle évaluée en \\(x=2\\), soit \\(e^2\\).', 1, ['math-series']]
  ]);

  addQuestions('complexes', 'prog_cplx', [
    ['Pour \\(z_1, z_2 \\in \\mathbb{C}^*\\), à quelle condition a-t-on égalité dans l’inégalité triangulaire \\(|z_1 + z_2| = |z_1| + |z_2|\\) ?', ['\\(\\arg(z_1) \\equiv \\arg(z_2)\\,[2\\pi]\\)', '\\(|z_1| = |z_2|\\)', '\\(z_1 + z_2 = 0\\)', '\\(\\operatorname{Re}(z_1\\overline{z_2}) = 0\\)'], 0, 'L’égalité a lieu ssi \\(z_2 = \\lambda z_1\\) avec \\(\\lambda > 0\\), soit le même argument modulo \\(2\\pi\\).', 2, ['math-complex']],
    ['En factorisant par l’angle moitié, que vaut \\(1 + e^{i\\theta}\\) pour \\(\\theta \\in \\mathbb{R}\\) ?', ['\\(2\\cos(\\theta/2)\\,e^{i\\theta/2}\\)', '\\(2i\\sin(\\theta/2)\\,e^{i\\theta/2}\\)', '\\(2\\cos(\\theta/2)\\,e^{-i\\theta/2}\\)', '\\(e^{i\\theta/2}\\)'], 0, '\\(1 + e^{i\\theta} = e^{i\\theta/2}(e^{-i\\theta/2}+e^{i\\theta/2}) = 2\\cos(\\theta/2)\\,e^{i\\theta/2}\\).', 1, ['math-complex']],
    ['Quel est l’ensemble des solutions complexes de l’équation \\(e^z = -1\\) ?', ['\\(\\{i(\\pi + 2k\\pi) : k \\in \\mathbb{Z}\\}\\)', '\\(\\{i\\pi\\}\\)', '\\(\\{-1\\}\\)', '\\(\\{2ik\\pi : k \\in \\mathbb{Z}\\}\\)'], 0, '\\(e^{x+iy} = e^x e^{iy} = -1 = e^0 e^{i\\pi}\\), donc \\(x=0\\) et \\(y \\equiv \\pi\\,[2\\pi]\\).', 2, ['math-complex']]
  ]);

  addQuestions('dl', 'prog_dl', [
    ['Par l’inégalité de Taylor-Lagrange appliquée à \\(f(x) = \\sin x\\) à l’ordre 2 en 0 sur \\([0, x]\\) (\\(x>0\\)), l’erreur \\(|\\sin x - x|\\) est majorée par :', ['\\(x^3/6\\)', '\\(x^2/2\\)', '\\(x^3/3\\)', '\\(x^4/24\\)'], 0, '\\(|f^{(3)}(t)| = |{-\\cos t}| \\le 1\\), donc le reste de Taylor-Lagrange à l’ordre 2 est majoré par \\(1 \\cdot \\frac{x^3}{3!} = \\frac{x^3}{6}\\).', 2, ['math-asymptotic']]
  ]);

  addQuestions('integration', 'prog_int', [
    ['Soit \\(G(x) = \\int_x^{x^2} e^{-t^2}\\,dt\\) pour \\(x \\in \\mathbb{R}\\). Que vaut \\(G\'(x)\\) ?', ['\\(2x e^{-x^4} - e^{-x^2}\\)', '\\(e^{-x^4} - e^{-x^2}\\)', '\\(2x e^{-x^2}\\)', '\\(e^{-x^2} - 2x e^{-x^4}\\)'], 0, 'Dérivation d’intégrale à bornes variables : \\(G\'(x) = (x^2)\'f(x^2) - (x)\'f(x) = 2x e^{-x^4} - e^{-x^2}\\).', 2, ['math-integration']]
  ]);

  addQuestions('equadiff', 'prog_eqd', [
    ['On résout \\(x y\' - y = 0\\) sur \\(\\mathbb{R}\\). Quelle est l’allure des solutions globales \\(\\mathcal{C}^1\\) sur \\(\\mathbb{R}\\) ?', ['\\(y(x) = C x\\) avec une unique constante \\(C \\in \\mathbb{R}\\)', '\\(y(x) = C_1 x\\) pour \\(x<0\\) et \\(C_2 x\\) pour \\(x\\ge 0\\) quelconques', '\\(y(x) = C/x\\)', 'Aucune solution non nulle sur \\(\\mathbb{R}\\)'], 0, 'Sur \\(]-\\infty,0[\\) et \\(]0,+\\infty[\\), \\(y = C_{\\pm} x\\). Le raccordement \\(\\mathcal{C}^1\\) en 0 (égalité des dérivées) impose \\(C_- = C_+\\).', 3, ['math-analysis-tools']]
  ]);

  addQuestions('polynomes', 'prog_poly', [
    ['Par la formule de Taylor pour les polynômes, quel est le reste de \\(P(X) = X^4 + 2X^2 + 1\\) dans la division euclidienne par \\((X-1)^2\\) ?', ['\\(8(X-1) + 4\\)', '\\(4(X-1) + 8\\)', '\\(8X - 4\\)', '\\(4X\\)'], [0, 2], 'En \\(a=1\\), \\(P(1)=4\\) et \\(P\'(1) = 4(1)^3 + 4(1) = 8\\), donc le reste vaut \\(P(1) + P\'(1)(X-1) = 4 + 8(X-1) = 8X - 4\\).', 2, ['math-polynomials']],
    ['Combien existe-t-il de polynômes \\(P \\in \\mathbb{R}_2[X]\\) vérifiant \\(P(0)=1\\), \\(P(1)=3\\) et \\(P(2)=7\\) ?', ['Aucun', 'Un unique polynôme (interpolation de Lagrange)', 'Une infinité', 'Deux'], 1, 'Pour 3 points distincts, il existe un unique polynôme de degré \\(\\le 2\\) prenant des valeurs imposées.', 1, ['math-polynomials']]
  ]);

  addQuestions('probabilites', 'prog_prob', [
    ['On lance deux pièces équilibrées indépendantes. Soient \\(A\\) « pile au 1er lancer », \\(B\\) « pile au 2e lancer » et \\(C\\) « les deux lancers donnent le même résultat ». Ces trois événements sont :', ['Mutuellement indépendants', 'Deux à deux indépendants mais pas mutuellement indépendants', 'Incompatibles', 'De probabilité \\(1/4\\) chacun'], 1, '\\(P(A)=P(B)=P(C)=1/2\\) et chaque paire a pour intersection une probabilité \\(1/4\\), mais \\(P(A\\cap B\\cap C)=1/4 \\neq 1/8\\).', 2, ['math-probability']],
    ['Soit \\(X\\) une variable aléatoire prenant les valeurs \\(-1, 0, 1\\) avec probabilités \\(1/4, 1/2, 1/4\\). Par la formule de transfert, que vaut \\(\\mathbb{E}(X^2)\\) ?', ['\\(0\\)', '\\(1/4\\)', '\\(1/2\\)', '\\(1\\)'], 2, '\\(\\mathbb{E}(X^2) = (-1)^2(1/4) + 0^2(1/2) + 1^2(1/4) = 1/2\\).', 1, ['math-probability']]
  ]);
})();
