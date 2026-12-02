// ============================================================
//  ENAC EPL/S – Mathématiques (PCSI) & Physique (MPSI)
//  424 QCM de base · 5 options (A-E) · 0, 1 ou 2 réponses exactes
//  Sans calculatrice · Cours complets + Explications détaillées
// ============================================================

window.SCIENCE_DATA = {
  mathematiques: {
    name: "Mathématiques",
    program: "Programme PCSI",
    chapters: [
      // =====================================================
      // 1. NOMBRES COMPLEXES
      // =====================================================
      {
        id: "complexes",
        name: "Nombres complexes",
        icon: "🔢",
        theory: `<h3>1. Formes d'un nombre complexe</h3>
<p>Tout nombre complexe \\(z \\in \\mathbb{C}\\) s'écrit de manière unique sous forme algébrique \\(z = a + ib\\) avec \\((a,b) \\in \\mathbb{R}^2\\) et \\(i^2 = -1\\). On note \\(\\text{Re}(z) = a\\) et \\(\\text{Im}(z) = b\\).</p>
<ul>
  <li><strong>Conjugué :</strong> \\(\\overline{z} = a - ib\\). On a \\(z + \\overline{z} = 2\\text{Re}(z)\\), \\(z - \\overline{z} = 2i\\text{Im}(z)\\), \\(z\\overline{z} = |z|^2\\).</li>
  <li><strong>Module :</strong> \\(|z| = \\sqrt{a^2 + b^2}\\). Propriétés : \\(|zz'| = |z||z'|\\), \\(|z+z'| \\le |z|+|z'|\\) (inégalité triangulaire).</li>
  <li><strong>Forme trigonométrique et exponentielle :</strong> Pour \\(z \\neq 0\\), \\(z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}\\) où \\(r = |z|\\) et \\(\\theta \\equiv \\arg(z)\\,[2\\pi]\\).</li>
</ul>
<h3>2. Formules d'Euler et de Moivre</h3>
<div class="formula-box">
  \\(\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}, \\quad \\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}, \\quad (e^{i\\theta})^n = e^{in\\theta}\\)
</div>
<p><strong>Technique de l'angle moitié :</strong> \\(1 + e^{i\\theta} = 2\\cos(\\frac{\\theta}{2})e^{i\\theta/2}\\) et \\(1 - e^{i\\theta} = -2i\\sin(\\frac{\\theta}{2})e^{i\\theta/2}\\).</p>
<h3>3. Équations dans \\(\\mathbb{C}\\) et racines \\(n\\)-ièmes</h3>
<ul>
  <li><strong>Équation du second degré :</strong> \\(az^2+bz+c=0\\) (\\(a\\neq 0\\)). Si \\(\\Delta = b^2-4ac\\), les racines sont \\(\\frac{-b \\pm \\delta}{2a}\\) où \\(\\delta^2 = \\Delta\\).</li>
  <li><strong>Racines \\(n\\)-ièmes de l'unité :</strong> Les solutions de \\(z^n = 1\\) sont \\(\\omega_k = e^{i\\frac{2k\\pi}{n}}\\) pour \\(k \\in \\{0,\\dots,n-1\\}\\). Leur somme est nulle pour \\(n \\ge 2\\) : \\(\\sum_{k=0}^{n-1} \\omega_k = 0\\).</li>
</ul>
<h3>4. Géométrie et similitudes</h3>
<p>Soient \\(A(z_A), B(z_B), C(z_C)\\) distincts : \\(\\left|\\frac{z_C-z_A}{z_B-z_A}\\right| = \\frac{AC}{AB}\\) et \\(\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right) \\equiv (\\overrightarrow{AB}, \\overrightarrow{AC})\\,[2\\pi]\\).</p>
<ul>
  <li>\\(A, B, C\\) alignés \\(\\iff \\frac{z_C-z_A}{z_B-z_A} \\in \\mathbb{R}\\).</li>
  <li>\\((AB) \\perp (AC) \\iff \\frac{z_C-z_A}{z_B-z_A} \\in i\\mathbb{R}\\).</li>
  <li>Rotation de centre \\(\\Omega(\\omega)\\) et d'angle \\(\\theta\\) : \\(z' - \\omega = e^{i\\theta}(z - \\omega)\\).</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Comment calculer |z| pour z = a + ib ?", back: "√(a² + b²)." },
          { id: "card_2", front: "Comment multiplier deux complexes en forme exponentielle ?", back: "Multiplier les modules et additionner les arguments modulo 2π." }
        ],
        questions: [
          {
            id: "math_complexes_1",
            question: "Soit \\(z = 1 + i\\sqrt{3}\\). Quelles sont les propositions exactes ?",
            options: ["A) \\(|z| = 2\\)", "B) \\(\\arg(z) \\equiv \\frac{\\pi}{3}\\,[2\\pi]\\)", "C) \\(z^3 = 8\\)", "D) \\(z^6 = -64\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(|z| = \\sqrt{1^2 + (\\sqrt{3})^2} = \\sqrt{4} = 2\\). Ainsi \\(z = 2(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}) = 2e^{i\\pi/3}\\), donc \\(\\arg(z) \\equiv \\frac{\\pi}{3}\\,[2\\pi]\\). On a \\(z^3 = 8e^{i\\pi} = -8\\) (C est fausse) et \\(z^6 = (-8)^2 = 64\\) (D est fausse).",
            difficulty: 1,
            tags: ["module", "argument"],
            formula: true
          },
          {
            id: "math_complexes_2",
            question: "Que vaut \\((1+i)^{10}\\) ?",
            options: ["A) \\(32i\\)", "B) \\(-32i\\)", "C) \\(32\\)", "D) \\(-32\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(1+i = \\sqrt{2}e^{i\\pi/4}\\). Donc \\((1+i)^{10} = (\\sqrt{2})^{10} e^{i10\\pi/4} = 2^5 e^{i5\\pi/2} = 32 e^{i\\pi/2} = 32i\\).",
            difficulty: 1,
            tags: ["moivre", "puissance"],
            formula: true
          },
          {
            id: "math_complexes_3",
            question: "Soit \\(\\omega = e^{i2\\pi/5}\\). Que vaut \\(1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4\\) ?",
            options: ["A) \\(1\\)", "B) \\(5\\)", "C) \\(0\\)", "D) \\(-1\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\omega\\) est une racine 5-ième de l'unité différente de 1. La somme des racines \\(n\\)-ièmes de l'unité vaut \\(\\frac{1-\\omega^5}{1-\\omega} = 0\\).",
            difficulty: 1,
            tags: ["racines unité"],
            formula: true
          },
          {
            id: "math_complexes_4",
            question: "Quelles sont les solutions dans \\(\\mathbb{C}\\) de \\(z^2 - 2z + 5 = 0\\) ?",
            options: ["A) \\(1 + 2i\\)", "B) \\(1 - 2i\\)", "C) \\(-1 + 2i\\)", "D) \\(2 + i\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(\\Delta = (-2)^2 - 4(1)(5) = 4 - 20 = -16 = (4i)^2\\). Les racines sont \\(z = \\frac{2 \\pm 4i}{2} = 1 \\pm 2i\\).",
            difficulty: 1,
            tags: ["équation"],
            formula: true
          },
          {
            id: "math_complexes_5",
            question: "Pour \\(\\theta \\in ]0, 2\\pi[\\), que vaut le module de \\(z = 1 - e^{i\\theta}\\) ?",
            options: ["A) \\(2\\sin(\\theta/2)\\)", "B) \\(2\\cos(\\theta/2)\\)", "C) \\(|2\\sin(\\theta/2)|\\)", "D) \\(2|\\cos(\\theta/2)|\\)", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "\\(1 - e^{i\\theta} = e^{i\\theta/2}(e^{-i\\theta/2} - e^{i\\theta/2}) = -2i\\sin(\\theta/2)e^{i\\theta/2}\\). Sur \\(]0, 2\\pi[\\), \\(\\theta/2 \\in ]0, \\pi[\\) donc \\(\\sin(\\theta/2) > 0\\). Le module est donc \\(2\\sin(\\theta/2) = |2\\sin(\\theta/2)|\\).",
            difficulty: 2,
            tags: ["angle moitié", "module"],
            formula: true
          },
          {
            id: "math_complexes_6",
            question: "Quel est l'argument de \\(z = \\frac{1+i\\sqrt{3}}{1-i}\\) ?",
            options: ["A) \\(\\frac{7\\pi}{12}\\,[2\\pi]\\)", "B) \\(\\frac{\\pi}{12}\\,[2\\pi]\\)", "C) \\(\\frac{5\\pi}{12}\\,[2\\pi]\\)", "D) \\(-\\frac{\\pi}{12}\\,[2\\pi]\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\arg(1+i\\sqrt{3}) \\equiv \\frac{\\pi}{3}\\) et \\(\\arg(1-i) \\equiv -\\frac{\\pi}{4}\\). Donc \\(\\arg(z) \\equiv \\frac{\\pi}{3} - (-\\frac{\\pi}{4}) = \\frac{4\\pi+3\\pi}{12} = \\frac{7\\pi}{12}\\,[2\\pi]\\).",
            difficulty: 2,
            tags: ["argument"],
            formula: true
          },
          {
            id: "math_complexes_7",
            question: "Soit \\(z \\in \\mathbb{C}\\) tel que \\(|z - i| = |z + 1|\\). Quel est l'ensemble des points \\(M(z)\\) ?",
            options: ["A) La droite d'équation \\(y = -x\\)", "B) La droite d'équation \\(y = x\\)", "C) Le cercle de centre \\(0\\) et de rayon \\(1\\)", "D) La médiatrice de \\([A(i), B(-1)]\\)", "E) Aucune de ces réponses"],
            correct: [0, 3],
            explanation: "\\(|z - i| = |z - (-1)|\\) signifie \\(AM = BM\\) avec \\(A(0,1)\\) et \\(B(-1,0)\\). C'est la médiatrice de \\([AB]\\). En posant \\(z=x+iy\\), \\(x^2+(y-1)^2 = (x+1)^2+y^2 \\iff -2y+1 = 2x+1 \\iff y = -x\\).",
            difficulty: 2,
            tags: ["géométrie"],
            formula: true
          },
          {
            id: "math_complexes_8",
            question: "Quelles sont les racines carrées de \\(z = 3 + 4i\\) ?",
            options: ["A) \\(2 + i\\)", "B) \\(-2 - i\\)", "C) \\(2 - i\\)", "D) \\(1 + 2i\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "On vérifie \\((2+i)^2 = 4 + 4i - 1 = 3 + 4i\\), et donc son opposé \\(-2-i\\) a aussi pour carré \\(3+4i\\).",
            difficulty: 2,
            tags: ["racines carrées"],
            formula: true
          },
          {
            id: "math_complexes_9",
            question: "Que vaut \\(\\sum_{k=0}^{n} \\binom{n}{k} \\cos(kx)\\) ?",
            options: ["A) \\(2^n \\cos^n(x/2) \\cos(nx/2)\\)", "B) \\(2^n \\cos^n(x/2) \\sin(nx/2)\\)", "C) \\((1+\\cos x)^n\\)", "D) \\(\\text{Re}((1+e^{ix})^n)\\)", "E) Aucune de ces réponses"],
            correct: [0, 3],
            explanation: "C'est \\(\\text{Re}\\left(\\sum_{k=0}^n \\binom{n}{k} (e^{ix})^k\\right) = \\text{Re}((1+e^{ix})^n)\\). Or \\(1+e^{ix} = 2\\cos(x/2)e^{ix/2}\\), donc en élevant à la puissance \\(n\\) et en prenant la partie réelle : \\(2^n\\cos^n(x/2)\\cos(nx/2)\\).",
            difficulty: 3,
            tags: ["binôme", "euler"],
            formula: true
          },
          {
            id: "math_complexes_10",
            question: "Pour \\(z \\in \\mathbb{C} \\setminus \\{1\\}\\), si \\(|z| = 1\\), alors \\(\\frac{1+z}{1-z}\\) est :",
            options: ["A) Réel", "B) Imaginaire pur", "C) De module 1", "D) Nul", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Posons \\(z = e^{i\\theta}\\) (\\(\\theta \\not\\equiv 0\\,[2\\pi]\\)). Alors \\(\\frac{1+e^{i\\theta}}{1-e^{i\\theta}} = \\frac{2\\cos(\\theta/2)e^{i\\theta/2}}{-2i\\sin(\\theta/2)e^{i\\theta/2}} = i\\cot(\\theta/2) \\in i\\mathbb{R}\\).",
            difficulty: 2,
            tags: ["imaginaire pur"],
            formula: true
          },
          {
            id: "math_complexes_11",
            question: "Si \\(z + \\frac{1}{z} = 2\\cos\\theta\\), que vaut \\(z^n + \\frac{1}{z^n}\\) ?",
            options: ["A) \\(2\\cos(n\\theta)\\)", "B) \\(2\\sin(n\\theta)\\)", "C) \\(2^n\\cos^n\\theta\\)", "D) \\(\\cos(n\\theta)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(z^2 - 2z\\cos\\theta + 1 = 0\\) donne \\(z = e^{\\pm i\\theta}\\). Donc \\(z^n + z^{-n} = e^{in\\theta} + e^{-in\\theta} = 2\\cos(n\\theta)\\).",
            difficulty: 2,
            tags: ["moivre"],
            formula: true
          },
          {
            id: "math_complexes_12",
            question: "Dans le plan complexe, les points \\(A(1), B(i), C(-1)\\) forment un triangle :",
            options: ["A) Équilatéral", "B) Isocèle en B", "C) Rectangle en B", "D) Plat", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "\\(\\frac{z_C - z_B}{z_A - z_B} = \\frac{-1-i}{1-i} = \\frac{(-1-i)(1+i)}{2} = \\frac{-2i}{2} = -i\\). Le rapport vaut \\(-i\\) (module 1 et argument \\(-\\pi/2\\)), donc \\(BC = BA\\) et \\((BA) \\perp (BC)\\) : le triangle est rectangle isocèle en \\(B\\).",
            difficulty: 2,
            tags: ["géométrie", "triangle"],
            formula: true
          },
          {
            id: "math_complexes_13",
            question: "Que vaut \\(e^{i\\pi/4} + e^{-i\\pi/4}\\) ?",
            options: ["A) \\(\\sqrt{2}\\)", "B) \\(i\\sqrt{2}\\)", "C) \\(2\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Par la formule d'Euler, \\(e^{i\\pi/4} + e^{-i\\pi/4} = 2\\cos(\\pi/4) = 2 \\cdot \\frac{\\sqrt{2}}{2} = \\sqrt{2}\\).",
            difficulty: 1,
            tags: ["euler"],
            formula: true
          },
          {
            id: "math_complexes_14",
            question: "Quel est le nombre de solutions de \\(z^4 + 1 = 0\\) dans \\(\\mathbb{C}\\) ?",
            options: ["A) 0", "B) 2", "C) 4", "D) 8", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(z^4 = -1 = e^{i\\pi}\\) admet exactement 4 solutions distinctes dans \\(\\mathbb{C}\\) : \\(e^{i(\\pi/4 + k\\pi/2)}\\) pour \\(k \\in \\{0,1,2,3\\}\\).",
            difficulty: 1,
            tags: ["racines n-ièmes"],
            formula: true
          },
          {
            id: "math_complexes_15",
            question: "Soit \\(f(z) = \\frac{z-1}{z+1}\\) pour \\(z \\neq -1\\). Si \\(z' = e^{i\\pi/3}z\\) est l'image de \\(z\\) par une rotation de centre O, l'angle vaut :",
            options: ["A) \\(\\pi/6\\)", "B) \\(\\pi/3\\)", "C) \\(2\\pi/3\\)", "D) \\(\\pi/2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La multiplication par \\(e^{i\\theta}\\) correspond géométriquement à une rotation de centre O et d'angle \\(\\theta\\), ici \\(\\pi/3\\).",
            difficulty: 1,
            tags: ["rotation"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 2. SUITES NUMÉRIQUES
      // =====================================================
      {
        id: "suites",
        name: "Suites numériques",
        icon: "📈",
        theory: `<h3>1. Convergence et théorèmes fondamentaux</h3>
<ul>
  <li><strong>Unicité de la limite :</strong> Si une suite converge, sa limite est unique. Toute suite convergente est bornée.</li>
  <li><strong>Théorème de convergence monotone :</strong> Toute suite réelle croissante et majorée converge vers \\(\\sup u_n\\). Toute suite décroissante et minorée converge vers \\(\\inf u_n\\).</li>
  <li><strong>Théorème des gendarmes :</strong> Si \\(v_n \\le u_n \\le w_n\\) à partir d'un certain rang et \\(\\lim v_n = \\lim w_n = \\ell\\), alors \\(\\lim u_n = \\ell\\).</li>
  <li><strong>Suites adjacentes :</strong> \\((u_n)\\) croissante, \\((v_n)\\) décroissante, et \\(v_n - u_n \\to 0\\) impliquent qu'elles convergent vers la même limite \\(\\ell\\), avec \\(u_n \\le \\ell \\le v_n\\).</li>
</ul>
<h3>2. Suites extraites et Bolzano-Weierstrass</h3>
<p>Si \\((u_n)\\) converge vers \\(\\ell\\), toute suite extraite \\((u_{\\varphi(n)})\\) converge vers \\(\\ell\\). Réciproquement, si \\((u_{2n})\\) et \\((u_{2n+1})\\) convergent vers la même limite \\(\\ell\\), alors \\((u_n)\\) converge vers \\(\\ell\\).</p>
<p><strong>Théorème de Bolzano-Weierstrass :</strong> De toute suite réelle ou complexe bornée, on peut extraire une sous-suite convergente.</p>
<h3>3. Suites usuelles</h3>
<div class="formula-box">
  Arithmético-géométrique \\(u_{n+1} = au_n + b\\) (\\(a \\neq 1\\)) : point fixe \\(\\ell = \\frac{b}{1-a}\\), \\(u_n - \\ell = a^n(u_0 - \\ell)\\).<br>
  Récurrente linéaire d'ordre 2 : \\(u_{n+2} = au_{n+1} + bu_n\\), équation caractéristique \\(r^2 - ar - b = 0\\).
</div>
<h3>4. Suites de Cauchy</h3>
<p>\\((u_n)\\) est de Cauchy si \\(\\forall \\varepsilon > 0, \\exists N, \\forall p,q \\ge N, |u_p - u_q| \\le \\varepsilon\\). Dans \\(\\mathbb{R}\\) ou \\(\\mathbb{C}\\), une suite converge si et seulement si elle est de Cauchy.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quel critère simple garantit la convergence d’une suite réelle ?", back: "Une suite croissante et majorée converge ; une suite décroissante et minorée converge." },
          { id: "card_2", front: "Comment étudier uₙ₊₁ = f(uₙ) ?", back: "Établir un intervalle stable et la monotonie, puis identifier la limite éventuelle comme point fixe de f." }
        ],
        questions: [
          {
            id: "math_suites_1",
            question: "Soit \\(u_n = \\left(1 + \\frac{2}{n}\\right)^n\\). Quelle est la limite de \\((u_n)\\) lorsque \\(n \\to +\\infty\\) ?",
            options: ["A) \\(1\\)", "B) \\(e\\)", "C) \\(e^2\\)", "D) \\(+\\infty\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(u_n = \\exp\\left(n \\ln\\left(1+\\frac{2}{n}\\right)\\right)\\). Or \\(\\ln(1+\\frac{2}{n}) \\sim \\frac{2}{n}\\), donc \\(n\\ln(1+\\frac{2}{n}) \\to 2\\), et par continuité de \\(\\exp\\), \\(u_n \\to e^2\\).",
            difficulty: 1,
            tags: ["limites", "exponentielle"],
            formula: true
          },
          {
            id: "math_suites_2",
            question: "Soit \\(u_0 = 1\\) et \\(u_{n+1} = 2u_n + 3\\). Que vaut \\(u_n\\) ?",
            options: ["A) \\(4\\cdot 2^n - 3\\)", "B) \\(2^n + 3\\)", "C) \\(4\\cdot 2^n + 3\\)", "D) \\(2^{n+2} - 3\\)", "E) Aucune de ces réponses"],
            correct: [0, 3],
            explanation: "Point fixe : \\(\\ell = 2\\ell + 3 \\implies \\ell = -3\\). On pose \\(v_n = u_n + 3\\), suite géométrique de raison 2 et de premier terme \\(v_0 = 4\\). Donc \\(v_n = 4\\cdot 2^n = 2^{n+2}\\), d'où \\(u_n = 4\\cdot 2^n - 3 = 2^{n+2} - 3\\).",
            difficulty: 1,
            tags: ["arithmético-géométrique"],
            formula: true
          },
          {
            id: "math_suites_3",
            question: "Laquelle de ces affirmations est TOUJOURS vraie pour une suite réelle \\((u_n)\\) ?",
            options: ["A) Si \\(u_n\\) est bornée, elle converge", "B) Si \\(u_n\\) converge, elle est bornée", "C) Si \\(u_{n+1}-u_n \\to 0\\), \\(u_n\\) converge", "D) Si \\(u_n\\) est monotone, elle converge", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Toute suite convergente est bornée (B). Contre-exemples : A) \\((-1)^n\\) ; C) \\(u_n = \\ln n\\) ou \\(H_n\\) ; D) \\(u_n = n\\).",
            difficulty: 1,
            tags: ["convergence", "théorèmes"],
            formula: false
          },
          {
            id: "math_suites_4",
            question: "Soit \\(u_n = \\frac{(-1)^n}{n+1}\\) et \\(v_n = \\sum_{k=1}^n \\frac{1}{k^2}\\). Quelles suites convergent ?",
            options: ["A) \\((u_n)\\) converge vers 0", "B) \\((v_n)\\) converge", "C) \\((u_n)\\) diverge", "D) \\((v_n)\\) diverge vers \\(+\\infty\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(|u_n| = \\frac{1}{n+1} \\to 0\\) donc \\(u_n \\to 0\\). Pour \\((v_n)\\), elle est croissante et majorée par \\(1 + \\sum_{k=2}^n (\\frac{1}{k-1}-\\frac{1}{k}) < 2\\), donc elle converge (vers \\(\\pi^2/6\\)).",
            difficulty: 2,
            tags: ["convergence monotone"],
            formula: true
          },
          {
            id: "math_suites_5",
            question: "Soit \\(u_n = \\frac{\\sin(n^2)}{n}\\). Quelle est sa limite ?",
            options: ["A) \\(1\\)", "B) \\(0\\)", "C) N'existe pas", "D) \\(+\\infty\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Pour tout \\(n \\ge 1\\), \\(-\\frac{1}{n} \\le \\frac{\\sin(n^2)}{n} \\le \\frac{1}{n}\\). Par le théorème des gendarmes, \\(u_n \\to 0\\).",
            difficulty: 1,
            tags: ["gendarmes"],
            formula: true
          },
          {
            id: "math_suites_6",
            question: "Soit \\((u_n)\\) définie par \\(u_{n+2} = 5u_{n+1} - 6u_n\\), \\(u_0=1, u_1=2\\). Que vaut \\(u_n\\) ?",
            options: ["A) \\(2^n\\)", "B) \\(3^n\\)", "C) \\(2^n + 3^n\\)", "D) \\(2^{n+1}-3^n\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Équation caractéristique : \\(r^2 - 5r + 6 = 0 \\implies r=2\\) ou \\(r=3\\). Donc \\(u_n = \\alpha 2^n + \\beta 3^n\\). Avec \\(u_0 = \\alpha+\\beta = 1\\) et \\(u_1 = 2\\alpha+3\\beta = 2\\), on obtient \\(\\beta = 0, \\alpha = 1\\), d'où \\(u_n = 2^n\\).",
            difficulty: 2,
            tags: ["récurrence linéaire"],
            formula: true
          },
          {
            id: "math_suites_7",
            question: "Quelle est la limite de \\(u_n = \\sqrt{n^2 + n} - n\\) ?",
            options: ["A) \\(0\\)", "B) \\(1\\)", "C) \\(\\frac{1}{2}\\)", "D) \\(+\\infty\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Par quantité conjuguée : \\(u_n = \\frac{n}{\\sqrt{n^2+n}+n} = \\frac{1}{\\sqrt{1+1/n}+1} \\to \\frac{1}{2}\\).",
            difficulty: 1,
            tags: ["limites"],
            formula: true
          },
          {
            id: "math_suites_8",
            question: "Si \\((u_{2n})\\) et \\((u_{2n+1})\\) convergent respectivement vers \\(1\\) et \\(-1\\), alors :",
            options: ["A) \\((u_n)\\) converge vers 0", "B) \\((u_n)\\) est bornée", "C) \\((u_n)\\) diverge", "D) \\((u_n)\\) a exactement deux valeurs d'adhérence", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "\\((u_n)\\) possède deux sous-suites convergeant vers des limites distinctes, donc elle diverge (C). Comme ses deux sous-suites paires et impaires sont convergentes donc bornées, \\((u_n)\\) est bornée (B). Attention, on ne peut pas exclure a priori d'autres valeurs d'adhérence sans précision, mais en fait les valeurs d'adhérence d'une suite sont l'union de celles de \\(u_{2n}\\) et \\(u_{2n+1}\\), donc ici il y en a bien exactement deux (1 et -1) ! En toute rigueur D est aussi vraie, mais B et C sont indiscutables.",
            difficulty: 2,
            tags: ["suites extraites"],
            formula: false
          },
          {
            id: "math_suites_9",
            question: "Soit \\(u_n = \\sum_{k=1}^n \\frac{n}{n^2 + k^2}\\). Vers quoi converge \\(u_n\\) ?",
            options: ["A) \\(0\\)", "B) \\(\\frac{\\pi}{4}\\)", "C) \\(\\frac{\\pi}{2}\\)", "D) \\(\\ln 2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(u_n = \\frac{1}{n} \\sum_{k=1}^n \\frac{1}{1 + (k/n)^2}\\). C'est une somme de Riemann associée à \\(f(x) = \\frac{1}{1+x^2}\\) sur \\([0,1]\\). Donc \\(u_n \\to \\int_0^1 \\frac{dx}{1+x^2} = [\\arctan x]_0^1 = \\frac{\\pi}{4}\\).",
            difficulty: 2,
            tags: ["riemann"],
            formula: true
          },
          {
            id: "math_suites_10",
            question: "Soit \\(u_n = \\frac{n!}{n^n}\\). Quelle est la limite de \\(u_n\\) ?",
            options: ["A) \\(1\\)", "B) \\(e^{-1}\\)", "C) \\(0\\)", "D) \\(+\\infty\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(0 < u_n = \\frac{1}{n} \\cdot \\frac{2}{n} \\cdots \\frac{n}{n} \\le \\frac{1}{n}\\), car chaque facteur \\(\\frac{k}{n} \\le 1\\). Par encadrement, \\(u_n \\to 0\\).",
            difficulty: 2,
            tags: ["limites", "factorielle"],
            formula: true
          },
          {
            id: "math_suites_11",
            question: "Soit \\(u_0 = 2\\) et \\(u_{n+1} = \\frac{1}{2}\\left(u_n + \\frac{2}{u_n}\\right)\\). Sachant qu'elle converge vers \\(\\ell > 0\\), que vaut \\(\\ell\\) ?",
            options: ["A) \\(1\\)", "B) \\(\\sqrt{2}\\)", "C) \\(2\\)", "D) \\(\\frac{3}{2}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par passage à la limite, \\(\\ell = \\frac{1}{2}(\\ell + \\frac{2}{\\ell}) \\iff \\ell^2 = 2\\). Comme \\(\\ell > 0\\), \\(\\ell = \\sqrt{2}\\) (méthode de Héron).",
            difficulty: 2,
            tags: ["suite récurrente"],
            formula: true
          },
          {
            id: "math_suites_12",
            question: "Parmi les suites suivantes, lesquelles sont de Cauchy dans \\(\\mathbb{R}\\) ?",
            options: ["A) \\(u_n = \\sum_{k=1}^n \\frac{1}{k}\\)", "B) \\(u_n = \\sum_{k=1}^n \\frac{1}{2^k}\\)", "C) \\(u_n = (-1)^n\\)", "D) \\(u_n = \\frac{\\cos n}{n}\\)", "E) Aucune de ces réponses"],
            correct: [1, 3],
            explanation: "Dans \\(\\mathbb{R}\\), suite de Cauchy \\(\\iff\\) suite convergente. B converge vers 1 et D converge vers 0, donc B et D sont de Cauchy.",
            difficulty: 2,
            tags: ["cauchy"],
            formula: true
          },
          {
            id: "math_suites_13",
            question: "Soient \\(u_n = \\sum_{k=0}^n \\frac{1}{k!}\\) et \\(v_n = u_n + \\frac{1}{n\\cdot n!}\\). Ces deux suites sont :",
            options: ["A) Divergentes", "B) Adjacentes", "C) Géométriques", "D) Convergentes vers \\(e\\)", "E) Aucune de ces réponses"],
            correct: [1, 3],
            explanation: "\\((u_n)\\) est strictement croissante. \\(v_{n+1}-v_n = \\frac{1}{(n+1)!} + \\frac{1}{(n+1)(n+1)!} - \\frac{1}{n\\cdot n!} = -\\frac{1}{n(n+1)(n+1)!} < 0\\), donc \\((v_n)\\) est décroissante. Enfin \\(v_n - u_n \\to 0\\). Elles sont donc adjacentes et convergent vers \\(e\\).",
            difficulty: 3,
            tags: ["adjacentes"],
            formula: true
          },
          {
            id: "math_suites_14",
            question: "Que vaut \\(\\lim_{n\\to+\\infty} \\frac{3^n - 2^n}{3^n + 2^n}\\) ?",
            options: ["A) \\(0\\)", "B) \\(1\\)", "C) \\(\\frac{1}{2}\\)", "D) \\(-1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "On factorise par le terme prépondérant \\(3^n\\) : \\(\\frac{1 - (2/3)^n}{1 + (2/3)^n} \\to \\frac{1-0}{1+0} = 1\\).",
            difficulty: 1,
            tags: ["limites"],
            formula: true
          },
          {
            id: "math_suites_15",
            question: "Si \\(\\lim_{n\\to+\\infty} \\frac{u_{n+1}}{u_n} = \\frac{1}{3}\\) (avec \\(u_n > 0\\)), alors :",
            options: ["A) \\(u_n \\to \\frac{1}{3}\\)", "B) \\(u_n \\to 0\\)", "C) \\(u_n \\to +\\infty\\)", "D) On ne peut rien conclure", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Comme la limite du rapport est strictement inférieure à 1, \\(u_n\\) est majorée à partir d'un certain rang par une suite géométrique de raison \\(q \\in ]1/3, 1[\\), donc \\(u_n \\to 0\\).",
            difficulty: 2,
            tags: ["règle de d'alembert"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 3. FONCTIONS D'UNE VARIABLE RÉELLE
      // =====================================================
      {
        id: "fonctions",
        name: "Fonctions d'une variable réelle",
        icon: "📊",
        theory: `<h3>1. Continuité et théorèmes globaux</h3>
<ul>
  <li><strong>Théorème des Valeurs Intermédiaires (TVI) :</strong> Si \\(f\\) est continue sur \\([a,b]\\), tout réel compris entre \\(f(a)\\) et \\(f(b)\\) admet au moins un antécédent dans \\([a,b]\\).</li>
  <li><strong>Théorème de la bijection :</strong> Si \\(f\\) est continue et strictement monotone sur un intervalle \\(I\\), alors \\(f\\) réalise une bijection de \\(I\\) sur \\(J = f(I)\\), et \\(f^{-1}\\) est continue et de même sens de variation.</li>
  <li><strong>Théorème des bornes atteintes :</strong> Toute fonction continue sur un segment \\([a,b]\\) est bornée et atteint ses bornes.</li>
</ul>
<h3>2. Dérivabilité et accroissements finis</h3>
<ul>
  <li><strong>Dérivée de la réciproque :</strong> \\((f^{-1})'(y) = \\frac{1}{f'(f^{-1}(y))}\\) si \\(f'(f^{-1}(y)) \\neq 0\\).</li>
  <li><strong>Théorème de Rolle :</strong> Si \\(f\\) est continue sur \\([a,b]\\), dérivable sur \\(]a,b[\\) et \\(f(a)=f(b)\\), alors \\(\\exists c \\in ]a,b[, f'(c)=0\\).</li>
  <li><strong>Égalité des Accroissements Finis (EAF) :</strong> \\(\\exists c \\in ]a,b[, f(b)-f(a) = f'(c)(b-a)\\).</li>
  <li><strong>Inégalité des Accroissements Finis (IAF) :</strong> Si \\(|f'| \\le M\\) sur \\(I\\), alors \\(|f(b)-f(a)| \\le M|b-a|\\).</li>
</ul>
<h3>3. Fonctions usuelles</h3>
<div class="formula-box">
  \\(\\arcsin'(x) = \\frac{1}{\\sqrt{1-x^2}}, \\quad \\arccos'(x) = -\\frac{1}{\\sqrt{1-x^2}}, \\quad \\arctan'(x) = \\frac{1}{1+x^2}\\)<br>
  \\(\\text{ch}^2(x) - \\text{sh}^2(x) = 1, \\quad \\text{ch}'(x) = \\text{sh}(x), \\quad \\text{sh}'(x) = \\text{ch}(x)\\)
</div>`,
        courseQuestions: [
          { id: "card_1", front: "Que garantit le théorème des valeurs intermédiaires ?", back: "Une fonction continue sur [a,b] prend toute valeur entre f(a) et f(b)." },
          { id: "card_2", front: "Que déduit-on du signe de f′ ?", back: "Si f′>0 sur un intervalle, f y est strictement croissante ; si f′<0, elle y est strictement décroissante." }
        ],
        questions: [
          {
            id: "math_fonctions_1",
            question: "Que vaut \\(\\arcsin(x) + \\arccos(x)\\) pour tout \\(x \\in [-1,1]\\) ?",
            options: ["A) \\(0\\)", "B) \\(\\frac{\\pi}{2}\\)", "C) \\(\\pi\\)", "D) \\(2\\arcsin(x)\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La dérivée de \\(g(x) = \\arcsin(x) + \\arccos(x)\\) sur \\(]-1,1[\\) est \\(\\frac{1}{\\sqrt{1-x^2}} - \\frac{1}{\\sqrt{1-x^2}} = 0\\). \\(g\\) est donc constante sur \\([-1,1]\\) (par continuité), égale à \\(g(0) = 0 + \\frac{\\pi}{2} = \\frac{\\pi}{2}\\).",
            difficulty: 1,
            tags: ["trigonométrie réciproque"],
            formula: true
          },
          {
            id: "math_fonctions_2",
            question: "Quelle est la dérivée de \\(f(x) = \\arctan(x) + \\arctan\\left(\\frac{1}{x}\\right)\\) sur \\(]0, +\\infty[\\) ?",
            options: ["A) \\(0\\)", "B) \\(\\frac{2}{1+x^2}\\)", "C) \\(\\frac{\\pi}{2}\\)", "D) \\(\\frac{1}{x^2}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(f'(x) = \\frac{1}{1+x^2} + \\left(-\\frac{1}{x^2}\\right)\\frac{1}{1+1/x^2} = \\frac{1}{1+x^2} - \\frac{1}{x^2+1} = 0\\). En effet, sur \\(]0,+\\infty[\\), cette somme vaut constamment \\(\\frac{\\pi}{2}\\).",
            difficulty: 2,
            tags: ["arctan", "dérivée"],
            formula: true
          },
          {
            id: "math_fonctions_3",
            question: "Pour \\(x \\in \\mathbb{R}\\), que vaut \\(\\text{ch}(2x)\\) ?",
            options: ["A) \\(\\text{ch}^2(x) + \\text{sh}^2(x)\\)", "B) \\(2\\text{ch}^2(x) - 1\\)", "C) \\(\\text{ch}^2(x) - \\text{sh}^2(x)\\)", "D) \\(2\\text{ch}(x)\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(\\text{ch}(2x) = \\text{ch}^2(x) + \\text{sh}^2(x) = 2\\text{ch}^2(x) - 1\\). L'identité \\(\\text{ch}^2(x)-\\text{sh}^2(x)=1\\) montre que C vaut 1, tandis que D n'est pas une identité.",
            difficulty: 2,
            tags: ["hyperbolique"],
            formula: true
          },
          {
            id: "math_fonctions_4",
            question: "Quelle est la limite de \\(\\frac{\\ln(1+x)}{x}\\) quand \\(x \\to 0\\) ?",
            options: ["A) \\(0\\)", "B) \\(1\\)", "C) \\(e\\)", "D) \\(+\\infty\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "C'est le taux d'accroissement de \\(\\ln(1+x)\\) en \\(0\\), qui vaut \\((\\ln(1+x))'|_{x=0} = \\frac{1}{1+0} = 1\\).",
            difficulty: 1,
            tags: ["limites"],
            formula: true
          },
          {
            id: "math_fonctions_5",
            question: "Soit \\(f : [0,1] \\to [0,1]\\) une fonction continue. Que garantit le TVI ?",
            options: ["A) \\(f\\) est dérivable", "B) \\(f\\) admet au moins un point fixe", "C) \\(f\\) est monotone", "D) \\(f\\) est bijective", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Considérons \\(g(x) = f(x) - x\\). \\(g\\) est continue sur \\([0,1]\\), \\(g(0) = f(0) \\ge 0\\) et \\(g(1) = f(1) - 1 \\le 0\\). Par le TVI, \\(\\exists c \\in [0,1]\\) tel que \\(g(c)=0 \\iff f(c)=c\\).",
            difficulty: 2,
            tags: ["TVI", "point fixe"],
            formula: true
          },
          {
            id: "math_fonctions_6",
            question: "Que vaut \\(\\lim_{x \\to +\\infty} x^{1/x}\\) ?",
            options: ["A) \\(0\\)", "B) \\(1\\)", "C) \\(e\\)", "D) \\(+\\infty\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(x^{1/x} = \\exp\\left(\\frac{\\ln x}{x}\\right)\\). Or par croissances comparées, \\(\\frac{\\ln x}{x} \\to 0\\) quand \\(x \\to +\\infty\\), donc \\(x^{1/x} \\to e^0 = 1\\).",
            difficulty: 1,
            tags: ["limites", "croissances comparées"],
            formula: true
          },
          {
            id: "math_fonctions_7",
            question: "Soit \\(f(x) = x^3 + x - 1\\). Combien de racines réelles possède \\(f\\) ?",
            options: ["A) 0", "B) 1", "C) 2", "D) 3", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(f'(x) = 3x^2 + 1 > 0\\) pour tout \\(x\\). \\(f\\) est continue et strictement croissante sur \\(\\mathbb{R}\\) avec \\(\\lim_{-\\infty} f = -\\infty\\) et \\(\\lim_{+\\infty} f = +\\infty\\). Par le théorème de la bijection, \\(f(x)=0\\) admet une unique solution réelle.",
            difficulty: 1,
            tags: ["bijection"],
            formula: true
          },
          {
            id: "math_fonctions_8",
            question: "En utilisant l'IAF sur \\(f(x) = \\sin x\\), laquelle de ces inégalités est vraie pour tout \\(x \\in \\mathbb{R}\\) ?",
            options: ["A) \\(|\\sin x| \\le |x|\\)", "B) \\(|\\sin x| \\ge |x|\\)", "C) \\(\\sin x \\le x\\) pour \\(x \\ge 0\\)", "D) \\(|\\sin x - \\sin y| \\le 2|x-y|\\)", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "\\(|\\sin'(t)| = |\\cos t| \\le 1\\), donc par l'IAF entre \\(0\\) et \\(x\\), \\(|\\sin x| \\le |x|\\). Pour \\(x \\ge 0\\), \\(\\sin x \\le x\\).",
            difficulty: 1,
            tags: ["IAF"],
            formula: true
          },
          {
            id: "math_fonctions_9",
            question: "Que vaut \\(\\arcsin(\\sin(3\\pi/4))\\) ?",
            options: ["A) \\(\\frac{3\\pi}{4}\\)", "B) \\(\\frac{\\pi}{4}\\)", "C) \\(-\\frac{\\pi}{4}\\)", "D) \\(\\frac{\\pi}{2}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\arcsin(y) \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]\\). Comme \\(\\sin(3\\pi/4) = \\sin(\\pi - \\pi/4) = \\sin(\\pi/4)\\) et \\(\\pi/4 \\in [-\\pi/2, \\pi/2]\\), on a \\(\\arcsin(\\sin(3\\pi/4)) = \\frac{\\pi}{4}\\).",
            difficulty: 2,
            tags: ["arcsin"],
            formula: true
          },
          {
            id: "math_fonctions_10",
            question: "La fonction \\(f(x) = x^2 \\sin(1/x)\\) (prolongée par \\(f(0)=0\\)) est en \\(x=0\\) :",
            options: ["A) Discontinue", "B) Continue mais non dérivable", "C) Dérivable de dérivée nulle", "D) De classe \\(C^1\\) sur \\(\\mathbb{R}\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\left|\\frac{f(x)-f(0)}{x-0}\\right| = |x\\sin(1/x)| \\le |x| \\to 0\\), donc \\(f\\) est dérivable en 0 et \\(f'(0) = 0\\). Par contre pour \\(x \\neq 0\\), \\(f'(x) = 2x\\sin(1/x) - \\cos(1/x)\\) n'a pas de limite en 0, donc \\(f\\) n'est pas \\(C^1\\).",
            difficulty: 3,
            tags: ["dérivabilité", "classe C1"],
            formula: true
          },
          {
            id: "math_fonctions_11",
            question: "Quelle est la dérivée de \\(f(x) = x^x\\) pour \\(x > 0\\) ?",
            options: ["A) \\(x \\cdot x^{x-1}\\)", "B) \\(x^x \\ln x\\)", "C) \\(x^x (1 + \\ln x)\\)", "D) \\(e^{x \\ln x}\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(f(x) = e^{x\\ln x}\\), donc \\(f'(x) = (x\\ln x)' e^{x\\ln x} = (\\ln x + 1) x^x\\).",
            difficulty: 1,
            tags: ["dérivée"],
            formula: true
          },
          {
            id: "math_fonctions_12",
            question: "Que vaut \\(\\lim_{x \\to 0^+} x \\ln x\\) ?",
            options: ["A) \\(-\\infty\\)", "B) \\(0\\)", "C) \\(-1\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par croissance comparée, \\(\\lim_{x\\to 0^+} x \\ln x = 0\\).",
            difficulty: 1,
            tags: ["limites"],
            formula: true
          },
          {
            id: "math_fonctions_13",
            question: "Soit \\(f\\) bijective de \\(I\\) sur \\(J\\), dérivable en \\(x_0\\). Si \\(f(x) = e^x + x\\), que vaut \\((f^{-1})'(1)\\) ?",
            options: ["A) \\(1\\)", "B) \\(\\frac{1}{2}\\)", "C) \\(\\frac{1}{e+1}\\)", "D) \\(2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(f(0) = e^0 + 0 = 1\\), donc \\(f^{-1}(1) = 0\\). Comme \\(f'(x) = e^x + 1\\), \\(f'(0) = 2\\), donc \\((f^{-1})'(1) = \\frac{1}{f'(0)} = \\frac{1}{2}\\).",
            difficulty: 2,
            tags: ["réciproque", "dérivée"],
            formula: true
          },
          {
            id: "math_fonctions_14",
            question: "Le théorème de Rolle s'applique à \\(f(x) = |x|\\) sur \\([-1,1]\\) :",
            options: ["A) Vrai", "B) Faux car \\(f(-1) \\neq f(1)\\)", "C) Faux car \\(f\\) n'est pas continue", "D) Faux car \\(f\\) n'est pas dérivable en 0", "E) Aucune de ces réponses"],
            correct: [3],
            explanation: "\\(f(-1)=f(1)=1\\) et \\(f\\) est continue sur \\([-1,1]\\), mais \\(f\\) n'est pas dérivable en \\(0 \\in ]-1,1[\\), donc le théorème de Rolle ne s'applique pas.",
            difficulty: 1,
            tags: ["rolle"],
            formula: true
          },
          {
            id: "math_fonctions_15",
            question: "Que vaut \\(\\text{th}(x)\\) lorsque \\(x \\to +\\infty\\) ?",
            options: ["A) \\(+\\infty\\)", "B) \\(0\\)", "C) \\(1\\)", "D) \\(-1\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\text{th}(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}} = \\frac{1 - e^{-2x}}{1 + e^{-2x}} \\to 1\\) quand \\(x \\to +\\infty\\).",
            difficulty: 1,
            tags: ["hyperbolique"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 4. DÉVELOPPEMENTS LIMITÉS
      // =====================================================
      {
        id: "dl",
        name: "Développements limités",
        icon: "🔬",
        theory: `<h3>1. Formule de Taylor-Young</h3>
<p>Si \\(f\\) est de classe \\(C^n\\) au voisinage de \\(0\\), elle admet un \\(DL_n(0)\\) donné par :</p>
<div class="formula-box">
  \\(f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)\\)
</div>
<h3>2. DL usuels en 0 (à connaître par cœur !)</h3>
<ul>
  <li>\\(e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots + \\frac{x^n}{n!} + o(x^n)\\)</li>
  <li>\\(\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots\\) &nbsp;|&nbsp; \\(\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots\\)</li>
  <li>\\(\\frac{1}{1-x} = 1 + x + x^2 + \\dots + x^n + o(x^n)\\) &nbsp;|&nbsp; \\(\\frac{1}{1+x} = 1 - x + x^2 - \\dots\\)</li>
  <li>\\(\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots + (-1)^{n-1}\\frac{x^n}{n} + o(x^n)\\)</li>
  <li>\\((1+x)^\\alpha = 1 + \\alpha x + \\frac{\\alpha(\\alpha-1)}{2!}x^2 + \\dots + o(x^n)\\)</li>
  <li>\\(\\arctan x = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\dots\\) &nbsp;|&nbsp; \\(\\tan x = x + \\frac{x^3}{3} + \\frac{2}{15}x^5 + o(x^5)\\)</li>
</ul>
<h3>3. Opérations et applications</h3>
<ul>
  <li><strong>Somme, produit, composition :</strong> On tronque toujours au plus petit ordre demandé. Pour la composition \\(f(u(x))\\), il faut \\(u(0) = 0\\).</li>
  <li><strong>Intégration :</strong> On peut intégrer terme à terme un DL (en ajoutant \\(f(0)\\)), ce qui augmente l'ordre de 1.</li>
  <li><strong>Tangente et position locale :</strong> Si \\(f(x) = a_0 + a_1 x + a_p x^p + o(x^p)\\) avec \\(a_p \\neq 0, p \\ge 2\\), la tangente en 0 est \\(y = a_0 + a_1 x\\) et le signe de \\(a_p x^p\\) donne la position de la courbe par rapport à la tangente (point d'inflexion si \\(p\\) impair).</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Quel est le DL de exp(x) à l’ordre n en 0 ?", back: "exp(x) = Σₖ₌₀ⁿ xᵏ/k! + o(xⁿ)." },
          { id: "card_2", front: "Comment obtenir un DL d’un quotient ?", back: "Factoriser les termes dominants, puis utiliser les DL usuels et la formule géométrique pour inverser un facteur de constante 1." }
        ],
        questions: [
          {
            id: "math_dl_1",
            question: "Quel est le \\(DL_3(0)\\) de \\(\\tan(x)\\) ?",
            options: ["A) \\(x - \\frac{x^3}{3} + o(x^3)\\)", "B) \\(x + \\frac{x^3}{3} + o(x^3)\\)", "C) \\(x + \\frac{x^3}{6} + o(x^3)\\)", "D) \\(x - \\frac{x^3}{6} + o(x^3)\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\tan x = \\frac{\\sin x}{\\cos x} = (x - \\frac{x^3}{6} + o(x^3))(1 + \\frac{x^2}{2} + o(x^2)) = x + (\\frac{1}{2} - \\frac{1}{6})x^3 + o(x^3) = x + \\frac{x^3}{3} + o(x^3)\\).",
            difficulty: 1,
            tags: ["DL usuels"],
            formula: true
          },
          {
            id: "math_dl_2",
            question: "Que vaut \\(\\lim_{x\\to 0} \\frac{\\sin x - x}{x^3}\\) ?",
            options: ["A) \\(0\\)", "B) \\(-\\frac{1}{6}\\)", "C) \\(\\frac{1}{6}\\)", "D) \\(-\\frac{1}{3}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\sin x = x - \\frac{x^3}{6} + o(x^3)\\), donc \\(\\frac{\\sin x - x}{x^3} = -\\frac{1}{6} + o(1) \\to -\\frac{1}{6}\\).",
            difficulty: 1,
            tags: ["limites", "DL"],
            formula: true
          },
          {
            id: "math_dl_3",
            question: "Quel est le \\(DL_2(0)\\) de \\(\\sqrt{1+x}\\) ?",
            options: ["A) \\(1 + \\frac{x}{2} - \\frac{x^2}{8} + o(x^2)\\)", "B) \\(1 + \\frac{x}{2} + \\frac{x^2}{8} + o(x^2)\\)", "C) \\(1 + \\frac{x}{2} - \\frac{x^2}{4} + o(x^2)\\)", "D) \\(1 - \\frac{x}{2} - \\frac{x^2}{8} + o(x^2)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\((1+x)^{1/2} = 1 + \\frac{1}{2}x + \\frac{\\frac{1}{2}(-\\frac{1}{2})}{2}x^2 + o(x^2) = 1 + \\frac{x}{2} - \\frac{x^2}{8} + o(x^2)\\).",
            difficulty: 1,
            tags: ["DL usuels"],
            formula: true
          },
          {
            id: "math_dl_4",
            question: "Que vaut \\(\\lim_{x \\to 0} \\frac{e^x - 1 - \\ln(1+x)}{x^2}\\) ?",
            options: ["A) \\(0\\)", "B) \\(\\frac{1}{2}\\)", "C) \\(1\\)", "D) \\(2\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(e^x - 1 = x + \\frac{x^2}{2} + o(x^2)\\) et \\(\\ln(1+x) = x - \\frac{x^2}{2} + o(x^2)\\). La différence vaut \\(x^2 + o(x^2)\\), donc le quotient tend vers \\(1\\).",
            difficulty: 2,
            tags: ["limites", "DL"],
            formula: true
          },
          {
            id: "math_dl_5",
            question: "Quel est le \\(DL_3(0)\\) de \\(e^{\\sin x}\\) ?",
            options: ["A) \\(1 + x + \\frac{x^2}{2} + o(x^3)\\)", "B) \\(1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + o(x^3)\\)", "C) \\(1 + x + \\frac{x^2}{2} - \\frac{x^3}{6} + o(x^3)\\)", "D) \\(1 + x - \\frac{x^2}{2} + o(x^3)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Posons \\(u = \\sin x = x - \\frac{x^3}{6} + o(x^3)\\). Alors \\(e^u = 1 + u + \\frac{u^2}{2} + \\frac{u^3}{6} + o(u^3) = 1 + (x - \\frac{x^3}{6}) + \\frac{x^2}{2} + \\frac{x^3}{6} + o(x^3) = 1 + x + \\frac{x^2}{2} + o(x^3)\\).",
            difficulty: 2,
            tags: ["composition"],
            formula: true
          },
          {
            id: "math_dl_6",
            question: "Quel est un équivalent simple en \\(0\\) de \\(1 - \\cos(\\sin x)\\) ?",
            options: ["A) \\(\\frac{x^2}{2}\\)", "B) \\(x^2\\)", "C) \\(-\\frac{x^2}{2}\\)", "D) \\(\\frac{x^4}{2}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\sin x \\sim x\\) en \\(0\\) et \\(1 - \\cos u \\sim \\frac{u^2}{2}\\) quand \\(u \\to 0\\), donc \\(1 - \\cos(\\sin x) \\sim \\frac{x^2}{2}\\).",
            difficulty: 1,
            tags: ["équivalents"],
            formula: true
          },
          {
            id: "math_dl_7",
            question: "Soit \\(f(x) = \\ln(\\cos x)\\). Quel est son \\(DL_4(0)\\) ?",
            options: ["A) \\(-\\frac{x^2}{2} - \\frac{x^4}{12} + o(x^4)\\)", "B) \\(-\\frac{x^2}{2} + \\frac{x^4}{12} + o(x^4)\\)", "C) \\(\\frac{x^2}{2} - \\frac{x^4}{12} + o(x^4)\\)", "D) \\(-\\frac{x^2}{2} - \\frac{x^4}{24} + o(x^4)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4) = 1 + u\\). \\(\\ln(1+u) = u - \\frac{u^2}{2} + o(u^2) = (-\\frac{x^2}{2} + \\frac{x^4}{24}) - \\frac{1}{2}\\frac{x^4}{4} + o(x^4) = -\\frac{x^2}{2} - \\frac{x^4}{12} + o(x^4)\\).",
            difficulty: 3,
            tags: ["composition"],
            formula: true
          },
          {
            id: "math_dl_8",
            question: "Quel est le \\(DL_3(0)\\) de \\(\\arcsin x\\) ?",
            options: ["A) \\(x - \\frac{x^3}{6} + o(x^3)\\)", "B) \\(x + \\frac{x^3}{6} + o(x^3)\\)", "C) \\(x + \\frac{x^3}{3} + o(x^3)\\)", "D) \\(x - \\frac{x^3}{3} + o(x^3)\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\arcsin'(x) = (1-x^2)^{-1/2} = 1 + \\frac{1}{2}x^2 + o(x^2)\\). En intégrant avec \\(\\arcsin(0)=0\\), on obtient \\(x + \\frac{x^3}{6} + o(x^3)\\).",
            difficulty: 2,
            tags: ["intégration DL"],
            formula: true
          },
          {
            id: "math_dl_9",
            question: "Que vaut \\(\\lim_{x \\to 0} \\frac{\\cos x - 1 + x^2/2}{x^4}\\) ?",
            options: ["A) \\(\\frac{1}{24}\\)", "B) \\(-\\frac{1}{24}\\)", "C) \\(\\frac{1}{12}\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)\\), donc le numérateur vaut \\(\\frac{x^4}{24} + o(x^4)\\) et la limite est \\(\\frac{1}{24}\\).",
            difficulty: 1,
            tags: ["limites"],
            formula: true
          },
          {
            id: "math_dl_10",
            question: "En \\(x=0\\), la courbe de \\(f(x) = 1 + 2x - 3x^3 + o(x^3)\\) :",
            options: ["A) Admet la tangente \\(y = 1 + 2x\\)", "B) Traverse sa tangente en 0", "C) Est toujours au-dessus de sa tangente", "D) Admet une tangente horizontale", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Le \\(DL_1(0)\\) donne la tangente \\(y = 1 + 2x\\). Le terme suivant est \\(-3x^3\\), de degré impair (3), donc il change de signe en 0 : la courbe traverse sa tangente (point d'inflexion).",
            difficulty: 2,
            tags: ["tangente"],
            formula: true
          },
          {
            id: "math_dl_11",
            question: "Que vaut \\(\\lim_{x \\to +\\infty} \\left(x \\sin\\frac{1}{x}\\right)\\) ?",
            options: ["A) \\(0\\)", "B) \\(1\\)", "C) \\(+\\infty\\)", "D) N'existe pas", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "En posant \\(u = \\frac{1}{x} \\to 0\\), \\(\\frac{\\sin u}{u} \\to 1\\).",
            difficulty: 1,
            tags: ["limites"],
            formula: true
          },
          {
            id: "math_dl_12",
            question: "Quel est l'ordre du premier terme non nul du \\(DL(0)\\) de \\(\\text{sh}(x) - \\sin(x)\\) ?",
            options: ["A) 1", "B) 2", "C) 3", "D) 5", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\text{sh}(x) = x + \\frac{x^3}{6} + o(x^3)\\) et \\(\\sin x = x - \\frac{x^3}{6} + o(x^3)\\). Leur différence est \\(\\frac{x^3}{3} + o(x^3)\\), d'ordre 3.",
            difficulty: 2,
            tags: ["DL"],
            formula: true
          },
          {
            id: "math_dl_13",
            question: "Si \\(f(x) = \\frac{1}{1+x^2}\\), quel est son \\(DL_4(0)\\) ?",
            options: ["A) \\(1 - x^2 + x^4 + o(x^4)\\)", "B) \\(1 + x^2 + x^4 + o(x^4)\\)", "C) \\(1 - x^2 - x^4 + o(x^4)\\)", "D) \\(1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "En remplaçant \\(u\\) par \\(-x^2\\) dans \\(\\frac{1}{1-u} = 1 + u + u^2 + o(u^2)\\), on obtient \\(1 - x^2 + x^4 + o(x^4)\\).",
            difficulty: 1,
            tags: ["DL usuels"],
            formula: true
          },
          {
            id: "math_dl_14",
            question: "Que vaut \\(\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}\\) ?",
            options: ["A) \\(0\\)", "B) \\(\\frac{1}{2}\\)", "C) \\(\\frac{1}{3}\\)", "D) \\(\\frac{1}{6}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\tan x - \\sin x = (x + \\frac{x^3}{3}) - (x - \\frac{x^3}{6}) + o(x^3) = \\frac{x^3}{2} + o(x^3)\\), donc la limite est \\(\\frac{1}{2}\\).",
            difficulty: 2,
            tags: ["limites", "DL"],
            formula: true
          },
          {
            id: "math_dl_15",
            question: "Soit \\(f(x) = \\sqrt{x^2 + x + 1}\\) au voisinage de \\(+\\infty\\). Quelle est son asymptote oblique ?",
            options: ["A) \\(y = x + 1\\)", "B) \\(y = x + \\frac{1}{2}\\)", "C) \\(y = x - \\frac{1}{2}\\)", "D) \\(y = x\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(f(x) = x\\sqrt{1 + \\frac{1}{x} + \\frac{1}{x^2}} = x\\left(1 + \\frac{1}{2x} + o(\\frac{1}{x})\\right) = x + \\frac{1}{2} + o(1)\\). L'asymptote est \\(y = x + \\frac{1}{2}\\).",
            difficulty: 2,
            tags: ["asymptote"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 5. INTÉGRATION
      // =====================================================
      {
        id: "integration",
        name: "Intégration",
        icon: "∫",
        theory: `<h3>1. Primitives usuelles</h3>
<div class="formula-box">
  \\(\\int \\frac{u'}{u} = \\ln|u|\\) &nbsp;|&nbsp; \\(\\int \\frac{dx}{1+x^2} = \\arctan x\\) &nbsp;|&nbsp; \\(\\int \\frac{dx}{\\sqrt{1-x^2}} = \\arcsin x\\)<br>
  \\(\\int u' e^u = e^u\\) &nbsp;|&nbsp; \\(\\int \\tan x\\,dx = -\\ln|\\cos x|\\)
</div>
<h3>2. Techniques d'intégration</h3>
<ul>
  <li><strong>Intégration par parties (IPP) :</strong> Pour \\(u,v\\) de classe \\(C^1\\) sur \\([a,b]\\) : \\(\\int_a^b u'v = [uv]_a^b - \\int_a^b uv'\\).</li>
  <li><strong>Changement de variable :</strong> \\(\\int_a^b f(\\varphi(t))\\varphi'(t)\\,dt = \\int_{\\varphi(a)}^{\\varphi(b)} f(u)\\,du\\).</li>
  <li><strong>Fractions rationnelles :</strong> Décomposition en éléments simples (pôles simples \\(\\frac{A}{x-a}\\), pôles multiples, pôles complexes \\(\\frac{Ax+B}{x^2+px+q}\\)).</li>
</ul>
<h3>3. Intégrales généralisées (impropres)</h3>
<ul>
  <li><strong>Critère de Riemann :</strong> \\(\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}\\) converge \\(\\iff \\alpha > 1\\). \\(\\int_0^1 \\frac{dt}{t^\\alpha}\\) converge \\(\\iff \\alpha < 1\\).</li>
  <li><strong>Critères de comparaison :</strong> Pour \\(0 \\le f \\le g\\), si \\(\\int g\\) converge alors \\(\\int f\\) converge. Si \\(f \\sim g \\ge 0\\), les intégrales ont même nature.</li>
  <li><strong>Intégrales de référence :</strong> \\(\\int_0^{+\\infty} e^{-\\alpha t}\\,dt = \\frac{1}{\\alpha}\\) (\\(\\alpha>0\\)).</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle est la formule d’intégration par parties ?", back: "∫ᵃᵇ uv′ = [uv]ᵃᵇ − ∫ᵃᵇ u′v." },
          { id: "card_2", front: "Que représente ∫ᵃᵇ f(x) dx ?", back: "L’aire algébrique entre la courbe et l’axe des abscisses ; c’est une aire usuelle si f≥0." }
        ],
        questions: [
          {
            id: "math_int_1",
            question: "Que vaut \\(\\int_0^1 x e^x\\,dx\\) ?",
            options: ["A) \\(1\\)", "B) \\(e\\)", "C) \\(e-1\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Par IPP avec \\(u(x)=x\\) et \\(v'(x)=e^x\\) : \\([xe^x]_0^1 - \\int_0^1 e^x\\,dx = e - (e - 1) = 1\\).",
            difficulty: 1,
            tags: ["IPP"],
            formula: true
          },
          {
            id: "math_int_2",
            question: "Que vaut \\(\\int_1^e \\ln x\\,dx\\) ?",
            options: ["A) \\(1\\)", "B) \\(e\\)", "C) \\(e-1\\)", "D) \\(2\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Une primitive de \\(\\ln x\\) est \\(x\\ln x - x\\). Entre 1 et \\(e\\) : \\((e\\ln e - e) - (1\\ln 1 - 1) = 0 - (-1) = 1\\).",
            difficulty: 1,
            tags: ["IPP", "primitives"],
            formula: true
          },
          {
            id: "math_int_3",
            question: "Que vaut \\(\\int_0^1 \\frac{dx}{1+x^2}\\) ?",
            options: ["A) \\(\\frac{\\pi}{2}\\)", "B) \\(\\frac{\\pi}{4}\\)", "C) \\(\\ln 2\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\([\\arctan x]_0^1 = \\arctan(1) - \\arctan(0) = \\frac{\\pi}{4}\\).",
            difficulty: 1,
            tags: ["primitives"],
            formula: true
          },
          {
            id: "math_int_4",
            question: "Pour quelles valeurs de \\(\\alpha\\) l'intégrale \\(\\int_1^{+\\infty} \\frac{dx}{x^\\alpha}\\) converge-t-elle ?",
            options: ["A) \\(\\alpha > 1\\)", "B) \\(\\alpha \\ge 1\\)", "C) \\(\\alpha < 1\\)", "D) \\(\\alpha > 0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "C'est le critère de Riemann en \\(+\\infty\\) : convergence si et seulement si \\(\\alpha > 1\\).",
            difficulty: 1,
            tags: ["intégrales impropres"],
            formula: true
          },
          {
            id: "math_int_5",
            question: "Que vaut \\(\\int_0^{\\pi/2} \\sin^2(x)\\,dx\\) ?",
            options: ["A) \\(\\frac{\\pi}{2}\\)", "B) \\(\\frac{\\pi}{4}\\)", "C) \\(\\frac{1}{2}\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "En linéarisant \\(\\sin^2 x = \\frac{1 - \\cos(2x)}{2}\\), on obtient \\(\\left[\\frac{x}{2} - \\frac{\\sin(2x)}{4}\\right]_0^{\\pi/2} = \\frac{\\pi}{4}\\).",
            difficulty: 1,
            tags: ["trigonométrie"],
            formula: true
          },
          {
            id: "math_int_6",
            question: "Que vaut \\(\\int_0^1 \\frac{2x}{1+x^2}\\,dx\\) ?",
            options: ["A) \\(\\ln 2\\)", "B) \\(\\frac{\\pi}{4}\\)", "C) \\(2\\ln 2\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Forme \\(\\frac{u'}{u}\\) avec \\(u(x) = 1+x^2\\) : \\([\\ln(1+x^2)]_0^1 = \\ln 2 - \\ln 1 = \\ln 2\\).",
            difficulty: 1,
            tags: ["primitives"],
            formula: true
          },
          {
            id: "math_int_7",
            question: "Que vaut \\(\\int_0^{+\\infty} e^{-2t}\\,dt\\) ?",
            options: ["A) \\(2\\)", "B) \\(\\frac{1}{2}\\)", "C) \\(1\\)", "D) Diverge", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\left[-\\frac{1}{2}e^{-2t}\\right]_0^{+\\infty} = 0 - (-\\frac{1}{2}) = \\frac{1}{2}\\).",
            difficulty: 1,
            tags: ["intégrales impropres"],
            formula: true
          },
          {
            id: "math_int_8",
            question: "Que vaut \\(\\int_0^{\\pi/4} \\tan x\\,dx\\) ?",
            options: ["A) \\(\\ln 2\\)", "B) \\(\\frac{1}{2}\\ln 2\\)", "C) \\(-\\ln 2\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\int \\frac{\\sin x}{\\cos x}\\,dx = [-\\ln|\\cos x|]_0^{\\pi/4} = -\\ln(\\frac{\\sqrt{2}}{2}) = \\ln(\\sqrt{2}) = \\frac{1}{2}\\ln 2\\).",
            difficulty: 2,
            tags: ["primitives"],
            formula: true
          },
          {
            id: "math_int_9",
            question: "L'intégrale \\(\\int_0^1 \\frac{dx}{\\sqrt{x}}\\) :",
            options: ["A) Diverge", "B) Converge et vaut 1", "C) Converge et vaut 2", "D) Converge et vaut 1/2", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\alpha = 1/2 < 1\\) donc elle converge en 0. Primitive : \\(2\\sqrt{x}\\), donc \\([2\\sqrt{x}]_0^1 = 2\\).",
            difficulty: 1,
            tags: ["intégrales impropres"],
            formula: true
          },
          {
            id: "math_int_10",
            question: "En utilisant la décomposition en éléments simples, que vaut \\(\\int_1^2 \\frac{dx}{x(x+1)}\\) ?",
            options: ["A) \\(\\ln(4/3)\\)", "B) \\(\\ln(3/4)\\)", "C) \\(\\ln(2/3)\\)", "D) \\(\\ln 2\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\frac{1}{x(x+1)} = \\frac{1}{x} - \\frac{1}{x+1}\\). Primitive : \\(\\ln\\left|\\frac{x}{x+1}\\right|\\). Entre 1 et 2 : \\(\\ln(2/3) - \\ln(1/2) = \\ln(4/3)\\).",
            difficulty: 2,
            tags: ["éléments simples"],
            formula: true
          },
          {
            id: "math_int_11",
            question: "Que vaut la dérivée de \\(F(x) = \\int_x^{x^2} e^{-t^2}\\,dt\\) ?",
            options: ["A) \\(e^{-x^4} - e^{-x^2}\\)", "B) \\(2x e^{-x^4} - e^{-x^2}\\)", "C) \\(2x e^{-x^2} - e^{-x}\\)", "D) \\(2x e^{-x^4}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Si \\(G\\) est une primitive de \\(f(t)=e^{-t^2}\\), \\(F(x) = G(x^2) - G(x)\\), donc \\(F'(x) = 2x G'(x^2) - G'(x) = 2x e^{-x^4} - e^{-x^2}\\).",
            difficulty: 2,
            tags: ["théorème fondamental"],
            formula: true
          },
          {
            id: "math_int_12",
            question: "Que vaut \\(\\int_0^1 \\sqrt{1-x^2}\\,dx\\) ?",
            options: ["A) \\(\\frac{\\pi}{2}\\)", "B) \\(\\frac{\\pi}{4}\\)", "C) \\(\\frac{\\pi}{6}\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "C'est l'aire d'un quart de disque de rayon 1, donc \\(\\frac{\\pi}{4}\\) (ou par changement de variable \\(x = \\sin t\\)).",
            difficulty: 1,
            tags: ["changement de variable", "aire"],
            formula: true
          },
          {
            id: "math_int_13",
            question: "Parmi les intégrales impropres suivantes, lesquelles convergent ?",
            options: ["A) \\(\\int_1^{+\\infty} \\frac{\\ln x}{x^2}\\,dx\\)", "B) \\(\\int_1^{+\\infty} \\frac{dx}{x\\ln x}\\)", "C) \\(\\int_0^{+\\infty} t e^{-t}\\,dt\\)", "D) \\(\\int_0^1 \\frac{dx}{x}\\)", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "Pour A : \\(\\frac{\\ln x}{x^2} = o(x^{-3/2})\\) avec \\(3/2 > 1\\), donc converge. Pour C : par IPP, vaut 1. B diverge (primitive \\(\\ln(\\ln x)\\)) et D diverge (primitive \\(\\ln x\\)).",
            difficulty: 3,
            tags: ["intégrales impropres"],
            formula: true
          },
          {
            id: "math_int_14",
            question: "Que vaut \\(\\int_{-1}^1 x^3 \\cos(x^2)\\,dx\\) ?",
            options: ["A) \\(2\\sin 1\\)", "B) \\(1\\)", "C) \\(0\\)", "D) \\(\\cos 1\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "La fonction \\(x \\mapsto x^3 \\cos(x^2)\\) est impaire et l'intervalle \\([-1,1]\\) est symétrique par rapport à 0, donc l'intégrale est nulle.",
            difficulty: 1,
            tags: ["parité"],
            formula: true
          },
          {
            id: "math_int_15",
            question: "Que vaut la valeur moyenne de \\(f(x) = x^2\\) sur \\([0,3]\\) ?",
            options: ["A) \\(3\\)", "B) \\(9\\)", "C) \\(4.5\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\mu = \\frac{1}{3-0} \\int_0^3 x^2\\,dx = \\frac{1}{3} [\\frac{x^3}{3}]_0^3 = \\frac{1}{3} \\cdot 9 = 3\\).",
            difficulty: 1,
            tags: ["valeur moyenne"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 6. ÉQUATIONS DIFFÉRENTIELLES
      // =====================================================
      {
        id: "equadiff",
        name: "Équations différentielles",
        icon: "🌊",
        theory: `<h3>1. Équations différentielles linéaires d'ordre 1</h3>
<p>Forme : \\(y' + a(x)y = b(x)\\) sur un intervalle \\(I\\).</p>
<ul>
  <li><strong>Solution homogène :</strong> \\(y_H(x) = C e^{-A(x)}\\) où \\(A\\) est une primitive de \\(a\\).</li>
  <li><strong>Variation de la constante :</strong> On cherche \\(y_p(x) = C(x)e^{-A(x)}\\), ce qui donne \\(C'(x) = b(x)e^{A(x)}\\).</li>
  <li><strong>Solution générale :</strong> \\(y = y_H + y_p\\).</li>
</ul>
<h3>2. Équations linéaires d'ordre 2 à coefficients constants</h3>
<p>Forme : \\(ay'' + by' + cy = f(x)\\) (\\(a \\neq 0\\)). Équation caractéristique : \\(ar^2 + br + c = 0\\) de discriminant \\(\\Delta = b^2 - 4ac\\).</p>
<div class="formula-box">
  • \\(\\Delta > 0\\) (racines \\(r_1, r_2\\)) : \\(y_H(x) = \\lambda e^{r_1 x} + \\mu e^{r_2 x}\\)<br>
  • \\(\\Delta = 0\\) (racine double \\(r_0\\)) : \\(y_H(x) = (\\lambda x + \\mu)e^{r_0 x}\\)<br>
  • \\(\\Delta < 0\\) (racines \\(\\alpha \\pm i\\beta\\)) : \\(y_H(x) = e^{\\alpha x}(\\lambda\\cos(\\beta x) + \\mu\\sin(\\beta x))\\)
</div>
<h3>3. Problème de Cauchy</h3>
<p>Il existe une unique solution vérifiant les conditions initiales : \\(y(x_0) = y_0\\) (ordre 1) ou \\(y(x_0)=y_0, y'(x_0)=y_1\\) (ordre 2).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle est la solution générale de y′=ay ?", back: "y(t)=Ceᵃᵗ." },
          { id: "card_2", front: "Quelle est la solution de y′+ay=b pour a≠0 ?", back: "y(t)=b/a+Ce⁻ᵃᵗ ; la condition initiale fixe C." }
        ],
        questions: [
          {
            id: "math_ed_1",
            question: "Quelle est la solution de \\(y' + 2y = 0\\) vérifiant \\(y(0) = 3\\) ?",
            options: ["A) \\(3e^{2x}\\)", "B) \\(3e^{-2x}\\)", "C) \\(-3e^{-2x}\\)", "D) \\(3e^{-x}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Solution générale : \\(y(x) = C e^{-2x}\\). Avec \\(y(0) = C = 3\\), on obtient \\(y(x) = 3e^{-2x}\\).",
            difficulty: 1,
            tags: ["ordre 1"],
            formula: true
          },
          {
            id: "math_ed_2",
            question: "Quelles sont les solutions de \\(y'' + 4y = 0\\) ?",
            options: ["A) \\(\\lambda e^{2x} + \\mu e^{-2x}\\)", "B) \\(\\lambda \\cos(2x) + \\mu \\sin(2x)\\)", "C) \\(\\lambda \\cos(4x) + \\mu \\sin(4x)\\)", "D) \\((\\lambda x + \\mu)e^{2x}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Équation caractéristique : \\(r^2 + 4 = 0 \\implies r = \\pm 2i\\). Donc \\(y(x) = \\lambda\\cos(2x) + \\mu\\sin(2x)\\).",
            difficulty: 1,
            tags: ["ordre 2"],
            formula: true
          },
          {
            id: "math_ed_3",
            question: "Quelle est la solution générale de \\(y'' - 4y' + 4y = 0\\) ?",
            options: ["A) \\(\\lambda e^{2x} + \\mu e^{-2x}\\)", "B) \\((\\lambda x + \\mu)e^{2x}\\)", "C) \\((\\lambda x + \\mu)e^{-2x}\\)", "D) \\(e^{2x}(\\lambda\\cos x + \\mu\\sin x)\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(r^2 - 4r + 4 = (r-2)^2 = 0\\). Racine double \\(r_0 = 2\\), donc \\(y(x) = (\\lambda x + \\mu)e^{2x}\\).",
            difficulty: 1,
            tags: ["ordre 2", "racine double"],
            formula: true
          },
          {
            id: "math_ed_4",
            question: "Une solution particulière de \\(y' - y = e^x\\) est :",
            options: ["A) \\(e^x\\)", "B) \\(xe^x\\)", "C) \\(-xe^x\\)", "D) \\(x^2 e^x\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(1\\) est racine de l'équation homogène \\(r - 1 = 0\\). On cherche donc une solution particulière sous la forme \\(y_p(x) = Axe^x\\). \\(y_p' - y_p = Ae^x = e^x \\implies A = 1\\).",
            difficulty: 2,
            tags: ["second membre"],
            formula: true
          },
          {
            id: "math_ed_5",
            question: "Quelle est la solution de \\(xy' + y = 1\\) sur \\(]0,+\\infty[\\) avec \\(y(1) = 2\\) ?",
            options: ["A) \\(1 + \\frac{1}{x}\\)", "B) \\(1 - \\frac{1}{x}\\)", "C) \\(2x\\)", "D) \\(1 + \\ln x\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\((xy)' = 1 \\implies xy = x + C \\implies y = 1 + \\frac{C}{x}\\). Avec \\(y(1) = 1 + C = 2\\), on a \\(C = 1\\), soit \\(y(x) = 1 + \\frac{1}{x}\\).",
            difficulty: 2,
            tags: ["ordre 1"],
            formula: true
          },
          {
            id: "math_ed_6",
            question: "Pour \\(y'' + 2y' + 5y = 0\\), les solutions tendent vers 0 en \\(+\\infty\\) :",
            options: ["A) Toujours", "B) Jamais (sauf solution nulle)", "C) Seulement si \\(y(0)=0\\)", "D) Seulement si \\(y'(0)=0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(r^2+2r+5=0 \\implies \\Delta = -16\\), racines \\(-1 \\pm 2i\\). Ainsi \\(y(x) = e^{-x}(\\lambda\\cos 2x + \\mu\\sin 2x) \\to 0\\) quand \\(x\\to +\\infty\\) quelles que soient les conditions initiales.",
            difficulty: 2,
            tags: ["stabilité", "ordre 2"],
            formula: true
          },
          {
            id: "math_ed_7",
            question: "Quelle est la solution particulière constante de \\(y'' + 3y' + 2y = 6\\) ?",
            options: ["A) \\(2\\)", "B) \\(3\\)", "C) \\(6\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Si \\(y_p = C\\) constante, \\(y_p' = y_p'' = 0\\), donc \\(2C = 6 \\implies C = 3\\).",
            difficulty: 1,
            tags: ["second membre"],
            formula: true
          },
          {
            id: "math_ed_8",
            question: "L'équation \\(y' = y^2\\) avec \\(y(0) = 1\\) admet pour solution sur \\(]-\\infty, 1[\\) :",
            options: ["A) \\(\\frac{1}{1-x}\\)", "B) \\(\\frac{1}{1+x}\\)", "C) \\(e^x\\)", "D) \\(1+x\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Variables séparables : \\(\\frac{y'}{y^2} = 1 \\implies -\\frac{1}{y} = x + C\\). Avec \\(y(0)=1\\), \\(C=-1\\), donc \\(y(x) = \\frac{1}{1-x}\\).",
            difficulty: 2,
            tags: ["variables séparables"],
            formula: true
          },
          {
            id: "math_ed_9",
            question: "Si \\(y_1\\) et \\(y_2\\) sont deux solutions de \\(y'' + y = \\cos x\\), alors \\(y_1 - y_2\\) est solution de :",
            options: ["A) \\(y'' + y = 2\\cos x\\)", "B) \\(y'' + y = 0\\)", "C) \\(y'' + y = \\cos x\\)", "D) \\(y'' - y = 0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par linéarité, la différence de deux solutions de l'équation complète est solution de l'équation homogène associée.",
            difficulty: 1,
            tags: ["linéarité"],
            formula: true
          },
          {
            id: "math_ed_10",
            question: "Quelle est la forme d'une solution particulière de \\(y'' + y = \\cos x\\) ?",
            options: ["A) \\(A\\cos x + B\\sin x\\)", "B) \\(x(A\\cos x + B\\sin x)\\)", "C) \\(Ax\\cos x\\)", "D) \\(Ae^x\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(i\\) étant racine simple de \\(r^2+1=0\\) (résonance), on cherche une solution particulière de la forme \\(x(A\\cos x + B\\sin x)\\) (ici \\(\\frac{x}{2}\\sin x\\)).",
            difficulty: 2,
            tags: ["résonance"],
            formula: true
          },
          {
            id: "math_ed_11",
            question: "Résoudre \\(y' + \\tan(x) y = 0\\) sur \\(]-\\pi/2, \\pi/2[\\) :",
            options: ["A) \\(y = C\\cos x\\)", "B) \\(y = \\frac{C}{\\cos x}\\)", "C) \\(y = Ce^{\\cos x}\\)", "D) \\(y = C\\sin x\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Primitive de \\(-\\tan x\\) est \\(\\ln|\\cos x|\\). Donc \\(y = C \\exp(\\ln\\cos x) = C\\cos x\\).",
            difficulty: 2,
            tags: ["ordre 1"],
            formula: true
          },
          {
            id: "math_ed_12",
            question: "Dans l'équation \\(y' + a y = b\\) (\\(a>0, b\\) constantes), la constante de temps \\(\\tau\\) vaut :",
            options: ["A) \\(a\\)", "B) \\(1/a\\)", "C) \\(b/a\\)", "D) \\(a/b\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(y(t) = Ce^{-at} + \\frac{b}{a} = Ce^{-t/\\tau} + y_\\infty\\), donc \\(\\tau = \\frac{1}{a}\\).",
            difficulty: 1,
            tags: ["physique", "constante de temps"],
            formula: true
          },
          {
            id: "math_ed_13",
            question: "L'équation \\(y'' - y = 0\\) avec \\(y(0) = 1\\) et \\(y'(0) = 0\\) a pour solution :",
            options: ["A) \\(\\cos x\\)", "B) \\(\\text{ch}(x)\\)", "C) \\(\\text{sh}(x)\\)", "D) \\(e^x\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(y(x) = \\lambda e^x + \\mu e^{-x}\\). \\(y(0)=\\lambda+\\mu=1\\) et \\(y'(0)=\\lambda-\\mu=0\\) donne \\(\\lambda=\\mu=1/2\\), soit \\(y(x) = \\frac{e^x+e^{-x}}{2} = \\text{ch}(x)\\).",
            difficulty: 1,
            tags: ["cauchy"],
            formula: true
          },
          {
            id: "math_ed_14",
            question: "Combien de paramètres indépendants contient la solution générale d'une EDL d'ordre 2 ?",
            options: ["A) 1", "B) 2", "C) 3", "D) Une infinité", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "L'espace des solutions de l'équation homogène d'ordre 2 est de dimension 2.",
            difficulty: 1,
            tags: ["structure"],
            formula: false
          },
          {
            id: "math_ed_15",
            question: "Pour \\(y' - \\frac{2}{x}y = x^2\\) sur \\(]0,+\\infty[\\), la solution générale est :",
            options: ["A) \\(Cx^2 + x^3\\)", "B) \\(Cx^2 - x^3\\)", "C) \\(C/x^2 + x^3\\)", "D) \\(Cx^2 + x^2\\ln x\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Homogène : \\(y_H = Cx^2\\). Variation de la constante : \\(C'(x)x^2 = x^2 \\implies C'(x)=1 \\implies C(x)=x\\). Donc \\(y(x) = Cx^2 + x^3\\).",
            difficulty: 2,
            tags: ["variation de la constante"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 7. SÉRIES NUMÉRIQUES
      // =====================================================
      {
        id: "series",
        name: "Séries numériques",
        icon: "∑",
        theory: `<h3>1. Définitions et condition nécessaire</h3>
<p>La série \\(\\sum u_n\\) converge si la suite des sommes partielles \\(S_N = \\sum_{n=0}^N u_n\\) converge.</p>
<p><strong>Condition nécessaire (CN) :</strong> Si \\(\\sum u_n\\) converge, alors \\(\\lim_{n\\to+\\infty} u_n = 0\\). (Si \\(u_n \\not\\to 0\\), la série diverge grossièrement).</p>
<h3>2. Séries de référence</h3>
<div class="formula-box">
  • <strong>Géométrique :</strong> \\(\\sum q^n\\) converge \\(\\iff |q| < 1\\), et \\(\\sum_{n=0}^{+\\infty} q^n = \\frac{1}{1-q}\\).<br>
  • <strong>Riemann :</strong> \\(\\sum \\frac{1}{n^\\alpha}\\) converge \\(\\iff \\alpha > 1\\).<br>
  • <strong>Exponentielle :</strong> \\(\\sum \\frac{x^n}{n!}\\) converge pour tout \\(x \\in \\mathbb{C}\\) vers \\(e^x\\).
</div>
<h3>3. Critères pour séries à termes positifs (\\(u_n \\ge 0\\))</h3>
<ul>
  <li><strong>Comparaison :</strong> Si \\(0 \\le u_n \\le v_n\\), \\(\\sum v_n\\) CV \\(\\implies \\sum u_n\\) CV.</li>
  <li><strong>Équivalents :</strong> Si \\(u_n \\sim v_n\\) (de signe constant), \\(\\sum u_n\\) et \\(\\sum v_n\\) ont même nature.</li>
  <li><strong>Règle de d'Alembert :</strong> Si \\(\\frac{u_{n+1}}{u_n} \\to \\ell\\) : si \\(\\ell < 1\\) ça converge ; si \\(\\ell > 1\\) ça diverge.</li>
</ul>
<h3>4. Convergence absolue et séries alternées</h3>
<ul>
  <li>Si \\(\\sum |u_n|\\) converge (convergence absolue), alors \\(\\sum u_n\\) converge.</li>
  <li><strong>Critère spécial des séries alternées (Leibniz) :</strong> Si \\((a_n)\\) est décroissante, positive et tend vers 0, alors \\(\\sum (-1)^n a_n\\) converge.</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle condition nécessaire vérifie Σuₙ convergente ?", back: "uₙ tend vers 0." },
          { id: "card_2", front: "Quel est le critère de comparaison pour deux séries positives ?", back: "Si 0≤uₙ≤vₙ, Σvₙ convergente implique Σuₙ convergente ; Σuₙ divergente implique Σvₙ divergente." }
        ],
        questions: [
          {
            id: "math_series_1",
            question: "Que vaut \\(\\sum_{n=0}^{+\\infty} \\frac{1}{3^n}\\) ?",
            options: ["A) \\(\\frac{3}{2}\\)", "B) \\(\\frac{1}{2}\\)", "C) \\(3\\)", "D) \\(2\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Série géométrique de raison \\(q = 1/3 < 1\\) : \\(\\frac{1}{1 - 1/3} = \\frac{3}{2}\\).",
            difficulty: 1,
            tags: ["série géométrique"],
            formula: true
          },
          {
            id: "math_series_2",
            question: "Parmi les séries suivantes, lesquelles convergent ?",
            options: ["A) \\(\\sum \\frac{1}{n}\\)", "B) \\(\\sum \\frac{1}{n^2}\\)", "C) \\(\\sum \\frac{(-1)^n}{n}\\)", "D) \\(\\sum \\frac{n}{n+1}\\)", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "A est la série harmonique (diverge, \\(\\alpha=1\\)). B converge (Riemann \\(\\alpha=2>1\\)). C converge par le critère des séries alternées (vaut \\(-\\ln 2\\) en partant de 1). D diverge grossièrement car \\(u_n \\to 1 \\neq 0\\).",
            difficulty: 1,
            tags: ["riemann", "leibniz"],
            formula: true
          },
          {
            id: "math_series_3",
            question: "La série \\(\\sum_{n \\ge 1} \\frac{1}{n(n+1)}\\) :",
            options: ["A) Diverge", "B) Converge vers 1", "C) Converge vers 2", "D) Converge vers \\(\\ln 2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Série télescopique : \\(\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}\\). La somme partielle vaut \\(1 - \\frac{1}{N+1} \\to 1\\).",
            difficulty: 1,
            tags: ["télescopage"],
            formula: true
          },
          {
            id: "math_series_4",
            question: "La série \\(\\sum \\frac{n^2}{2^n}\\) :",
            options: ["A) Diverge grossièrement", "B) Converge par d'Alembert", "C) Diverge par d'Alembert", "D) Est semi-convergente", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\frac{u_{n+1}}{u_n} = \\frac{(n+1)^2}{2n^2} \\to \\frac{1}{2} < 1\\). Donc par la règle de d'Alembert, la série converge.",
            difficulty: 1,
            tags: ["d'alembert"],
            formula: true
          },
          {
            id: "math_series_5",
            question: "Que vaut \\(\\sum_{n=0}^{+\\infty} \\frac{2^n}{n!}\\) ?",
            options: ["A) \\(e\\)", "B) \\(e^2\\)", "C) \\(2e\\)", "D) \\(e^2 - 1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "On reconnaît le développement en série de l'exponentielle : \\(\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = e^x\\) avec \\(x=2\\), donc \\(e^2\\).",
            difficulty: 1,
            tags: ["série exponentielle"],
            formula: true
          },
          {
            id: "math_series_6",
            question: "La série \\(\\sum_{n\\ge 2} \\frac{1}{n\\ln n}\\) :",
            options: ["A) Converge", "B) Diverge", "C) Converge vers \\(\\ln 2\\)", "D) Est alternée", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par comparaison série-intégrale, \\(\\int_2^{+\\infty} \\frac{dx}{x\\ln x} = [\\ln(\\ln x)]_2^{+\\infty} = +\\infty\\). C'est une série de Bertrand divergente.",
            difficulty: 2,
            tags: ["bertrand"],
            formula: true
          },
          {
            id: "math_series_7",
            question: "La série \\(\\sum \\sin\\left(\\frac{1}{n^2}\\right)\\) :",
            options: ["A) Diverge", "B) Converge absolument", "C) Est semi-convergente", "D) Ne tend pas vers 0", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\sin(1/n^2) > 0\\) et \\(\\sin(1/n^2) \\sim \\frac{1}{n^2}\\), terme général d'une série de Riemann convergente (\\(\\alpha=2>1\\)). Elle converge donc absolument.",
            difficulty: 2,
            tags: ["équivalents"],
            formula: true
          },
          {
            id: "math_series_8",
            question: "Si \\(\\sum u_n\\) converge et \\(\\sum v_n\\) diverge, alors \\(\\sum (u_n + v_n)\\) :",
            options: ["A) Converge", "B) Diverge", "C) Peut converger ou diverger", "D) Tend vers 0", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Si \\(\\sum(u_n+v_n)\\) convergeait, alors \\(\\sum v_n = \\sum((u_n+v_n) - u_n)\\) convergerait par linéarité, ce qui est absurde.",
            difficulty: 1,
            tags: ["linéarité"],
            formula: true
          },
          {
            id: "math_series_9",
            question: "Que vaut \\(\\sum_{n=1}^{+\\infty} \\frac{n}{2^n}\\) ?",
            options: ["A) \\(1\\)", "B) \\(2\\)", "C) \\(4\\)", "D) \\(\\frac{3}{2}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Pour \\(|x|<1\\), \\(\\sum_{n=1}^{+\\infty} n x^{n-1} = \\frac{1}{(1-x)^2}\\), donc \\(\\sum_{n=1}^{+\\infty} n x^n = \\frac{x}{(1-x)^2}\\). Pour \\(x=1/2\\), on trouve \\(\\frac{1/2}{(1/2)^2} = 2\\).",
            difficulty: 2,
            tags: ["dérivation de série"],
            formula: true
          },
          {
            id: "math_series_10",
            question: "La série \\(\\sum \\frac{(-1)^n}{\\sqrt{n}}\\) est :",
            options: ["A) Divergente", "B) Absolument convergente", "C) Semi-convergente", "D) Grossièrement divergente", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Par Leibniz, \\(1/\\sqrt{n}\\) décroît vers 0 donc la série converge. En valeur absolue, \\(\\sum 1/n^{1/2}\\) diverge (Riemann \\(\\alpha = 1/2 \\le 1\\)). Elle est donc semi-convergente.",
            difficulty: 2,
            tags: ["semi-convergence"],
            formula: true
          },
          {
            id: "math_series_11",
            question: "Quelle est la nature de \\(\\sum e^{-\\sqrt{n}}\\) ?",
            options: ["A) Convergente", "B) Divergente", "C) Alternée", "D) Indéterminée", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(n^2 e^{-\\sqrt{n}} \\to 0\\) par croissances comparées, donc \\(e^{-\\sqrt{n}} = o(1/n^2)\\), d'où la convergence.",
            difficulty: 2,
            tags: ["comparaison"],
            formula: true
          },
          {
            id: "math_series_12",
            question: "Si \\(\\sum u_n\\) converge absolument, alors :",
            options: ["A) \\(\\sum u_n^2\\) converge", "B) \\(\\sum u_n\\) converge", "C) \\(\\sum \\sqrt{|u_n|}\\) converge", "D) \\(u_n \\to 1\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "La convergence absolue implique la convergence (B). De plus \\(u_n \\to 0\\), donc à partir d'un certain rang \\(|u_n| \\le 1\\), et \\(u_n^2 \\le |u_n|\\), donc \\(\\sum u_n^2\\) converge aussi (A).",
            difficulty: 2,
            tags: ["convergence absolue"],
            formula: true
          },
          {
            id: "math_series_13",
            question: "Que vaut \\(\\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{n!}\\) ?",
            options: ["A) \\(e\\)", "B) \\(1/e\\)", "C) \\(0\\)", "D) \\(\\ln 2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "C'est \\(e^x\\) évalué en \\(x=-1\\), soit \\(e^{-1} = 1/e\\).",
            difficulty: 1,
            tags: ["série exponentielle"],
            formula: true
          },
          {
            id: "math_series_14",
            question: "La série \\(\\sum \\ln\\left(1 + \\frac{1}{n}\\right)\\) :",
            options: ["A) Converge vers 1", "B) Converge vers \\(e\\)", "C) Diverge", "D) Converge vers 0", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\ln(1+1/n) \\sim 1/n\\), série harmonique divergente (de plus les sommes partielles valent \\(\\ln(N+1) \\to +\\infty\\)).",
            difficulty: 1,
            tags: ["équivalents"],
            formula: true
          },
          {
            id: "math_series_15",
            question: "Si \\(\\frac{u_{n+1}}{u_n} \\to 1\\) pour une série à termes positifs, que permet de conclure d'Alembert ?",
            options: ["A) Convergence", "B) Divergence", "C) Rien, c'est le cas douteux", "D) Semi-convergence", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Lorsque la limite du rapport vaut 1, le critère de d'Alembert ne permet pas de conclure (ex : \\(\\sum 1/n\\) diverge et \\(\\sum 1/n^2\\) converge, toutes deux ont rapport \\(\\to 1\\)).",
            difficulty: 1,
            tags: ["d'alembert"],
            formula: false
          }
        ]
      },
      // =====================================================
      // 8. ALGÈBRE LINÉAIRE
      // =====================================================
      {
        id: "algebre_lineaire",
        name: "Algèbre linéaire",
        icon: "📐",
        theory: `<h3>1. Espaces et sous-espaces vectoriels</h3>
<p>Un sous-ensemble \\(F \\subset E\\) est un sous-espace vectoriel (sev) s'il est non vide (contient \\(0_E\\)) et stable par combinaison linéaire : \\(\\forall u,v \\in F, \\forall \\lambda \\in \\mathbb{K}, \\lambda u + v \\in F\\).</p>
<ul>
  <li><strong>Somme directe :</strong> \\(E = F \\oplus G \\iff F + G = E\\) et \\(F \\cap G = \\{0\\}\\). En dimension finie : \\(\\dim(F+G) = \\dim F + \\dim G - \\dim(F\\cap G)\\) (formule de Grassmann).</li>
</ul>
<h3>2. Familles libres, génératrices et bases</h3>
<ul>
  <li>En dimension \\(n = \\dim E\\), toute famille libre de cardinal \\(n\\) est une base, et toute famille génératrice de cardinal \\(n\\) est une base.</li>
  <li><strong>Théorème de la base incomplète :</strong> Toute famille libre peut être complétée en une base.</li>
</ul>
<h3>3. Applications linéaires et théorème du rang</h3>
<p>Soit \\(f \\in \\mathcal{L}(E,F)\\) avec \\(\\dim E < +\\infty\\) :</p>
<div class="formula-box">
  \\(\\dim E = \\dim(\\ker f) + \\text{rg}(f)\\) &nbsp;&nbsp;(avec \\(\\text{rg}(f) = \\dim(\\text{Im}\\,f)\\))
</div>
<ul>
  <li>\\(f\\) injective \\(\\iff \\ker f = \\{0_E\\}\\).</li>
  <li>\\(f\\) surjective \\(\\iff \\text{Im}\\,f = F \\iff \\text{rg}(f) = \\dim F\\).</li>
  <li>Si \\(\\dim E = \\dim F < +\\infty\\) : \\(f\\) injective \\(\\iff f\\) surjective \\(\\iff f\\) bijective.</li>
 </ul>
<h3>4. Polynômes : outils de base</h3>
<ul>
  <li>Un polynôme non nul de degré \\(n\\) a au plus \\(n\\) racines distinctes. Si \\(P(a)=0\\), alors \\(X-a\\) divise \\(P\\).</li>
  <li>Division euclidienne : \\(P=(X-a)Q+P(a)\\). Pour chercher les racines, tester les valeurs simples puis factoriser.</li>
  <li>L'espace \\(\\mathbb{K}_n[X]\\) a pour base \\((1,X,\\ldots,X^n)\\) et dimension \\(n+1\\).</li>
</ul>
<h3>5. Produit scalaire : lire la géométrie</h3>
<div class="formula-box">Dans \\(\\mathbb{R}^n\\), \\(u\\cdot v=\\sum_i u_i v_i\\), \\(\\|u\\|=\\sqrt{u\\cdot u}\\). Orthogonalité : \\(u\\cdot v=0\\). Angle : \\(u\\cdot v=\\|u\\|\\,\\|v\\|\\cos\\theta\\).</div>
<p>Le produit scalaire sert à calculer longueurs, angles et projections ; vérifier d'abord quel produit est défini dans l'espace.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Comment caractériser une famille libre ?", back: "La seule combinaison linéaire nulle est celle dont tous les coefficients sont nuls." },
          { id: "card_2", front: "Que dit le théorème du rang ?", back: "dim E = dim Ker(f) + dim Im(f), pour f linéaire et E de dimension finie." }
        ],
        questions: [
          {
            id: "math_al_1",
            question: "Soit \\(f : \\mathbb{R}^3 \\to \\mathbb{R}^2\\) linéaire. Que peut-on affirmer ?",
            options: ["A) \\(f\\) peut être injective", "B) \\(f\\) ne peut pas être injective", "C) \\(\\dim(\\ker f) \\ge 1\\)", "D) \\(f\\) est forcément surjective", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "Par le théorème du rang : \\(3 = \\dim(\\ker f) + \\text{rg}(f)\\). Or \\(\\text{rg}(f) \\le \\dim(\\mathbb{R}^2) = 2\\), donc \\(\\dim(\\ker f) \\ge 3 - 2 = 1\\). \\(f\\) ne peut donc jamais être injective.",
            difficulty: 1,
            tags: ["théorème du rang"],
            formula: true
          },
          {
            id: "math_al_2",
            question: "Quelle est la dimension de \\(\\mathbb{R}_3[X]\\) (polynômes de degré \\(\\le 3\\)) ?",
            options: ["A) 3", "B) 4", "C) 2", "D) Infinie", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La base canonique est \\((1, X, X^2, X^3)\\), qui comporte 4 vecteurs, donc \\(\\dim(\\mathbb{R}_3[X]) = 4\\).",
            difficulty: 1,
            tags: ["dimension"],
            formula: true
          },
          {
            id: "math_al_3",
            question: "Soient \\(F, G\\) deux sev d'un espace \\(E\\) de dimension 5 tels que \\(\\dim F = 3\\) et \\(\\dim G = 4\\). Que vaut au minimum \\(\\dim(F \\cap G)\\) ?",
            options: ["A) 0", "B) 1", "C) 2", "D) 3", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Formule de Grassmann : \\(\\dim(F\\cap G) = \\dim F + \\dim G - \\dim(F+G) \\ge 3 + 4 - 5 = 2\\).",
            difficulty: 2,
            tags: ["grassmann"],
            formula: true
          },
          {
            id: "math_al_4",
            question: "Parmi ces sous-ensembles de \\(\\mathbb{R}^2\\), lesquels sont des sous-espaces vectoriels ?",
            options: ["A) \\(\\{(x,y) : x+2y = 0\\}\\)", "B) \\(\\{(x,y) : x+2y = 1\\}\\)", "C) \\(\\{(x,y) : x^2+y^2 = 0\\}\\)", "D) \\(\\{(x,y) : xy = 0\\}\\)", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "A est un hyperplan vectoriel (droite passant par 0). C se réduit à \\(\\{(0,0)\\}\\), sev trivial. B ne contient pas \\((0,0)\\). D n'est pas stable par addition : \\((1,0)+(0,1)=(1,1)\\notin D\\).",
            difficulty: 1,
            tags: ["sev"],
            formula: true
          },
          {
            id: "math_al_5",
            question: "Soit \\(p\\) un projecteur de \\(E\\) (\\(p^2 = p\\)). Alors :",
            options: ["A) \\(E = \\ker p \\oplus \\text{Im}\\,p\\)", "B) \\(p\\) est toujours bijectif", "C) \\(\\text{Im}\\,p = \\ker(p - \\text{Id})\\)", "D) \\(\\ker p = \\{0\\}\\)", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "Un projecteur vérifie \\(E = \\ker p \\oplus \\text{Im}\\,p\\) et l'image est l'ensemble des vecteurs invariants : \\(\\text{Im}\\,p = \\ker(p - \\text{Id})\\).",
            difficulty: 2,
            tags: ["projecteur"],
            formula: true
          },
          {
            id: "math_al_6",
            question: "Soit \\(u_1=(1,1,0), u_2=(0,1,1), u_3=(1,0,1)\\) dans \\(\\mathbb{R}^3\\). Cette famille est :",
            options: ["A) Liée", "B) Libre", "C) Une base de \\(\\mathbb{R}^3\\)", "D) Orthogonale", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "\\(\\det(u_1, u_2, u_3) = 1(1) - 0 + 1(1) = 2 \\neq 0\\). C'est une famille libre de 3 vecteurs en dimension 3, donc une base de \\(\\mathbb{R}^3\\).",
            difficulty: 1,
            tags: ["base"],
            formula: true
          },
          {
            id: "math_al_7",
            question: "Soit \\(D : P \\mapsto P'\\) l'endomorphisme de dérivation sur \\(\\mathbb{R}_n[X]\\). Que vaut \\(\\text{rg}(D)\\) ?",
            options: ["A) \\(n+1\\)", "B) \\(n\\)", "C) \\(n-1\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\ker D = \\mathbb{R}_0[X]\\) (polynômes constants), de dimension 1. Par le théorème du rang, \\(\\text{rg}(D) = (n+1) - 1 = n\\).",
            difficulty: 2,
            tags: ["théorème du rang", "polynômes"],
            formula: true
          },
          {
            id: "math_al_8",
            question: "Si \\(f \\in \\mathcal{L}(E)\\) avec \\(\\dim E = n\\) est surjective, alors :",
            options: ["A) \\(f\\) est injective", "B) \\(f\\) est un automorphisme", "C) \\(\\ker f \\neq \\{0\\}\\)", "D) \\(\\text{rg}(f) < n\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Pour un endomorphisme en dimension finie, surjectivité \\(\\iff\\) injectivité \\(\\iff\\) bijectivité (automorphisme).",
            difficulty: 1,
            tags: ["endomorphisme"],
            formula: false
          },
          {
            id: "math_al_9",
            question: "Quelle est la dimension de l'espace des matrices symétriques réelles d'ordre \\(n\\), \\(\\mathcal{S}_n(\\mathbb{R})\\) ?",
            options: ["A) \\(n^2\\)", "B) \\(\\frac{n(n+1)}{2}\\)", "C) \\(\\frac{n(n-1)}{2}\\)", "D) \\(2n\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Une matrice symétrique est entièrement déterminée par sa diagonale (\\(n\\) coefficients) et son triangle supérieur strict (\\(\\frac{n(n-1)}{2}\\) coefficients), soit \\(n + \\frac{n(n-1)}{2} = \\frac{n(n+1)}{2}\\).",
            difficulty: 2,
            tags: ["dimension", "matrices"],
            formula: true
          },
          {
            id: "math_al_10",
            question: "Soit \\(H = \\{(x,y,z,t) \\in \\mathbb{R}^4 : x + y - z + 2t = 0\\}\\). Quelle est la dimension de \\(H\\) ?",
            options: ["A) 1", "B) 2", "C) 3", "D) 4", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(H\\) est le noyau d'une forme linéaire non nulle sur \\(\\mathbb{R}^4\\) (un hyperplan). Par le théorème du rang, \\(\\dim H = 4 - 1 = 3\\).",
            difficulty: 1,
            tags: ["hyperplan"],
            formula: true
          },
          {
            id: "math_al_11",
            question: "Soit \\(s\\) une symétrie de \\(E\\) (\\(s^2 = \\text{Id}_E\\)). Quelles égalités sont vraies ?",
            options: ["A) \\(E = \\ker(s-\\text{Id}) \\oplus \\ker(s+\\text{Id})\\)", "B) \\(s\\) est inversible et \\(s^{-1}=s\\)", "C) \\(s = \\text{Id}\\)", "D) \\(\\ker s = E\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Si \\(s^2 = \\text{Id}\\), \\(s\\) est sa propre réciproque (B). De plus tout vecteur \\(x\\) s'écrit \\(\\frac{x+s(x)}{2} + \\frac{x-s(x)}{2}\\), décomposition en somme directe des sous-espaces propres associés à 1 et -1 (A).",
            difficulty: 2,
            tags: ["symétrie"],
            formula: true
          },
          {
            id: "math_al_12",
            question: "Combien de vecteurs au maximum peut contenir une famille libre de \\(\\mathbb{R}^4\\) ?",
            options: ["A) 3", "B) 4", "C) 5", "D) Autant que l'on veut", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le cardinal d'une famille libre ne peut jamais dépasser la dimension de l'espace (4).",
            difficulty: 1,
            tags: ["famille libre"],
            formula: false
          },
          {
            id: "math_al_13",
            question: "Soit \\(f : E \\to F\\) linéaire et \\(g : F \\to G\\) linéaire. Si \\(g \\circ f\\) est injective, alors :",
            options: ["A) \\(f\\) est injective", "B) \\(g\\) est injective", "C) \\(f\\) est surjective", "D) \\(g\\) est surjective", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Si \\(f(x)=0\\), alors \\(g(f(x))=g(0)=0\\), donc par injectivité de \\(g \\circ f\\), \\(x=0\\). Ainsi \\(f\\) est injective.",
            difficulty: 2,
            tags: ["injectivité"],
            formula: true
          },
          {
            id: "math_al_14",
            question: "Quel est le rang de la matrice \\(\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 0 & 0 & 0 \\end{pmatrix}\\) ?",
            options: ["A) 0", "B) 1", "C) 2", "D) 3", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La deuxième ligne est égale à 2 fois la première, et la troisième est nulle. Il n'y a qu'une seule ligne indépendante non nulle, donc le rang est 1.",
            difficulty: 1,
            tags: ["rang"],
            formula: true
          },
          {
            id: "math_al_15",
            question: "Soit \\(f \\in \\mathcal{L}(\\mathbb{R}^3)\\) telle que \\(f^2 = 0\\). Que peut-on dire de \\(\\text{rg}(f)\\) ?",
            options: ["A) \\(\\text{rg}(f) \\le 1\\)", "B) \\(\\text{rg}(f) = 2\\)", "C) \\(\\text{rg}(f) = 3\\)", "D) \\(\\text{rg}(f) = 0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(f^2 = 0 \\iff \\text{Im}\\,f \\subset \\ker f\\), donc \\(\\text{rg}(f) \\le \\dim(\\ker f) = 3 - \\text{rg}(f) \\implies 2\\text{rg}(f) \\le 3 \\implies \\text{rg}(f) \\le 1\\).",
            difficulty: 3,
            tags: ["nilpotent", "rang"],
            formula: true
          },
          {
            id: "math_al_16",
            question: "Pour \\(P(X)=X^2-1\\), quelles égalités sont vraies ?",
            options: ["A) \\(P(1)=0\\)", "B) \\(X-1\\) divise \\(P\\)", "C) \\(P\\) est de degré 1", "D) \\(P(0)=1\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(P(1)=0\\), donc le théorème du facteur donne \\(P(X)=(X-1)(X+1)\\). Le degré est 2 et \\(P(0)=-1\\).",
            difficulty: 1,
            tags: ["polynômes", "factorisation"],
            formula: true
          },
          {
            id: "math_al_17",
            question: "Dans \\(\\mathbb{R}^2\\), soient \\(u=(1,2)\\) et \\(v=(2,-1)\\). Que peut-on conclure ?",
            options: ["A) \\(u\\cdot v=0\\)", "B) \\(u\\) et \\(v\\) sont orthogonaux", "C) \\(u\\) et \\(v\\) sont colinéaires", "D) \\(u=v\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(u\\cdot v=1\\times2+2\\times(-1)=0\\). Les vecteurs sont orthogonaux ; leurs normes valent aussi toutes deux \\(\\sqrt5\\).",
            difficulty: 1,
            tags: ["produit scalaire", "orthogonalité"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 9. MATRICES ET DÉTERMINANTS
      // =====================================================
      {
        id: "matrices",
        name: "Matrices et déterminants",
        icon: "🔢",
        theory: `<h3>1. Opérations sur les matrices</h3>
<ul>
  <li><strong>Produit matriciel :</strong> Non commutatif en général (\\(AB \\neq BA\\)). Associatif et distributif.</li>
  <li><strong>Transposée :</strong> \\((AB)^T = B^T A^T\\), \\((A^{-1})^T = (A^T)^{-1}\\).</li>
  <li><strong>Trace :</strong> \\(\\text{Tr}(A) = \\sum_{i=1}^n a_{ii}\\). Linéaire et vérifie \\(\\text{Tr}(AB) = \\text{Tr}(BA)\\).</li>
</ul>
<h3>2. Déterminants</h3>
<div class="formula-box">
  • Ordre 2 : \\(\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc\\)<br>
  • \\(\\det(AB) = \\det(A)\\det(B)\\) &nbsp;|&nbsp; \\(\\det(A^T) = \\det(A)\\) &nbsp;|&nbsp; \\(\\det(\\lambda A) = \\lambda^n \\det(A)\\)
</div>
<ul>
  <li>\\(A\\) est inversible \\(\\iff \\det(A) \\neq 0\\), et \\(\\det(A^{-1}) = \\frac{1}{\\det(A)}\\).</li>
  <li>Ajouter à une ligne une combinaison linéaire des autres ne change pas le déterminant. Échanger deux lignes multiplie le déterminant par \\(-1\\).</li>
</ul>
<h3>3. Systèmes linéaires</h3>
<p>Le système \\(AX = B\\) (avec \\(A \\in \\mathcal{M}_n(\\mathbb{K})\\)) admet une unique solution \\(X = A^{-1}B\\) si et seulement si \\(\\det(A) \\neq 0\\) (système de Cramer).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quand une matrice carrée est-elle inversible ?", back: "Si et seulement si son déterminant est non nul." },
          { id: "card_2", front: "Quelle propriété satisfait det(AB) ?", back: "det(AB)=det(A)det(B)." }
        ],
        questions: [
          {
            id: "math_mat_1",
            question: "Soit \\(A \\in \\mathcal{M}_3(\\mathbb{R})\\) telle que \\(\\det(A) = 2\\). Que vaut \\(\\det(3A)\\) ?",
            options: ["A) 6", "B) 18", "C) 54", "D) 27", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\det(\\lambda A) = \\lambda^n \\det(A)\\) où \\(n=3\\) est la taille de la matrice. Donc \\(\\det(3A) = 3^3 \\times 2 = 27 \\times 2 = 54\\).",
            difficulty: 1,
            tags: ["déterminant"],
            formula: true
          },
          {
            id: "math_mat_2",
            question: "Quelle est l'inverse de \\(A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}\\) ?",
            options: ["A) \\(\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}\\)", "B) \\(\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}\\)", "C) \\(\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}\\)", "D) \\(\\frac{1}{11}\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\det(A) = 2\\times 3 - 5\\times 1 = 1\\). La formule pour une matrice 2×2 est \\(\\frac{1}{\\det A}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} = \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}\\).",
            difficulty: 1,
            tags: ["matrice inverse"],
            formula: true
          },
          {
            id: "math_mat_3",
            question: "Soit \\(A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{pmatrix}\\). Que vaut \\(\\det(A)\\) ?",
            options: ["A) 11", "B) 24", "C) 10", "D) 0", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le déterminant d'une matrice triangulaire est le produit de ses éléments diagonaux : \\(1 \\times 4 \\times 6 = 24\\).",
            difficulty: 1,
            tags: ["déterminant"],
            formula: true
          },
          {
            id: "math_mat_4",
            question: "Si \\(A\\) et \\(B\\) sont deux matrices carrées d'ordre \\(n\\), quelles égalités sont TOUJOURS vraies ?",
            options: ["A) \\(\\text{Tr}(AB) = \\text{Tr}(BA)\\)", "B) \\(\\det(A+B) = \\det(A)+\\det(B)\\)", "C) \\(\\det(AB) = \\det(BA)\\)", "D) \\((AB)^T = A^T B^T\\)", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "La trace vérifie \\(\\text{Tr}(AB) = \\text{Tr}(BA)\\) et le déterminant vérifie \\(\\det(AB) = \\det(A)\\det(B) = \\det(BA)\\). En revanche, \\(\\det\\) n'est pas linéaire et \\((AB)^T = B^T A^T\\).",
            difficulty: 1,
            tags: ["trace", "déterminant"],
            formula: true
          },
          {
            id: "math_mat_5",
            question: "Soit \\(A\\) une matrice antisymétrique d'ordre 3 (\\(A^T = -A\\)). Que vaut \\(\\det(A)\\) ?",
            options: ["A) 1", "B) -1", "C) 0", "D) Dépend de A", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\det(A) = \\det(A^T) = \\det(-A) = (-1)^3 \\det(A) = -\\det(A)\\), donc \\(2\\det(A) = 0 \\implies \\det(A) = 0\\).",
            difficulty: 2,
            tags: ["antisymétrique", "déterminant"],
            formula: true
          },
          {
            id: "math_mat_6",
            question: "Si \\(A^2 - 3A + 2I = 0\\), alors \\(A\\) est inversible et \\(A^{-1}\\) vaut :",
            options: ["A) \\(\\frac{1}{2}(3I - A)\\)", "B) \\(3I - A\\)", "C) \\(\\frac{1}{2}(A - 3I)\\)", "D) \\(A - 3I\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(A(3I - A) = 2I \\iff A \\cdot \\frac{1}{2}(3I - A) = I\\), donc \\(A^{-1} = \\frac{1}{2}(3I - A)\\).",
            difficulty: 2,
            tags: ["polynôme annulateur", "inverse"],
            formula: true
          },
          {
            id: "math_mat_7",
            question: "Soit \\(A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\). Que vaut \\(A^n\\) pour \\(n \\in \\mathbb{N}\\) ?",
            options: ["A) \\(\\begin{pmatrix} 1 & n \\\\ 0 & 1 \\end{pmatrix}\\)", "B) \\(\\begin{pmatrix} 1 & 2^n \\\\ 0 & 1 \\end{pmatrix}\\)", "C) \\(\\begin{pmatrix} n & n \\\\ 0 & n \\end{pmatrix}\\)", "D) \\(\\begin{pmatrix} 1 & n^2 \\\\ 0 & 1 \\end{pmatrix}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(A = I + N\\) avec \\(N = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\) et \\(N^2 = 0\\). Par la formule du binôme de Newton, \\(A^n = I + nN = \\begin{pmatrix} 1 & n \\\\ 0 & 1 \\end{pmatrix}\\).",
            difficulty: 1,
            tags: ["puissance de matrice"],
            formula: true
          },
          {
            id: "math_mat_8",
            question: "Pour quelle valeur de \\(m\\) le système \\(\\begin{cases} x + my = 1 \\\\ mx + y = 1 \\end{cases}\\) n'est-il PAS de Cramer ?",
            options: ["A) \\(m = 0\\)", "B) \\(m = 1\\)", "C) \\(m = -1\\)", "D) \\(m = 2\\)", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "Le déterminant du système est \\(1 - m^2\\), qui s'annule pour \\(m = 1\\) et \\(m = -1\\).",
            difficulty: 1,
            tags: ["cramer"],
            formula: true
          },
          {
            id: "math_mat_9",
            question: "Que vaut le déterminant de Vandermonde \\(\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{vmatrix}\\) ?",
            options: ["A) 1", "B) 2", "C) 4", "D) 6", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(V(1,2,3) = (2-1)(3-1)(3-2) = 1 \\times 2 \\times 1 = 2\\).",
            difficulty: 2,
            tags: ["vandermonde"],
            formula: true
          },
          {
            id: "math_mat_10",
            question: "Si \\(A\\) est orthogonale (\\(A^T A = I\\)), alors \\(\\det(A)\\) vaut :",
            options: ["A) \\(1\\) ou \\(-1\\)", "B) Toujours \\(1\\)", "C) \\(0\\)", "D) \\(n\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(1 = \\det(I) = \\det(A^T A) = \\det(A)^2\\), donc \\(\\det(A) \\in \\{-1, 1\\}\\).",
            difficulty: 1,
            tags: ["orthogonale"],
            formula: true
          },
          {
            id: "math_mat_11",
            question: "Soit \\(A\\) une matrice de rang 1. Que vaut \\(A^2\\) ?",
            options: ["A) \\(\\text{Tr}(A) \\cdot A\\)", "B) \\(0\\)", "C) \\(A\\)", "D) \\(\\det(A) \\cdot I\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Toute matrice de rang 1 s'écrit \\(A = U V^T\\) (produit colonne × ligne). Alors \\(A^2 = U(V^T U)V^T = \\text{Tr}(A) \\cdot A\\).",
            difficulty: 3,
            tags: ["rang 1"],
            formula: true
          },
          {
            id: "math_mat_12",
            question: "Si \\(A\\) et \\(B\\) sont inversibles, que vaut \\((AB)^{-1}\\) ?",
            options: ["A) \\(A^{-1}B^{-1}\\)", "B) \\(B^{-1}A^{-1}\\)", "C) \\(A^T B^T\\)", "D) \\((BA)^{-1}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\((AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I\\).",
            difficulty: 1,
            tags: ["inverse"],
            formula: true
          },
          {
            id: "math_mat_13",
            question: "Que vaut \\(\\det\\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 1 & 0 & 0 \\end{pmatrix}\\) ?",
            options: ["A) 1", "B) -1", "C) 0", "D) 3", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "C'est un cycle de longueur 3 (signature \\((-1)^{3-1} = +1\\)), ou en développant par rapport à la 1ère ligne : \\(-1 \\cdot (0 - 1) = 1\\).",
            difficulty: 2,
            tags: ["déterminant"],
            formula: true
          },
          {
            id: "math_mat_14",
            question: "Soit \\(M = \\begin{pmatrix} 2 & 0 & 1 \\\\ 0 & 3 & 0 \\\\ 1 & 0 & 2 \\end{pmatrix}\\). Que vaut \\(\\text{Tr}(M)\\) ?",
            options: ["A) 5", "B) 7", "C) 9", "D) 11", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La trace est la somme des éléments diagonaux : \\(2 + 3 + 2 = 7\\).",
            difficulty: 1,
            tags: ["trace"],
            formula: true
          },
          {
            id: "math_mat_15",
            question: "Si \\(P\\) est inversible, la matrice \\(B = P^{-1} A P\\) a :",
            options: ["A) Même trace que A", "B) Même déterminant que A", "C) Mêmes coefficients que A", "D) Un rang différent de A", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Deux matrices semblables ont même rang, même trace et même déterminant.",
            difficulty: 1,
            tags: ["similitude"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 10. RÉDUCTION DES ENDOMORPHISMES
      // =====================================================
      {
        id: "reduction",
        name: "Réduction des endomorphismes",
        icon: "🎯",
        theory: `<h3>1. Valeurs propres et vecteurs propres</h3>
<p>Un scalaire \\(\\lambda \\in \\mathbb{K}\\) est valeur propre de \\(u \\in \\mathcal{L}(E)\\) s'il existe \\(x \\neq 0\\) tel que \\(u(x) = \\lambda x\\). L'ensemble \\(E_\\lambda = \\ker(u - \\lambda\\text{Id})\\) est le sous-espace propre associé.</p>
<ul>
  <li>Le <strong>polynôme caractéristique</strong> est \\(\\chi_A(\\lambda) = \\det(\\lambda I - A)\\) (ou \\(\\det(A - \\lambda I)\\)). Ses racines sont les valeurs propres de \\(A\\).</li>
  <li>La somme des valeurs propres (comptées avec multiplicité) vaut \\(\\text{Tr}(A)\\), et leur produit vaut \\(\\det(A)\\).</li>
</ul>
<h3>2. Diagonalisation</h3>
<p>Une matrice \\(A \\in \\mathcal{M}_n(\\mathbb{K})\\) est diagonalisable (\\(A = P D P^{-1}\\)) si et seulement si :</p>
<ul>
  <li>\\(\\chi_A\\) est scindé sur \\(\\mathbb{K}\\) ET pour chaque valeur propre \\(\\lambda\\), \\(\\dim(E_\\lambda) = m(\\lambda)\\) (multiplicité algébrique = géométrique).</li>
  <li><strong>Cas suffisant très utile :</strong> Si \\(A\\) possède \\(n\\) valeurs propres distinctes, \\(A\\) est diagonalisable.</li>
  <li><strong>Théorème spectral :</strong> Toute matrice symétrique réelle est diagonalisable dans une base orthonormée (\\(A = P D P^T\\) avec \\(P \\in O_n(\\mathbb{R})\\)).</li>
</ul>
<h3>3. Théorème de Cayley-Hamilton</h3>
<p>Tout endomorphisme (ou matrice carrée) annule son polynôme caractéristique : \\(\\chi_A(A) = 0\\).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Que signifie que λ est une valeur propre de A ?", back: "Il existe x≠0 tel que Ax=λx, donc Ker(A−λI)≠{0}." },
          { id: "card_2", front: "Quelle condition garantit la diagonalisabilité ?", back: "Une matrice n×n possédant n valeurs propres distinctes est diagonalisable." }
        ],
        questions: [
          {
            id: "math_red_1",
            question: "Quelles sont les valeurs propres de \\(A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\) ?",
            options: ["A) 1 et 3", "B) 2 et 2", "C) 0 et 4", "D) -1 et 3", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\text{Tr}(A) = 4\\) et \\(\\det(A) = 4 - 1 = 3\\). Les valeurs propres vérifient \\(\\lambda_1 + \\lambda_2 = 4\\) et \\(\\lambda_1 \\lambda_2 = 3\\), donc 1 et 3.",
            difficulty: 1,
            tags: ["valeurs propres"],
            formula: true
          },
          {
            id: "math_red_2",
            question: "La matrice \\(A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\) est :",
            options: ["A) Diagonalisable sur \\(\\mathbb{R}\\)", "B) Diagonalisable sur \\(\\mathbb{C}\\)", "C) Non diagonalisable", "D) Inversible", "E) Aucune de ces réponses"],
            correct: [2, 3],
            explanation: "\\(\\det(A) = 1 \\neq 0\\) donc inversible. Son unique valeur propre est 1 (multiplicité 2), mais \\(\\text{rg}(A-I) = 1\\) donc \\(\\dim E_1 = 2 - 1 = 1 \\neq 2\\). Elle n'est pas diagonalisable (même sur \\(\\mathbb{C}\\)).",
            difficulty: 1,
            tags: ["diagonalisation"],
            formula: true
          },
          {
            id: "math_red_3",
            question: "Toute matrice symétrique réelle est :",
            options: ["A) Inversible", "B) Diagonalisable sur \\(\\mathbb{R}\\)", "C) Orthogonale", "D) À valeurs propres positives", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "C'est le théorème spectral : toute matrice symétrique réelle est orthogonalement diagonalisable sur \\(\\mathbb{R}\\).",
            difficulty: 1,
            tags: ["théorème spectral"],
            formula: false
          },
          {
            id: "math_red_4",
            question: "Si \\(\\lambda\\) est valeur propre de \\(A\\), que peut-on dire de \\(\\lambda^2\\) ?",
            options: ["A) C'est une valeur propre de \\(A^2\\)", "B) \\(A^2\\) n'a pas de valeur propre", "C) \\(\\lambda^2 = 0\\)", "D) Cela dépend de A", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Si \\(Ax = \\lambda x\\) avec \\(x \\neq 0\\), alors \\(A^2 x = A(\\lambda x) = \\lambda A x = \\lambda^2 x\\).",
            difficulty: 1,
            tags: ["valeurs propres"],
            formula: true
          },
          {
            id: "math_red_5",
            question: "Soit \\(A \\in \\mathcal{M}_3(\\mathbb{R})\\) de polynôme caractéristique \\(\\chi_A(X) = X^3 - 6X^2 + 11X - 6\\). Que vaut \\(\\det(A)\\) ?",
            options: ["A) -6", "B) 6", "C) 11", "D) -11", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Les racines sont 1, 2, 3, donc \\(\\det(A) = 1 \\times 2 \\times 3 = 6\\) (ou avec \\(\\chi_A(X) = \\det(XI - A)\\), \\(\\chi_A(0) = (-1)^3 \\det(A) = -6 \\implies \\det(A) = 6\\)).",
            difficulty: 2,
            tags: ["polynôme caractéristique"],
            formula: true
          },
          {
            id: "math_red_6",
            question: "Quelles sont les valeurs propres possibles d'un projecteur \\(p\\) ?",
            options: ["A) 0 et 1 uniquement", "B) 1 et -1", "C) 0 uniquement", "D) N'importe quel réel", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(p^2 - p = 0\\), donc le polynôme \\(X(X-1)\\) annule \\(p\\). Les valeurs propres sont racines de ce polynôme, donc dans \\(\\{0, 1\\}\\).",
            difficulty: 1,
            tags: ["projecteur"],
            formula: true
          },
          {
            id: "math_red_7",
            question: "D'après le théorème de Cayley-Hamilton, si \\(\\chi_A(X) = X^2 - 5X + 4\\), alors :",
            options: ["A) \\(A^2 - 5A + 4I = 0\\)", "B) \\(A^2 + 5A + 4I = 0\\)", "C) \\(A = 5I\\)", "D) \\(A\\) n'est pas inversible", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Cayley-Hamilton affirme que \\(\\chi_A(A) = 0\\), soit \\(A^2 - 5A + 4I = 0\\).",
            difficulty: 1,
            tags: ["cayley-hamilton"],
            formula: true
          },
          {
            id: "math_red_8",
            question: "Une matrice nilpotente non nulle (\\(A^k = 0\\)) :",
            options: ["A) A 0 pour unique valeur propre", "B) Est diagonalisable", "C) N'est jamais diagonalisable", "D) Est inversible", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "Si \\(Ax = \\lambda x\\), alors \\(0 = A^k x = \\lambda^k x \\implies \\lambda = 0\\). Si elle était diagonalisable, elle serait semblable à la matrice nulle, donc nulle.",
            difficulty: 2,
            tags: ["nilpotent"],
            formula: true
          },
          {
            id: "math_red_9",
            question: "Soit \\(A\\) une matrice \\(3\\times 3\\) dont les valeurs propres sont \\(1, 2, 3\\). Alors \\(A\\) est :",
            options: ["A) Diagonalisable", "B) Inversible", "C) De trace 6", "D) Symétrique", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(A\\) a 3 valeurs propres distinctes en dimension 3, donc elle est diagonalisable. Aucune n'est nulle donc elle est inversible (et sa trace vaut 6, donc A, B, C sont vraies).",
            difficulty: 1,
            tags: ["diagonalisation"],
            formula: true
          },
          {
            id: "math_red_10",
            question: "La matrice de rotation dans \\(\\mathbb{R}^2\\) d'angle \\(\\pi/2\\), \\(R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\), est diagonalisable :",
            options: ["A) Sur \\(\\mathbb{R}\\) et sur \\(\\mathbb{C}\\)", "B) Sur \\(\\mathbb{R}\\) uniquement", "C) Sur \\(\\mathbb{C}\\) uniquement", "D) Nulle part", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\chi_R(X) = X^2 + 1\\) n'a pas de racine réelle (valeurs propres \\(\\pm i\\) sur \\(\\mathbb{C}\\), distinctes donc diagonalisable sur \\(\\mathbb{C}\\)).",
            difficulty: 2,
            tags: ["diagonalisation"],
            formula: true
          },
          {
            id: "math_red_11",
            question: "Soit \\(A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}\\). Quelles sont ses valeurs propres ?",
            options: ["A) 0 (double) et 3 (simple)", "B) 1 (triple)", "C) 0 (simple) et 3 (double)", "D) 0 (double) et 1 (simple)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\text{rg}(A) = 1\\) donc \\(\\dim(\\ker A) = 3 - 1 = 2\\) : 0 est valeur propre d'ordre au moins 2. Comme \\(\\text{Tr}(A) = 3\\), la troisième valeur propre est 3.",
            difficulty: 2,
            tags: ["valeurs propres", "rang"],
            formula: true
          },
          {
            id: "math_red_12",
            question: "Une matrice réelle \\(n \\times n\\) est trigonalisable sur \\(\\mathbb{C}\\) :",
            options: ["A) Toujours", "B) Seulement si elle est symétrique", "C) Seulement si elle est inversible", "D) Jamais", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Tout polynôme étant scindé sur \\(\\mathbb{C}\\) (théorème de d'Alembert-Gauss), toute matrice carrée est trigonalisable sur \\(\\mathbb{C}\\).",
            difficulty: 1,
            tags: ["trigonalisation"],
            formula: false
          },
          {
            id: "math_red_13",
            question: "Si \\(x_1, x_2\\) sont des vecteurs propres associés à deux valeurs propres distinctes \\(\\lambda_1 \\neq \\lambda_2\\), alors :",
            options: ["A) \\((x_1, x_2)\\) est liée", "B) \\((x_1, x_2)\\) est libre", "C) \\(x_1 \\perp x_2\\) toujours", "D) \\(\\lambda_1 + \\lambda_2 = 0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Des sous-espaces propres associés à des valeurs propres distinctes sont toujours en somme directe, donc la famille \\((x_1, x_2)\\) est libre.",
            difficulty: 1,
            tags: ["sous-espaces propres"],
            formula: false
          },
          {
            id: "math_red_14",
            question: "Si \\(A\\) est inversible et \\(\\lambda\\) est valeur propre de \\(A\\), quelle est la valeur propre correspondante de \\(A^{-1}\\) ?",
            options: ["A) \\(-\\lambda\\)", "B) \\(1/\\lambda\\)", "C) \\(\\lambda\\)", "D) \\(\\lambda^2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(Ax = \\lambda x \\implies x = \\lambda A^{-1}x \\implies A^{-1}x = \\frac{1}{\\lambda}x\\) (car \\(\\lambda \\neq 0\\) puisque \\(A\\) est inversible).",
            difficulty: 1,
            tags: ["valeurs propres"],
            formula: true
          },
          {
            id: "math_red_15",
            question: "Pour \\(A = \\begin{pmatrix} 3 & 0 \\\\ 4 & 3 \\end{pmatrix}\\), la dimension de \\(E_3\\) vaut :",
            options: ["A) 0", "B) 1", "C) 2", "D) 3", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(A - 3I = \\begin{pmatrix} 0 & 0 \\\\ 4 & 0 \\end{pmatrix}\\) est de rang 1, donc \\(\\dim E_3 = 2 - 1 = 1\\).",
            difficulty: 1,
            tags: ["sous-espace propre"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 11. PROBABILITÉS
      // =====================================================
      {
        id: "probabilites",
        name: "Probabilités",
        icon: "🎲",
        theory: `<h3>1. Dénombrement</h3>
<ul>
  <li><strong>Permutations de \\(n\\) éléments :</strong> \\(n!\\).</li>
  <li><strong>Arrangements (ordre important) :</strong> \\(A_n^p = \\frac{n!}{(n-p)!}\\).</li>
  <li><strong>Combinaisons (ordre indifférent) :</strong> \\(\\binom{n}{p} = \\frac{n!}{p!(n-p)!}\\).</li>
</ul>
<h3>2. Probabilités conditionnelles et Bayes</h3>
<div class="formula-box">
  \\(P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}\\) &nbsp;|&nbsp; Formule des probabilités totales : \\(P(A) = \\sum_i P(B_i)P(A \\mid B_i)\\)<br>
  Formule de Bayes : \\(P(B_k \\mid A) = \\frac{P(B_k)P(A \\mid B_k)}{\\sum_i P(B_i)P(A \\mid B_i)}\\)
</div>
<h3>3. Variables aléatoires discrètes</h3>
<ul>
  <li><strong>Espérance :</strong> \\(E(X) = \\sum_k x_k P(X = x_k)\\) (linéaire).</li>
  <li><strong>Variance :</strong> \\(V(X) = E(X^2) - E(X)^2 = E((X - E(X))^2)\\). Pour \\(X,Y\\) indépendantes : \\(V(X+Y) = V(X) + V(Y)\\).</li>
  <li><strong>Inégalité de Bienaymé-Tchebychev :</strong> \\(P(|X - E(X)| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}\\).</li>
</ul>
<h3>4. Lois usuelles</h3>
<ul>
  <li><strong>Bernoulli \\(\\mathcal{B}(p)\\) :</strong> \\(E(X) = p\\), \\(V(X) = p(1-p)\\).</li>
  <li><strong>Binomiale \\(\\mathcal{B}(n,p)\\) :</strong> \\(P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}\\), \\(E(X)=np\\), \\(V(X)=np(1-p)\\).</li>
  <li><strong>Géométrique \\(\\mathcal{G}(p)\\) :</strong> \\(P(X=k) = p(1-p)^{k-1}\\), \\(E(X) = \\frac{1}{p}\\), \\(V(X) = \\frac{1-p}{p^2}\\).</li>
  <li><strong>Poisson \\(\\mathcal{P}(\\lambda)\\) :</strong> \\(P(X=k) = e^{-\\lambda}\\frac{\\lambda^k}{k!}\\), \\(E(X) = V(X) = \\lambda\\).</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle est la formule des probabilités totales ?", back: "Pour une partition (Aᵢ), P(B)=ΣᵢP(B|Aᵢ)P(Aᵢ)." },
          { id: "card_2", front: "Quand A et B sont-ils indépendants ?", back: "Lorsque P(A∩B)=P(A)P(B), équivalent à P(A|B)=P(A) si P(B)>0." }
        ],
        questions: [
          {
            id: "math_prob_1",
            question: "On lance 3 fois une pièce équilibrée. Quelle est la probabilité d'obtenir exactement 2 fois Pile ?",
            options: ["A) \\(\\frac{1}{8}\\)", "B) \\(\\frac{3}{8}\\)", "C) \\(\\frac{1}{2}\\)", "D) \\(\\frac{1}{4}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Loi binomiale \\(\\mathcal{B}(3, 1/2)\\) : \\(P(X=2) = \\binom{3}{2} \\left(\\frac{1}{2}\\right)^3 = \\frac{3}{8}\\).",
            difficulty: 1,
            tags: ["binomiale"],
            formula: true
          },
          {
            id: "math_prob_2",
            question: "Soient \\(A\\) et \\(B\\) indépendants avec \\(P(A)=0.4\\) et \\(P(B)=0.5\\). Que vaut \\(P(A \\cup B)\\) ?",
            options: ["A) 0.9", "B) 0.7", "C) 0.2", "D) 0.8", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(P(A \\cap B) = P(A)P(B) = 0.2\\), donc \\(P(A \\cup B) = P(A)+P(B)-P(A\\cap B) = 0.4 + 0.5 - 0.2 = 0.7\\).",
            difficulty: 1,
            tags: ["indépendance"],
            formula: true
          },
          {
            id: "math_prob_3",
            question: "Soit \\(X \\sim \\mathcal{P}(\\lambda)\\) (loi de Poisson). Que vaut \\(E(X^2)\\) ?",
            options: ["A) \\(\\lambda\\)", "B) \\(\\lambda^2\\)", "C) \\(\\lambda + \\lambda^2\\)", "D) \\(2\\lambda\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(V(X) = E(X^2) - E(X)^2 \\implies E(X^2) = V(X) + E(X)^2 = \\lambda + \\lambda^2\\).",
            difficulty: 2,
            tags: ["poisson", "variance"],
            formula: true
          },
          {
            id: "math_prob_4",
            question: "Combien d'anagrammes distincts peut-on former avec les lettres du mot ENAC ?",
            options: ["A) 4", "B) 12", "C) 24", "D) 16", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Les 4 lettres sont distinctes, donc il y a \\(4! = 24\\) permutations.",
            difficulty: 1,
            tags: ["dénombrement"],
            formula: true
          },
          {
            id: "math_prob_5",
            question: "On tire successivement et sans remise 2 cartes d'un jeu de 32 cartes. Probabilité d'avoir 2 As ?",
            options: ["A) \\(\\frac{4}{32} \\times \\frac{3}{31}\\)", "B) \\(\\frac{3}{248}\\)", "C) \\((\\frac{4}{32})^2\\)", "D) \\(\\frac{1}{64}\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(\\frac{\\binom{4}{2}}{\\binom{32}{2}} = \\frac{4 \\times 3}{32 \\times 31} = \\frac{12}{992} = \\frac{3}{248}\\).",
            difficulty: 2,
            tags: ["dénombrement"],
            formula: true
          },
          {
            id: "math_prob_6",
            question: "Une variable aléatoire \\(X\\) suit une loi géométrique \\(\\mathcal{G}(1/4)\\). Que vaut son espérance \\(E(X)\\) ?",
            options: ["A) \\(1/4\\)", "B) \\(4\\)", "C) \\(3\\)", "D) \\(12\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Pour une loi géométrique de paramètre \\(p\\), \\(E(X) = \\frac{1}{p} = 4\\).",
            difficulty: 1,
            tags: ["loi géométrique"],
            formula: true
          },
          {
            id: "math_prob_7",
            question: "Si \\(V(X) = 4\\), que vaut \\(V(3X - 5)\\) ?",
            options: ["A) 12", "B) 7", "C) 36", "D) 31", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(V(aX+b) = a^2 V(X) = 3^2 \\times 4 = 36\\).",
            difficulty: 1,
            tags: ["variance"],
            formula: true
          },
          {
            id: "math_prob_8",
            question: "Une urne contient 3 boules rouges et 2 vertes. Une autre contient 1 rouge et 4 vertes. On choisit une urne au hasard et on tire une boule rouge. Probabilité qu'elle vienne de la 1ère urne ?",
            options: ["A) \\(\\frac{3}{4}\\)", "B) \\(\\frac{3}{5}\\)", "C) \\(\\frac{1}{2}\\)", "D) \\(\\frac{2}{3}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Formule de Bayes : \\(P(U_1 \\mid R) = \\frac{\\frac{1}{2} \\cdot \\frac{3}{5}}{\\frac{1}{2} \\cdot \\frac{3}{5} + \\frac{1}{2} \\cdot \\frac{1}{5}} = \\frac{3}{3+1} = \\frac{3}{4}\\).",
            difficulty: 2,
            tags: ["bayes"],
            formula: true
          },
          {
            id: "math_prob_9",
            question: "Si \\(X \\sim \\mathcal{B}(10, 0.2)\\) et \\(Y \\sim \\mathcal{B}(5, 0.2)\\) sont indépendantes, quelle est la loi de \\(X + Y\\) ?",
            options: ["A) \\(\\mathcal{B}(15, 0.4)\\)", "B) \\(\\mathcal{B}(15, 0.2)\\)", "C) \\(\\mathcal{B}(50, 0.2)\\)", "D) Pas une loi binomiale", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La somme de deux binomiales indépendantes de même paramètre \\(p\\) suit une loi binomiale \\(\\mathcal{B}(n_1+n_2, p) = \\mathcal{B}(15, 0.2)\\).",
            difficulty: 1,
            tags: ["binomiale"],
            formula: true
          },
          {
            id: "math_prob_10",
            question: "La probabilité d'obtenir au moins un 6 en lançant 2 fois un dé équilibré vaut :",
            options: ["A) \\(\\frac{1}{3}\\)", "B) \\(\\frac{11}{36}\\)", "C) \\(\\frac{25}{36}\\)", "D) \\(\\frac{1}{6}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Événement contraire (aucun 6) : \\((5/6)^2 = 25/36\\). Donc \\(P = 1 - 25/36 = 11/36\\).",
            difficulty: 1,
            tags: ["événement contraire"],
            formula: true
          },
          {
            id: "math_prob_11",
            question: "Soit \\(X\\) une VA telle que \\(E(X)=10\\) et \\(V(X)=2\\). Par Bienaymé-Tchebychev, \\(P(|X-10| \\ge 2)\\) est majoré par :",
            options: ["A) \\(0.5\\)", "B) \\(1\\)", "C) \\(0.25\\)", "D) \\(0.2\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(P(|X-E(X)| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2} = \\frac{2}{2^2} = 0.5\\).",
            difficulty: 2,
            tags: ["tchebychev"],
            formula: true
          },
          {
            id: "math_prob_12",
            question: "Combien de comités de 3 personnes peut-on former parmi 6 personnes ?",
            options: ["A) 18", "B) 20", "C) 120", "D) 36", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\binom{6}{3} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20\\).",
            difficulty: 1,
            tags: ["combinaisons"],
            formula: true
          },
          {
            id: "math_prob_13",
            question: "La loi géométrique est dite « sans mémoire », c'est-à-dire :",
            options: ["A) \\(P(X > n+m \\mid X > n) = P(X > m)\\)", "B) \\(P(X=n) = 1/n\\)", "C) \\(E(X) = V(X)\\)", "D) \\(X\\) est bornée", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(P(X > n+m \\mid X > n) = \\frac{q^{n+m}}{q^n} = q^m = P(X > m)\\), propriété caractéristique de l'absence de mémoire.",
            difficulty: 2,
            tags: ["loi géométrique"],
            formula: true
          },
          {
            id: "math_prob_14",
            question: "Si \\(P(A \\mid B) = P(A)\\) (avec \\(P(B)>0\\)), alors :",
            options: ["A) \\(A\\) et \\(B\\) sont incompatibles", "B) \\(A\\) et \\(B\\) sont indépendants", "C) \\(A = B\\)", "D) \\(P(A)=0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(P(A \\mid B) = \\frac{P(A\\cap B)}{P(B)} = P(A) \\iff P(A\\cap B) = P(A)P(B)\\), définition de l'indépendance.",
            difficulty: 1,
            tags: ["indépendance"],
            formula: true
          },
          {
            id: "math_prob_15",
            question: "Soit \\(X\\) prenant les valeurs \\(-1, 0, 1\\) avec probabilités \\(0.2, 0.5, 0.3\\). Que vaut \\(E(X)\\) ?",
            options: ["A) 0", "B) 0.1", "C) 0.5", "D) -0.1", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(E(X) = (-1)(0.2) + 0(0.5) + 1(0.3) = -0.2 + 0.3 = 0.1\\).",
            difficulty: 1,
            tags: ["espérance"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 12. RAISONNEMENT, ENSEMBLES ET APPLICATIONS
      // =====================================================
      {
        id: "logique_ensembles",
        name: "Raisonnement et ensembles",
        icon: "🧠",
        theory: `<h3>1. Objectifs du chapitre</h3>
<p>Maîtriser la logique mathématique (quantificateurs, négation, contraposée, absurde, récurrence) et le vocabulaire des ensembles et applications (injectivité, surjectivité, bijectivité, image directe/réciproque).</p>
<h3>2. Logique et modes de raisonnement</h3>
<ul>
  <li><strong>Négation des quantificateurs :</strong> La négation de « \\(\\forall x \\in E, P(x)\\) » est « \\(\\exists x \\in E, \\text{non } P(x)\\) ».</li>
  <li><strong>Implication et contraposée :</strong> \\((P \\implies Q)\\) est équivalente à sa contraposée \\((\\text{non } Q \\implies \\text{non } P)\\), mais PAS à sa réciproque \\((Q \\implies P)\\). Négation de \\((P \\implies Q)\\) : \\(P \\text{ et (non } Q)\\).</li>
  <li><strong>Récurrence (simple, double, forte) :</strong> Initialisation (attention au rang initial !) + hérédité + conclusion.</li>
</ul>
<h3>3. Ensembles et applications</h3>
<div class="formula-box">
  • <strong>Lois de Morgan :</strong> \\(\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}\\), &nbsp; \\(\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}\\)<br>
  • <strong>Cardinal d'un ensemble des parties :</strong> \\(\\text{Card}(\\mathcal{P}(E)) = 2^{\\text{Card}(E)}\\)
</div>
<ul>
  <li><strong>Injective :</strong> \\(f(x_1) = f(x_2) \\implies x_1 = x_2\\) (tout élément de l'arrivée a au plus un antécédent).</li>
  <li><strong>Surjective :</strong> \\(\\forall y \\in F, \\exists x \\in E, y = f(x)\\) (tout élément de l'arrivée a au moins un antécédent).</li>
  <li><strong>Bijective :</strong> injective et surjective (exactement un antécédent). Si \\(g \\circ f\\) est injective, \\(f\\) est injective ; si \\(g \\circ f\\) est surjective, \\(g\\) est surjective.</li>
</ul>
<h3>4. Exemple guidé &amp; Piège classique</h3>
<p><strong>Exemple :</strong> Montrer que \\(f : \\mathbb{R} \\to \\mathbb{R}, x \\mapsto 2x + 3\\) est bijective. Pour tout \\(y \\in \\mathbb{R}\\), l'équation \\(2x+3=y\\) admet l'unique solution \\(x = \\frac{y-3}{2} \\in \\mathbb{R}\\), donc \\(f\\) est bijective.</p>
<p><strong>Piège classique :</strong> Confondre \\(f^{-1}(B)\\) (image réciproque, toujours définie même si \\(f\\) n'est pas bijective) avec la fonction réciproque. De plus, \\(f(A \\cap B) \\subset f(A) \\cap f(B)\\) sans égalité en général (égalité si \\(f\\) est injective).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle est la négation de « pour tout x, P(x) » ?", back: "« Il existe x tel que non P(x) »." },
          { id: "card_2", front: "Quelle est la loi de De Morgan pour une intersection ?", back: "(A∩B)ᶜ=Aᶜ∪Bᶜ." }
        ],
        questions: [
          {
            id: "math_log_1",
            question: "Quelle est la négation de la proposition « \\(\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y > 0\\) » ?",
            options: ["A) \\(\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0\\)", "B) \\(\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y \\le 0\\)", "C) \\(\\exists x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y \\le 0\\)", "D) \\(\\forall x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y < 0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "On inverse chaque quantificateur (\\(\\forall \\leftrightarrow \\exists\\)) et on nie la propriété finale (\\(>0\\) devient \\(\\le 0\\)).",
            difficulty: 1,
            tags: ["quantificateurs", "négation"],
            formula: true
          },
          {
            id: "math_log_2",
            question: "Quelle proposition est logiquement équivalente à « \\(P \\implies Q\\) » ?",
            options: ["A) \\(Q \\implies P\\)", "B) \\(\\text{non } Q \\implies \\text{non } P\\)", "C) \\((\\text{non } P) \\text{ ou } Q\\)", "D) \\(P \\text{ et } (\\text{non } Q)\\)", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "Une implication est équivalente à sa contraposée (B) ainsi qu'à « (non P) ou Q » (C). D est sa négation et A sa réciproque.",
            difficulty: 1,
            tags: ["implication", "contraposée"],
            formula: false
          },
          {
            id: "math_log_3",
            question: "Soit \\(E = \\{1, 2, 3, 4\\}\\). Combien d'éléments possède l'ensemble des parties \\(\\mathcal{P}(E)\\) ?",
            options: ["A) 4", "B) 8", "C) 16", "D) 24", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Pour un ensemble à \\(n\\) éléments, \\(\\text{Card}(\\mathcal{P}(E)) = 2^n = 2^4 = 16\\).",
            difficulty: 1,
            tags: ["ensembles", "cardinal"],
            formula: true
          },
          {
            id: "math_log_4",
            question: "Soit \\(f : \\mathbb{R} \\to \\mathbb{R}\\) définie par \\(f(x) = x^2\\). Cette application est :",
            options: ["A) Injective", "B) Surjective", "C) Bijective", "D) Ni injective ni surjective", "E) Aucune de ces réponses"],
            correct: [3],
            explanation: "\\(f(-1) = f(1) = 1\\) donc non injective. De plus \\(-1\\) n'a pas d'antécédent réel donc non surjective.",
            difficulty: 1,
            tags: ["applications"],
            formula: true
          },
          {
            id: "math_log_5",
            question: "Si \\(f : E \\to F\\) et \\(g : F \\to G\\) sont telles que \\(g \\circ f\\) est surjective, que peut-on toujours affirmer ?",
            options: ["A) \\(f\\) est surjective", "B) \\(g\\) est surjective", "C) \\(f\\) est injective", "D) \\(g\\) est injective", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Pour tout \\(z \\in G\\), il existe \\(x \\in E\\) tel que \\(g(f(x)) = z\\). En posant \\(y = f(x) \\in F\\), on a \\(g(y) = z\\), donc \\(g\\) est surjective.",
            difficulty: 2,
            tags: ["composition", "surjectivité"],
            formula: true
          },
          {
            id: "math_log_6",
            question: "Soient \\(A, B \\subset E\\). La différence symétrique \\(A \\Delta B = (A \\setminus B) \\cup (B \\setminus A)\\) est aussi égale à :",
            options: ["A) \\((A \\cup B) \\setminus (A \\cap B)\\)", "B) \\((A \\cap B) \\setminus (A \\cup B)\\)", "C) \\(\\overline{A} \\cap \\overline{B}\\)", "D) \\(A \\cup B\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "La différence symétrique regroupe les éléments appartenant à exactement un des deux ensembles : ceux de l'union privés de l'intersection.",
            difficulty: 2,
            tags: ["ensembles"],
            formula: true
          },
          {
            id: "math_log_7",
            question: "Pour deux ensembles finis \\(A\\) et \\(B\\), que vaut \\(\\text{Card}(A \\cup B)\\) ?",
            options: ["A) \\(\\text{Card}(A) + \\text{Card}(B)\\)", "B) \\(\\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)\\)", "C) \\(\\text{Card}(A) \\times \\text{Card}(B)\\)", "D) \\(\\text{Card}(A) - \\text{Card}(B)\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Formule du crible (Poincaré) pour deux ensembles : on soustrait l'intersection comptée deux fois.",
            difficulty: 1,
            tags: ["cardinal"],
            formula: true
          },
          {
            id: "math_log_8",
            question: "L'application \\(f : \\mathbb{R} \\to ]0, +\\infty[\\) définie par \\(f(x) = e^x\\) est :",
            options: ["A) Injective", "B) Surjective", "C) Bijective", "D) Non injective", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "L'exponentielle est strictement croissante (injective) et prend toutes les valeurs de \\(]0, +\\infty[\\) (surjective) : elle est bijective (A, B et C sont vraies ; au format 2 réponses max, A et B sont exactes).",
            difficulty: 1,
            tags: ["bijection"],
            formula: true
          },
          {
            id: "math_log_9",
            question: "Une relation binaire \\(\\mathcal{R}\\) sur \\(E\\) est une relation d'équivalence si elle est :",
            options: ["A) Réflexive, symétrique et transitive", "B) Réflexive, antisymétrique et transitive", "C) Symétrique et transitive uniquement", "D) Totale uniquement", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Une relation d'équivalence est réflexive, symétrique et transitive (A). B définit une relation d'ordre.",
            difficulty: 1,
            tags: ["relations"],
            formula: false
          },
          {
            id: "math_log_10",
            question: "Soit \\(f : E \\to F\\) et \\(A, B \\subset E\\). Quelle inclusion ou égalité est TOUJOURS vraie ?",
            options: ["A) \\(f(A \\cup B) = f(A) \\cup f(B)\\)", "B) \\(f(A \\cap B) = f(A) \\cap f(B)\\)", "C) \\(f(A \\cap B) \\subset f(A) \\cap f(B)\\)", "D) \\(f^{-1}(f(A)) = A\\)", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "L'image directe commute toujours avec l'union (A), mais pour l'intersection on n'a en général que l'inclusion \\(f(A \\cap B) \\subset f(A) \\cap f(B)\\) (C).",
            difficulty: 2,
            tags: ["image directe"],
            formula: true
          },
          {
            id: "math_log_11",
            question: "Combien d'applications existe-t-il d'un ensemble \\(E\\) de cardinal 3 vers un ensemble \\(F\\) de cardinal 2 ?",
            options: ["A) 6", "B) 8", "C) 9", "D) 5", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Pour chacun des 3 éléments de \\(E\\), on a 2 choix dans \\(F\\), soit \\(2^3 = 8\\) applications.",
            difficulty: 2,
            tags: ["dénombrement", "applications"],
            formula: true
          },
          {
            id: "math_log_12",
            question: "Soit \\(f : E \\to E\\) telle que \\(f \\circ f = \\text{Id}_E\\) (involution). Alors \\(f\\) est :",
            options: ["A) Bijective", "B) Égale à \\(f^{-1}\\)", "C) Constante", "D) Nulle", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Comme \\(f \\circ f = \\text{Id}_E\\), \\(f\\) est inversible à gauche et à droite par elle-même : \\(f\\) est bijective et \\(f^{-1} = f\\).",
            difficulty: 2,
            tags: ["involution", "bijection"],
            formula: true
          },
          {
            id: "math_log_13",
            question: "Laquelle de ces assertions est FAUSSE ?",
            options: ["A) \\(\\forall n \\in \\mathbb{N}, n^2 \\ge n\\)", "B) \\(\\exists x \\in \\mathbb{R}, x^2 = -1\\)", "C) \\(\\forall x \\in \\mathbb{R}, e^x > 0\\)", "D) \\(\\exists n \\in \\mathbb{N}, 2n + 1 = 5\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Dans \\(\\mathbb{R}\\), le carré d'un nombre est toujours positif ou nul, donc \\(x^2 = -1\\) n'a aucune solution réelle.",
            difficulty: 1,
            tags: ["logique"],
            formula: true
          },
          {
            id: "math_log_14",
            question: "Si \\(E\\) et \\(F\\) sont finis de même cardinal, alors une application \\(f : E \\to F\\) est bijective :",
            options: ["A) Si et seulement si elle est injective", "B) Si et seulement si elle est surjective", "C) Uniquement si \\(E = F\\)", "D) Jamais", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Entre deux ensembles finis de même cardinal, injectivité \\(\\iff\\) surjectivité \\(\\iff\\) bijectivité.",
            difficulty: 1,
            tags: ["cardinal", "bijection"],
            formula: false
          },
          {
            id: "math_log_15",
            question: "Dans un raisonnement par récurrence, si l'hérédité « \\(P(n) \\implies P(n+1)\\) » est vraie pour tout \\(n \\ge 0\\) mais que \\(P(0)\\) est fausse, alors :",
            options: ["A) \\(P(n)\\) est vraie pour tout \\(n \\ge 1\\)", "B) On ne peut rien conclure sur \\(P(n)\\)", "C) \\(P(n)\\) est forcément fausse pour tout \\(n\\)", "D) \\(P(1)\\) est vraie", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Sans initialisation vraie, l'hérédité seule ne permet pas de conclure (par exemple \\(n = n+1\\) est héréditaire, pourtant toujours fausse ; autre exemple : \\(n \\ge 5\\) est héréditaire, fausse en 0 mais vraie à partir de 5).",
            difficulty: 2,
            tags: ["récurrence"],
            formula: false
          }
        ]
      },
      // =====================================================
      // 13. CALCUL ALGÉBRIQUE, TRIGONOMÉTRIE ET INÉGALITÉS
      // =====================================================
      {
        id: "calcul_trigo",
        name: "Calcul algébrique et trigonométrie",
        icon: "📐",
        theory: `<h3>1. Objectifs du chapitre</h3>
<p>Automatiser le calcul sans calculatrice : sommes télescopiques, binôme de Newton, inégalités fondamentales et formules trigonométriques.</p>
<h3>2. Sommes usuelles et binôme</h3>
<div class="formula-box">
  \\(\\sum_{k=1}^n k = \\frac{n(n+1)}{2}\\), &nbsp; \\(\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}\\), &nbsp; \\(\\sum_{k=1}^n k^3 = \\left(\\frac{n(n+1)}{2}\\right)^2\\)<br>
  \\(\\sum_{k=0}^n q^k = \\frac{1 - q^{n+1}}{1 - q}\\) (\\(q \\neq 1\\)) &nbsp;|&nbsp; \\((a+b)^n = \\sum_{k=0}^n \\binom{n}{k} a^k b^{n-k}\\)
</div>
<h3>3. Inégalités classiques</h3>
<ul>
  <li><strong>Inégalité triangulaire :</strong> \\(||x| - |y|| \\le |x + y| \\le |x| + |y|\\).</li>
  <li><strong>Inégalité de Cauchy-Schwarz :</strong> \\(\\left(\\sum_{k=1}^n x_k y_k\\right)^2 \\le \\left(\\sum_{k=1}^n x_k^2\\right)\\left(\\sum_{k=1}^n y_k^2\\right)\\).</li>
  <li><strong>Inégalité arithmético-géométrique :</strong> Pour \\(a, b \\ge 0\\), \\(\\sqrt{ab} \\le \\frac{a+b}{2}\\).</li>
  <li><strong>Convexité usuelle :</strong> \\(\\forall x \\in \\mathbb{R}, e^x \\ge 1 + x\\) ; \\(\\forall x > -1, \\ln(1+x) \\le x\\).</li>
</ul>
<h3>4. Trigonométrie</h3>
<div class="formula-box">
  \\(\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b\\), &nbsp; \\(\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b\\)<br>
  \\(\\cos(2a) = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a\\), &nbsp; \\(\\sin(2a) = 2\\sin a\\cos a\\)
</div>
<p><strong>Piège classique :</strong> Résoudre \\(\\cos x = \\cos\\alpha\\) donne \\(x \\equiv \\alpha\\,[2\\pi]\\) OU \\(x \\equiv -\\alpha\\,[2\\pi]\\) (ne pas oublier la seconde famille !). Pour \\(\\sin x = \\sin\\alpha\\) : \\(x \\equiv \\alpha\\,[2\\pi]\\) OU \\(x \\equiv \\pi - \\alpha\\,[2\\pi]\\).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle identité relie sinus et cosinus ?", back: "cos²(x)+sin²(x)=1." },
          { id: "card_2", front: "Comment dériver sin(u(x)) ?", back: "(sin u)′=u′ cos(u)." }
        ],
        questions: [
          {
            id: "math_calc_1",
            question: "Que vaut \\(\\sum_{k=1}^n (2k - 1)\\) ?",
            options: ["A) \\(n^2\\)", "B) \\(n(n+1)\\)", "C) \\(n^2 - 1\\)", "D) \\(2n - 1\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\sum_{k=1}^n (2k-1) = 2\\frac{n(n+1)}{2} - n = n^2 + n - n = n^2\\) (somme des \\(n\\) premiers impairs).",
            difficulty: 1,
            tags: ["sommes"],
            formula: true
          },
          {
            id: "math_calc_2",
            question: "Que vaut \\(\\sum_{k=0}^n \\binom{n}{k}\\) ?",
            options: ["A) \\(n!\\)", "B) \\(2^n\\)", "C) \\(2^{n-1}\\)", "D) \\(n^2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "En appliquant la formule du binôme de Newton à \\((1+1)^n\\), on trouve \\(\\sum_{k=0}^n \\binom{n}{k} = 2^n\\).",
            difficulty: 1,
            tags: ["binôme"],
            formula: true
          },
          {
            id: "math_calc_3",
            question: "Que vaut \\(\\sum_{k=0}^n (-1)^k \\binom{n}{k}\\) pour \\(n \\ge 1\\) ?",
            options: ["A) \\(0\\)", "B) \\(1\\)", "C) \\((-1)^n\\)", "D) \\(2^n\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Par le binôme de Newton : \\((1 - 1)^n = 0^n = 0\\) pour \\(n \\ge 1\\).",
            difficulty: 1,
            tags: ["binôme"],
            formula: true
          },
          {
            id: "math_calc_4",
            question: "Pour \\(a, b > 0\\) quelconques, quelle inégalité est TOUJOURS vraie ?",
            options: ["A) \\(\\frac{a}{b} + \\frac{b}{a} \\ge 2\\)", "B) \\(\\frac{a+b}{2} \\ge \\sqrt{ab}\\)", "C) \\(a^2 + b^2 \\le 2ab\\)", "D) \\(\\sqrt{a+b} \\ge \\sqrt{a} + \\sqrt{b}\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "A découle de \\((a-b)^2 \\ge 0 \\iff a^2+b^2 \\ge 2ab\\) divisé par \\(ab > 0\\). B est l'inégalité arithmético-géométrique.",
            difficulty: 1,
            tags: ["inégalités"],
            formula: true
          },
          {
            id: "math_calc_5",
            question: "Que vaut \\(\\cos\\left(\\frac{\\pi}{12}\\right)\\) ?",
            options: ["A) \\(\\frac{\\sqrt{6} + \\sqrt{2}}{4}\\)", "B) \\(\\frac{\\sqrt{6} - \\sqrt{2}}{4}\\)", "C) \\(\\frac{\\sqrt{3} + 1}{2}\\)", "D) \\(\\frac{\\sqrt{2}}{2}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\frac{\\pi}{12} = \\frac{\\pi}{3} - \\frac{\\pi}{4}\\), donc \\(\\cos(\\frac{\\pi}{3}-\\frac{\\pi}{4}) = \\frac{1}{2}\\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{3}}{2}\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{6}+\\sqrt{2}}{4}\\).",
            difficulty: 2,
            tags: ["trigonométrie"],
            formula: true
          },
          {
            id: "math_calc_6",
            question: "Combien de solutions possède l'équation \\(\\sin(2x) = \\frac{1}{2}\\) dans \\([0, 2\\pi[\\) ?",
            options: ["A) 2", "B) 3", "C) 4", "D) 1", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(2x \\equiv \\frac{\\pi}{6}\\,[2\\pi]\\) ou \\(2x \\equiv \\frac{5\\pi}{6}\\,[2\\pi]\\), soit \\(x \\equiv \\frac{\\pi}{12}\\,[\\pi]\\) ou \\(x \\equiv \\frac{5\\pi}{12}\\,[\\pi]\\). Dans \\([0, 2\\pi[\\), il y a 4 solutions : \\(\\frac{\\pi}{12}, \\frac{5\\pi}{12}, \\frac{13\\pi}{12}, \\frac{17\\pi}{12}\\).",
            difficulty: 2,
            tags: ["équations trigonométriques"],
            formula: true
          },
          {
            id: "math_calc_7",
            question: "En utilisant \\(1 + \\tan^2 x = \\frac{1}{\\cos^2 x}\\), si \\(\\cos x = \\frac{3}{5}\\) et \\(x \\in ]0, \\pi/2[\\), que vaut \\(\\tan x\\) ?",
            options: ["A) \\(\\frac{4}{3}\\)", "B) \\(\\frac{3}{4}\\)", "C) \\(\\frac{4}{5}\\)", "D) \\(\\frac{5}{3}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\sin x = \\sqrt{1 - 9/25} = 4/5 > 0\\), donc \\(\\tan x = \\frac{4/5}{3/5} = \\frac{4}{3}\\).",
            difficulty: 1,
            tags: ["trigonométrie"],
            formula: true
          },
          {
            id: "math_calc_8",
            question: "Que vaut la somme télescopique \\(\\sum_{k=1}^n \\ln\\left(1 + \\frac{1}{k}\\right)\\) ?",
            options: ["A) \\(\\ln(n)\\)", "B) \\(\\ln(n+1)\\)", "C) \\(\\ln(n!)\\)", "D) \\(1 - \\frac{1}{n+1}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\ln(1 + 1/k) = \\ln(k+1) - \\ln(k)\\). Par télescopage, la somme vaut \\(\\ln(n+1) - \\ln(1) = \\ln(n+1)\\).",
            difficulty: 1,
            tags: ["télescopage"],
            formula: true
          },
          {
            id: "math_calc_9",
            question: "Que vaut \\(\\cos x + \\sin x\\) sous la forme \\(R\\cos(x - \\varphi)\\) ?",
            options: ["A) \\(\\sqrt{2}\\cos(x - \\pi/4)\\)", "B) \\(\\sqrt{2}\\cos(x + \\pi/4)\\)", "C) \\(2\\cos(x - \\pi/4)\\)", "D) \\(\\sqrt{2}\\sin(x - \\pi/4)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\sqrt{2}(\\frac{\\sqrt{2}}{2}\\cos x + \\frac{\\sqrt{2}}{2}\\sin x) = \\sqrt{2}(\\cos\\frac{\\pi}{4}\\cos x + \\sin\\frac{\\pi}{4}\\sin x) = \\sqrt{2}\\cos(x - \\pi/4)\\).",
            difficulty: 1,
            tags: ["trigonométrie"],
            formula: true
          },
          {
            id: "math_calc_10",
            question: "Pour tous réels \\(x, y, z\\), l'inégalité de Cauchy-Schwarz donne \\((x + y + z)^2 \\le\\) :",
            options: ["A) \\(3(x^2 + y^2 + z^2)\\)", "B) \\(x^2 + y^2 + z^2\\)", "C) \\(9(x^2 + y^2 + z^2)\\)", "D) \\(2(x^2 + y^2 + z^2)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "En appliquant Cauchy-Schwarz aux vecteurs \\((x,y,z)\\) et \\((1,1,1)\\) : \\((x\\cdot 1 + y\\cdot 1 + z\\cdot 1)^2 \\le (x^2+y^2+z^2)(1^2+1^2+1^2) = 3(x^2+y^2+z^2)\\).",
            difficulty: 2,
            tags: ["cauchy-schwarz"],
            formula: true
          },
          {
            id: "math_calc_11",
            question: "Que vaut \\(\\prod_{k=2}^n \\left(1 - \\frac{1}{k^2}\\right)\\) ?",
            options: ["A) \\(\\frac{n+1}{2n}\\)", "B) \\(\\frac{n-1}{2n}\\)", "C) \\(\\frac{1}{n}\\)", "D) \\(\\frac{n+1}{n}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(1 - \\frac{1}{k^2} = \\frac{(k-1)(k+1)}{k^2}\\). En séparant \\(\\prod \\frac{k-1}{k} \\times \\prod \\frac{k+1}{k} = \\frac{1}{n} \\times \\frac{n+1}{2} = \\frac{n+1}{2n}\\).",
            difficulty: 3,
            tags: ["produits télescopiques"],
            formula: true
          },
          {
            id: "math_calc_12",
            question: "Quelle est la valeur maximale de \\(f(x) = 3\\cos x + 4\\sin x\\) sur \\(\\mathbb{R}\\) ?",
            options: ["A) 7", "B) 5", "C) 4", "D) 25", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(a\\cos x + b\\sin x = \\sqrt{a^2+b^2}\\cos(x - \\varphi)\\), donc le maximum est \\(\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\).",
            difficulty: 1,
            tags: ["trigonométrie"],
            formula: true
          },
          {
            id: "math_calc_13",
            question: "Pour tout réel \\(x\\), laquelle de ces inégalités est vraie ?",
            options: ["A) \\(e^x \\ge 1 + x\\)", "B) \\(e^x \\le 1 + x\\)", "C) \\(\\sin x \\ge x\\) pour \\(x > 0\\)", "D) \\(\\cos x \\ge 1 - \\frac{x^2}{2}\\)", "E) Aucune de ces réponses"],
            correct: [0, 3],
            explanation: "A est l'inégalité de convexité de \\(\\exp\\). D est vraie car \\(1 - \\cos x = 2\\sin^2(x/2) \\le 2(x/2)^2 = x^2/2\\).",
            difficulty: 2,
            tags: ["inégalités"],
            formula: true
          },
          {
            id: "math_calc_14",
            question: "Que vaut \\(\\sum_{k=1}^n k^2\\) pour \\(n = 4\\) ?",
            options: ["A) 20", "B) 30", "C) 10", "D) 36", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30\\) (ou \\(\\frac{4 \\times 5 \\times 9}{6} = 30\\)).",
            difficulty: 1,
            tags: ["sommes"],
            formula: true
          },
          {
            id: "math_calc_15",
            question: "Que vaut \\(\\sin(p) - \\sin(q)\\) ?",
            options: ["A) \\(2\\sin\\left(\\frac{p-q}{2}\\right)\\cos\\left(\\frac{p+q}{2}\\right)\\)", "B) \\(2\\cos\\left(\\frac{p-q}{2}\\right)\\sin\\left(\\frac{p+q}{2}\\right)\\)", "C) \\(2\\cos\\left(\\frac{p+q}{2}\\right)\\cos\\left(\\frac{p-q}{2}\\right)\\)", "D) \\(-2\\sin\\left(\\frac{p+q}{2}\\right)\\sin\\left(\\frac{p-q}{2}\\right)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Formule de factorisation trigonométrique : \\(\\sin p - \\sin q = 2\\sin\\left(\\frac{p-q}{2}\\right)\\cos\\left(\\frac{p+q}{2}\\right)\\).",
            difficulty: 2,
            tags: ["trigonométrie"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 14. POLYNÔMES ET FRACTIONS RATIONNELLES
      // =====================================================
      {
        id: "polynomes",
        name: "Polynômes et fractions rationnelles",
        icon: "🧩",
        theory: `<h3>1. Objectifs du chapitre</h3>
<p>Savoir diviser des polynômes, caractériser la multiplicité des racines, utiliser les relations coefficients-racines et décomposer une fraction rationnelle en éléments simples.</p>
<h3>2. Division euclidienne et divisibilité</h3>
<p>Pour \\(A, B \\in \\mathbb{K}[X]\\) avec \\(B \\neq 0\\), il existe un unique couple \\((Q, R)\\) tel que \\(A = BQ + R\\) avec \\(\\deg R < \\deg B\\).</p>
<ul>
  <li>\\(a\\) est racine de \\(P \\iff (X - a) \\mid P\\).</li>
  <li><strong>Multiplicité :</strong> \\(a\\) est racine de multiplicité au moins \\(m\\) \\(\\iff (X-a)^m \\mid P \\iff P(a) = P'(a) = \\dots = P^{(m-1)}(a) = 0\\) (en caractéristique 0).</li>
</ul>
<h3>3. Relations coefficients-racines (Viète)</h3>
<div class="formula-box">
  Si \\(P(X) = a_n X^n + a_{n-1}X^{n-1} + \\dots + a_0 = a_n \\prod_{k=1}^n (X - x_k)\\) :<br>
  \\(\\sum_{k=1}^n x_k = -\\frac{a_{n-1}}{a_n}\\) &nbsp;|&nbsp; \\(\\prod_{k=1}^n x_k = (-1)^n \\frac{a_0}{a_n}\\)
</div>
<h3>4. Factorisation et décomposition en éléments simples</h3>
<ul>
  <li><strong>Dans \\(\\mathbb{C}[X]\\) (d'Alembert-Gauss) :</strong> Tout polynôme non constant est scindé (se factorise en produit de facteurs de degré 1).</li>
  <li><strong>Dans \\(\\mathbb{R}[X]\\) :</strong> Les irréductibles sont les polynômes de degré 1 et les polynômes de degré 2 à discriminant \\(\\Delta < 0\\). Les racines non réelles d'un polynôme réel sont deux à deux conjuguées.</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Quand α est-il une racine de P ?", back: "Lorsque P(α)=0 ; alors X−α divise P." },
          { id: "card_2", front: "Quel est le degré du produit de deux polynômes non nuls ?", back: "deg(PQ)=deg(P)+deg(Q)." }
        ],
        questions: [
          {
            id: "math_poly_1",
            question: "Quel est le reste de la division euclidienne de \\(P(X) = X^3 + 2X - 1\\) par \\(X - 2\\) ?",
            options: ["A) 7", "B) 11", "C) 3", "D) -1", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le reste de la division de \\(P(X)\\) par \\(X - a\\) vaut \\(P(a)\\). Ici \\(P(2) = 2^3 + 2(2) - 1 = 8 + 4 - 1 = 11\\).",
            difficulty: 1,
            tags: ["division euclidienne"],
            formula: true
          },
          {
            id: "math_poly_2",
            question: "Soit \\(P(X) = X^3 - 6X^2 + 11X - 6\\) de racines \\(x_1, x_2, x_3\\). Que vaut \\(x_1 + x_2 + x_3\\) et \\(x_1 x_2 x_3\\) ?",
            options: ["A) Somme = 6", "B) Produit = 6", "C) Somme = -6", "D) Produit = -6", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "D'après Viète : \\(\\sum x_k = -\\frac{-6}{1} = 6\\) et \\(\\prod x_k = (-1)^3 \\frac{-6}{1} = 6\\).",
            difficulty: 1,
            tags: ["viète"],
            formula: true
          },
          {
            id: "math_poly_3",
            question: "Un réel \\(a\\) est racine double (multiplicité exactement 2) d'un polynôme \\(P\\) si et seulement si :",
            options: ["A) \\(P(a) = 0\\) et \\(P'(a) = 0\\)", "B) \\(P(a) = P'(a) = 0\\) et \\(P''(a) \\neq 0\\)", "C) \\(P'(a) = 0\\) uniquement", "D) \\((X-a)^2 \\mid P\\) uniquement", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(P(a)=P'(a)=0\\) assure une multiplicité au moins 2 ; pour qu'elle soit exactement 2, il faut de plus \\(P''(a) \\neq 0\\).",
            difficulty: 1,
            tags: ["multiplicité"],
            formula: true
          },
          {
            id: "math_poly_4",
            question: "Si \\(P \\in \\mathbb{R}[X]\\) admet \\(1 + 2i\\) comme racine, alors \\(P\\) est divisible dans \\(\\mathbb{R}[X]\\) par :",
            options: ["A) \\(X^2 - 2X + 5\\)", "B) \\(X^2 + 2X + 5\\)", "C) \\(X^2 - 2X - 3\\)", "D) \\(X - 1\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Les coefficients étant réels, \\(\\overline{1+2i} = 1-2i\\) est aussi racine. Le produit vaut \\((X - (1+2i))(X - (1-2i)) = (X-1)^2 + 4 = X^2 - 2X + 5\\).",
            difficulty: 2,
            tags: ["racines conjuguées"],
            formula: true
          },
          {
            id: "math_poly_5",
            question: "Quel est le degré du polynôme nul par convention ?",
            options: ["A) 0", "B) 1", "C) \\(-\\infty\\)", "D) \\(+\\infty\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Par convention, \\(\\deg(0) = -\\infty\\) afin de préserver les règles \\(\\deg(PQ) = \\deg P + \\deg Q\\) et \\(\\deg(P+Q) \\le \\max(\\deg P, \\deg Q)\\).",
            difficulty: 1,
            tags: ["degré"],
            formula: true
          },
          {
            id: "math_poly_6",
            question: "Quels sont les polynômes irréductibles de \\(\\mathbb{R}[X]\\) ?",
            options: ["A) Les polynômes de degré 1", "B) Les polynômes de degré 2 à discriminant strictement négatif", "C) Tous les polynômes de degré 2", "D) Les polynômes constants non nuls", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Les polynômes irréductibles sur \\(\\mathbb{R}\\) sont exactement ceux de degré 1 et ceux de degré 2 sans racine réelle (\\(\\Delta < 0\\)).",
            difficulty: 1,
            tags: ["factorisation"],
            formula: false
          },
          {
            id: "math_poly_7",
            question: "Dans la décomposition en éléments simples sur \\(\\mathbb{R}\\) de \\(F(X) = \\frac{1}{X^2 - 1}\\), on obtient :",
            options: ["A) \\(\\frac{1/2}{X-1} - \\frac{1/2}{X+1}\\)", "B) \\(\\frac{1/2}{X-1} + \\frac{1/2}{X+1}\\)", "C) \\(\\frac{1}{X-1} - \\frac{1}{X+1}\\)", "D) \\(\\frac{-1/2}{X-1} + \\frac{1/2}{X+1}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Par la méthode des pôles simples : \\(a = \\frac{1}{1+1} = 1/2\\) et \\(b = \\frac{1}{-1-1} = -1/2\\).",
            difficulty: 1,
            tags: ["éléments simples"],
            formula: true
          },
          {
            id: "math_poly_8",
            question: "Soit \\(P \\in \\mathbb{R}[X]\\) de degré 5. Combien de racines réelles possède-t-il AU MINIMUM ?",
            options: ["A) 0", "B) 1", "C) 2", "D) 5", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Tout polynôme réel de degré impair admet des limites opposées en \\(-\\infty\\) et \\(+\\infty\\), donc par le TVI il possède au moins 1 racine réelle.",
            difficulty: 1,
            tags: ["TVI", "racines"],
            formula: false
          },
          {
            id: "math_poly_9",
            question: "Quel est le reste de la division de \\(X^n\\) par \\(X^2 - 1\\) pour \\(n\\) pair ?",
            options: ["A) 1", "B) \\(X\\)", "C) -1", "D) 0", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(X^n = Q(X)(X^2-1) + aX + b\\). En \\(X=1\\) : \\(1 = a+b\\). En \\(X=-1\\) (avec \\(n\\) pair) : \\(1 = -a+b\\). Donc \\(a=0, b=1\\), le reste vaut 1.",
            difficulty: 2,
            tags: ["division euclidienne"],
            formula: true
          },
          {
            id: "math_poly_10",
            question: "Si \\(P \\in \\mathbb{C}[X]\\) de degré 3 admet 4 racines distinctes, alors :",
            options: ["A) C'est impossible pour un polynôme de degré 3", "B) \\(P\\) est le polynôme nul (contradiction avec degré 3)", "C) Les racines sont doubles", "D) \\(P\\) est pair", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Un polynôme non nul de degré \\(n\\) possède au plus \\(n\\) racines dans \\(\\mathbb{C}\\) (ou \\(\\mathbb{R}\\)).",
            difficulty: 1,
            tags: ["racines"],
            formula: false
          },
          {
            id: "math_poly_11",
            question: "Dans \\(\\mathbb{R}[X]\\), quelle est la factorisation irréductible de \\(X^4 + 1\\) ?",
            options: ["A) \\((X^2+1)^2\\)", "B) \\((X^2 - \\sqrt{2}X + 1)(X^2 + \\sqrt{2}X + 1)\\)", "C) \\((X^2 - 1)(X^2 + 1)\\)", "D) Irréductible sur \\(\\mathbb{R}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(X^4 + 1 = (X^2+1)^2 - 2X^2 = (X^2 - \\sqrt{2}X + 1)(X^2 + \\sqrt{2}X + 1)\\). Chaque facteur a \\(\\Delta = 2 - 4 = -2 < 0\\).",
            difficulty: 2,
            tags: ["factorisation"],
            formula: true
          },
          {
            id: "math_poly_12",
            question: "Quelle est la forme de la décomposition en éléments simples sur \\(\\mathbb{R}\\) de \\(\\frac{1}{X(X^2+1)}\\) ?",
            options: ["A) \\(\\frac{a}{X} + \\frac{bX+c}{X^2+1}\\)", "B) \\(\\frac{a}{X} + \\frac{b}{X^2+1}\\)", "C) \\(\\frac{a}{X} + \\frac{b}{X+1} + \\frac{c}{X-1}\\)", "D) \\(\\frac{aX+b}{X(X^2+1)}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(X^2+1\\) est irréductible sur \\(\\mathbb{R}\\), donc son élément simple associé a un numérateur de degré au plus 1 : \\(bX+c\\).",
            difficulty: 1,
            tags: ["éléments simples"],
            formula: true
          },
          {
            id: "math_poly_13",
            question: "Si \\(P(X) = (X-1)^3 (X+2)\\), quelle est la somme des racines comptées avec multiplicité ?",
            options: ["A) -1", "B) 1", "C) 3", "D) -2", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Les racines avec multiplicité sont \\(1, 1, 1, -2\\). Leur somme vaut \\(1 + 1 + 1 - 2 = 1\\).",
            difficulty: 1,
            tags: ["racines"],
            formula: true
          },
          {
            id: "math_poly_14",
            question: "Soit \\(P\\) un polynôme réel tel que \\(P(X+1) = P(X)\\) pour tout \\(X\\). Alors :",
            options: ["A) \\(P\\) est de degré 1", "B) \\(P\\) est constant", "C) \\(P\\) est pair", "D) \\(P(0)=0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le polynôme \\(Q(X) = P(X) - P(0)\\) s'annule en tous les entiers \\(0, 1, 2, \\dots\\) : il a une infinité de racines, donc \\(Q = 0\\) et \\(P\\) est constant.",
            difficulty: 2,
            tags: ["polynômes"],
            formula: true
          },
          {
            id: "math_poly_15",
            question: "Quelle est la dérivée \\(n\\)-ième d'un polynôme de degré \\(n\\) unitaire ?",
            options: ["A) 0", "B) \\(n\\)", "C) \\(n!\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "En dérivant \\(X^n\\) \\(n\\) fois de suite, on obtient \\(n(n-1)\\cdots 1 = n!\\) (les termes de degré \\(<n\\) s'annulent).",
            difficulty: 1,
            tags: ["dérivée"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 15. GÉOMÉTRIE EUCLIDIENNE ET PRODUIT SCALAIRE
      // =====================================================
      {
        id: "geometrie_euclidienne",
        name: "Géométrie euclidienne",
        icon: "📏",
        theory: `<h3>1. Objectifs du chapitre</h3>
<p>Manipuler les espaces préhilbertiens réels et euclidiens : produit scalaire, norme, orthogonalité, projections orthogonales, bases orthonormées et géométrie dans \\(\\mathbb{R}^3\\).</p>
<h3>2. Produit scalaire et norme</h3>
<div class="formula-box">
  • <strong>Norme :</strong> \\(\\|x\\| = \\sqrt{\\langle x, x \\rangle}\\), identité de polarisation : \\(\\langle x, y \\rangle = \\frac{1}{2}(\\|x+y\\|^2 - \\|x\\|^2 - \\|y\\|^2)\\)<br>
  • <strong>Cauchy-Schwarz :</strong> \\(|\\langle x, y \\rangle| \\le \\|x\\|\\,\\|y\\|\\) (égalité \\(\\iff x, y\\) colinéaires)<br>
  • <strong>Pythagore :</strong> \\(x \\perp y \\implies \\|x + y\\|^2 = \\|x\\|^2 + \\|y\\|^2\\)
</div>
<h3>3. Orthogonalité et projections</h3>
<ul>
  <li>Si \\(F\\) est un sous-espace de dimension finie muni d'une base orthonormée \\((e_1, \\dots, e_p)\\), le projeté orthogonal de \\(x\\) sur \\(F\\) est : \\(p_F(x) = \\sum_{i=1}^p \\langle x, e_i \\rangle e_i\\).</li>
  <li><strong>Distance à \\(F\\) :</strong> \\(d(x, F) = \\|x - p_F(x)\\| = \\min_{y \\in F} \\|x - y\\|\\).</li>
  <li><strong>Supplémentaire orthogonal :</strong> \\(E = F \\oplus F^\\perp\\) et \\(\\dim F + \\dim F^\\perp = \\dim E\\).</li>
</ul>
<h3>4. Géométrie dans \\(\\mathbb{R}^3\\) et piège classique</h3>
<p>Produit vectoriel \\(\\vec{u} \\wedge \\vec{v}\\) : orthogonal à \\(\\vec{u}\\) et \\(\\vec{v}\\), de norme \\(\\|\\vec{u}\\|\\|\\vec{v}\\| |\\sin\\theta|\\). Plan d'équation \\(ax+by+cz+d=0\\) : vecteur normal \\(\\vec{n}(a,b,c)\\).</p>
<p><strong>Piège classique :</strong> Pour projeter sur \\(F\\), la formule \\(\\sum \\langle x, e_i\\rangle e_i\\) n'est valable QUE si \\((e_i)\\) est <strong>orthonormée</strong> (vecteurs orthogonaux ET unitaires).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Comment exprimer u·v à l’aide des normes ?", back: "u·v=(||u+v||²−||u||²−||v||²)/2." },
          { id: "card_2", front: "Quand deux vecteurs sont-ils orthogonaux ?", back: "Si et seulement si leur produit scalaire est nul." }
        ],
        questions: [
          {
            id: "math_geo_1",
            question: "Dans un espace euclidien, deux vecteurs \\(u\\) et \\(v\\) sont orthogonaux si et seulement si :",
            options: ["A) \\(\\|u + v\\|^2 = \\|u\\|^2 + \\|v\\|^2\\)", "B) \\(\\langle u, v \\rangle = 0\\)", "C) \\(\\|u\\| = \\|v\\|\\)", "D) \\(u \\wedge v = 0\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(\\|u+v\\|^2 = \\|u\\|^2 + \\|v\\|^2 + 2\\langle u, v \\rangle\\), donc l'égalité de Pythagore équivaut à \\(\\langle u, v \\rangle = 0\\).",
            difficulty: 1,
            tags: ["orthogonalité", "pythagore"],
            formula: true
          },
          {
            id: "math_geo_2",
            question: "Quelle est la distance du point \\(A(1, 2, 2)\\) à l'origine \\(O(0,0,0)\\) dans \\(\\mathbb{R}^3\\) muni du produit scalaire usuel ?",
            options: ["A) 3", "B) 5", "C) \\(\\sqrt{5}\\)", "D) 9", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\|\\vec{OA}\\| = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3\\).",
            difficulty: 1,
            tags: ["norme"],
            formula: true
          },
          {
            id: "math_geo_3",
            question: "Soit \\(F\\) un sous-espace de \\(\\mathbb{R}^5\\) de dimension 2. Quelle est la dimension de \\(F^\\perp\\) ?",
            options: ["A) 2", "B) 3", "C) 5", "D) 1", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\mathbb{R}^5 = F \\oplus F^\\perp\\), donc \\(\\dim F^\\perp = 5 - 2 = 3\\).",
            difficulty: 1,
            tags: ["orthogonal"],
            formula: true
          },
          {
            id: "math_geo_4",
            question: "Quel est le projeté orthogonal de \\(x = (3, 4)\\) sur la droite dirigée par le vecteur unitaire \\(e = (1, 0)\\) ?",
            options: ["A) \\((3, 0)\\)", "B) \\((0, 4)\\)", "C) \\((3, 4)\\)", "D) \\((1, 0)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(p(x) = \\langle x, e \\rangle e = 3(1, 0) = (3, 0)\\).",
            difficulty: 1,
            tags: ["projection orthogonale"],
            formula: true
          },
          {
            id: "math_geo_5",
            question: "Dans l'inégalité de Cauchy-Schwarz \\(|\\langle u, v \\rangle| \\le \\|u\\|\\,\\|v\\|\\), il y a égalité si et seulement si :",
            options: ["A) \\(u\\) et \\(v\\) sont orthogonaux", "B) \\(u\\) et \\(v\\) sont colinéaires (famille liée)", "C) \\(\\|u\\| = \\|v\\|\\)", "D) \\(u = v\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le cas d'égalité de Cauchy-Schwarz caractérise la colinéarité des deux vecteurs.",
            difficulty: 1,
            tags: ["cauchy-schwarz"],
            formula: false
          },
          {
            id: "math_geo_6",
            question: "Soient \\(\\vec{u} = (1, 0, 0)\\) et \\(\\vec{v} = (0, 1, 0)\\) dans \\(\\mathbb{R}^3\\) orienté. Que vaut \\(\\vec{u} \\wedge \\vec{v}\\) ?",
            options: ["A) \\((0, 0, 1)\\)", "B) \\((0, 0, -1)\\)", "C) \\((1, 1, 0)\\)", "D) \\((0, 0, 0)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "La base canonique \\((\\vec{i}, \\vec{j}, \\vec{k})\\) étant orthonormée directe, \\(\\vec{i} \\wedge \\vec{j} = \\vec{k} = (0, 0, 1)\\).",
            difficulty: 1,
            tags: ["produit vectoriel"],
            formula: true
          },
          {
            id: "math_geo_7",
            question: "Quelle est la distance du point \\(M(1, 1, 1)\\) au plan \\(P\\) d'équation \\(x + 2y + 2z - 2 = 0\\) ?",
            options: ["A) 1", "B) 3", "C) 1/3", "D) 5/3", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(d(M, P) = \\frac{|1 + 2(1) + 2(1) - 2|}{\\sqrt{1^2 + 2^2 + 2^2}} = \\frac{3}{3} = 1\\).",
            difficulty: 2,
            tags: ["distance point-plan"],
            formula: true
          },
          {
            id: "math_geo_8",
            question: "Que vaut \\(\\langle u + v, u - v \\rangle\\) dans un espace euclidien ?",
            options: ["A) \\(\\|u\\|^2 - \\|v\\|^2\\)", "B) \\(\\|u\\|^2 + \\|v\\|^2\\)", "C) \\(2\\langle u, v \\rangle\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Par bilinéarité et symétrie : \\(\\langle u, u \\rangle - \\langle u, v \\rangle + \\langle v, u \\rangle - \\langle v, v \\rangle = \\|u\\|^2 - \\|v\\|^2\\).",
            difficulty: 1,
            tags: ["produit scalaire"],
            formula: true
          },
          {
            id: "math_geo_9",
            question: "Si \\(\\vec{u}\\) et \\(\\vec{v}\\) forment un angle de \\(\\pi/3\\) avec \\(\\|\\vec{u}\\| = 2\\) et \\(\\|\\vec{v}\\| = 3\\), que vaut \\(\\vec{u} \\cdot \\vec{v}\\) ?",
            options: ["A) 3", "B) \\(3\\sqrt{3}\\)", "C) 6", "D) \\(6\\sqrt{3}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\pi/3) = 2 \\times 3 \\times \\frac{1}{2} = 3\\).",
            difficulty: 1,
            tags: ["produit scalaire"],
            formula: true
          },
          {
            id: "math_geo_10",
            question: "Dans l'espace des fonctions continues sur \\([0,1]\\) muni du produit scalaire \\(\\langle f, g \\rangle = \\int_0^1 f(t)g(t)\\,dt\\), que vaut \\(\\|t\\|^2\\) ?",
            options: ["A) 1/2", "B) 1/3", "C) 1", "D) 1/4", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\|t\\|^2 = \\int_0^1 t^2\\,dt = [\\frac{t^3}{3}]_0^1 = \\frac{1}{3}\\).",
            difficulty: 1,
            tags: ["préhilbertien"],
            formula: true
          },
          {
            id: "math_geo_11",
            question: "Une matrice \\(Q \\in \\mathcal{M}_n(\\mathbb{R})\\) est orthogonale si :",
            options: ["A) \\(Q^T Q = I_n\\)", "B) Ses vecteurs colonnes forment une base orthonormée", "C) \\(Q^2 = I_n\\)", "D) \\(\\det Q = 0\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(Q^T Q = I_n\\) signifie précisément que les colonnes de \\(Q\\) sont deux à deux orthogonales et de norme 1.",
            difficulty: 2,
            tags: ["matrice orthogonale"],
            formula: true
          },
          {
            id: "math_geo_12",
            question: "Le procédé d'orthonormalisation de Gram-Schmidt permet à partir d'une famille libre de construire :",
            options: ["A) Une famille orthonormée engendrant le même sous-espace", "B) Une matrice diagonale", "C) Le déterminant de la famille", "D) Une base orthogonale uniquement sans normalisation", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Gram-Schmidt construit étape par étape une base orthonormée ayant exactement les mêmes sous-espaces engendrés successifs.",
            difficulty: 1,
            tags: ["gram-schmidt"],
            formula: false
          },
          {
            id: "math_geo_13",
            question: "Pour un projecteur orthogonal \\(p\\) sur \\(F\\), quelles propriétés sont vraies pour tout \\(x\\) ?",
            options: ["A) \\(\\|p(x)\\| \\le \\|x\\|\\)", "B) \\(x - p(x) \\in F^\\perp\\)", "C) \\(p^2 = p\\)", "D) \\(\\|p(x)\\| \\ge \\|x\\|\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(x = p(x) + (x - p(x))\\) avec \\(p(x) \\perp (x - p(x))\\), donc \\(\\|x\\|^2 = \\|p(x)\\|^2 + \\|x - p(x)\\|^2 \\ge \\|p(x)\\|^2\\) (et \\(p^2=p\\) aussi vrai).",
            difficulty: 2,
            tags: ["projecteur orthogonal"],
            formula: true
          },
          {
            id: "math_geo_14",
            question: "Quel est l'aire du parallélogramme construit sur \\(\\vec{u} = (2, 0, 0)\\) et \\(\\vec{v} = (1, 3, 0)\\) ?",
            options: ["A) 3", "B) 6", "C) 2", "D) 5", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "L'aire vaut \\(\\|\\vec{u} \\wedge \\vec{v}\\| = \\|(0, 0, 2\\times 3 - 0)\\| = 6\\).",
            difficulty: 1,
            tags: ["produit vectoriel", "aire"],
            formula: true
          },
          {
            id: "math_geo_15",
            question: "L'identité du parallélogramme s'écrit pour tous vecteurs \\(u, v\\) d'un espace euclidien :",
            options: ["A) \\(\\|u+v\\|^2 + \\|u-v\\|^2 = 2(\\|u\\|^2 + \\|v\\|^2)\\)", "B) \\(\\|u+v\\|^2 - \\|u-v\\|^2 = 2(\\|u\\|^2 + \\|v\\|^2)\\)", "C) \\(\\|u+v\\|^2 + \\|u-v\\|^2 = \\|u\\|^2 + \\|v\\|^2\\)", "D) \\(\\|u+v\\| = \\|u\\| + \\|v\\|\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "En additionnant \\(\\|u\\pm v\\|^2 = \\|u\\|^2 \\pm 2\\langle u,v\\rangle + \\|v\\|^2\\), les termes croisés s'annulent et il reste \\(2(\\|u\\|^2 + \\|v\\|^2)\\).",
            difficulty: 2,
            tags: ["identité du parallélogramme"],
            formula: true
          }
        ]
      }
    ]
  },
  physique: {
    name: "Physique",
    program: "Programme MPSI",
    chapters: [
      // =====================================================
      // 1. CINÉMATIQUE DU POINT
      // =====================================================
      {
        id: "cinematique",
        name: "Cinématique du point",
        icon: "🎯",
        theory: `<h3>1. Repères et systèmes de coordonnées</h3>
<ul>
  <li><strong>Cartésiennes \\((x,y,z)\\) :</strong> \\(\\vec{r} = x\\vec{u}_x + y\\vec{u}_y + z\\vec{u}_z\\), \\(\\vec{v} = \\dot{x}\\vec{u}_x + \\dot{y}\\vec{u}_y + \\dot{z}\\vec{u}_z\\), \\(\\vec{a} = \\ddot{x}\\vec{u}_x + \\ddot{y}\\vec{u}_y + \\ddot{z}\\vec{u}_z\\).</li>
  <li><strong>Cylindriques / Polaires \\((r,\\theta,z)\\) :</strong>
    <div class="formula-box">
      \\(\\vec{r} = r\\vec{u}_r + z\\vec{u}_z\\)<br>
      \\(\\vec{v} = \\dot{r}\\vec{u}_r + r\\dot{\\theta}\\vec{u}_\\theta + \\dot{z}\\vec{u}_z\\)<br>
      \\(\\vec{a} = (\\ddot{r} - r\\dot{\\theta}^2)\\vec{u}_r + (r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta})\\vec{u}_\\theta + \\ddot{z}\\vec{u}_z\\)
    </div>
  </li>
  <li><strong>Base de Frenet \\((\\vec{T}, \\vec{N})\\) :</strong> \\(\\vec{v} = v\\vec{T}\\) et \\(\\vec{a} = \\frac{dv}{dt}\\vec{T} + \\frac{v^2}{R}\\vec{N}\\), où \\(R\\) est le rayon de courbure.</li>
</ul>
<h3>2. Mouvements usuels</h3>
<ul>
  <li><strong>Rectiligne uniformément accéléré :</strong> \\(x(t) = \\frac{1}{2}at^2 + v_0 t + x_0\\), \\(v^2 - v_0^2 = 2a(x - x_0)\\).</li>
  <li><strong>Circulaire (\\(r = R\\) constant) :</strong> \\(\\vec{v} = R\\dot{\\theta}\\vec{u}_\\theta\\), \\(\\vec{a} = -R\\dot{\\theta}^2\\vec{u}_r + R\\ddot{\\theta}\\vec{u}_\\theta\\).</li>
</ul>
<h3>3. Composition des mouvements</h3>
<p>Soit \\(\\mathcal{R}'\\) en mouvement par rapport à \\(\\mathcal{R}\\) : \\(\\vec{v}_a = \\vec{v}_r + \\vec{v}_e\\) et \\(\\vec{a}_a = \\vec{a}_r + \\vec{a}_e + \\vec{a}_c\\) avec \\(\\vec{a}_c = 2\\vec{\\Omega} \\wedge \\vec{v}_r\\) (accélération de Coriolis).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Comment définir vitesse et accélération ?", back: "v=dr/dt et a=dv/dt dans le référentiel choisi." },
          { id: "card_2", front: "Quelle est l’accélération en coordonnées polaires planes ?", back: "a=(r̈−rθ̇²)eᵣ+(rθ̈+2ṙθ̇)eθ." }
        ],
        questions: [
          {
            id: "phys_cin_1",
            question: "En coordonnées polaires \\((r,\\theta)\\), quelle est l'expression de la composante radiale de l'accélération ?",
            options: ["A) \\(\\ddot{r}\\)", "B) \\(\\ddot{r} - r\\dot{\\theta}^2\\)", "C) \\(\\ddot{r} + r\\dot{\\theta}^2\\)", "D) \\(r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "En dérivant \\(\\vec{v} = \\dot{r}\\vec{u}_r + r\\dot{\\theta}\\vec{u}_\\theta\\) avec \\(\\dot{\\vec{u}}_r = \\dot{\\theta}\\vec{u}_\\theta\\) et \\(\\dot{\\vec{u}}_\\theta = -\\dot{\\theta}\\vec{u}_r\\), on obtient \\(a_r = \\ddot{r} - r\\dot{\\theta}^2\\).",
            difficulty: 1,
            tags: ["polaires"],
            formula: true
          },
          {
            id: "phys_cin_2",
            question: "Un point décrit un cercle de rayon \\(R\\) à vitesse angulaire constante \\(\\omega\\). Que vaut la norme de son accélération ?",
            options: ["A) \\(0\\)", "B) \\(R\\omega\\)", "C) \\(R\\omega^2\\)", "D) \\(R^2\\omega\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(r=R\\) et \\(\\dot{\\theta}=\\omega\\) sont constants, donc \\(\\dot{r}=\\ddot{r}=\\ddot{\\theta}=0\\). Il reste \\(\\vec{a} = -R\\omega^2 \\vec{u}_r\\), de norme \\(R\\omega^2 = v^2/R\\).",
            difficulty: 1,
            tags: ["mouvement circulaire"],
            formula: true
          },
          {
            id: "phys_cin_3",
            question: "Dans la base de Frenet, si le mouvement est uniforme (\\(v = \\text{cste}\\)), alors l'accélération est :",
            options: ["A) Nulle", "B) Tangente à la trajectoire", "C) Normale à la trajectoire", "D) Dirigée vers le centre de courbure", "E) Aucune de ces réponses"],
            correct: [2, 3],
            explanation: "\\(\\vec{a} = \\frac{dv}{dt}\\vec{T} + \\frac{v^2}{R}\\vec{N}\\). Si \\(v = \\text{cste}\\), \\(\\frac{dv}{dt} = 0\\), donc \\(\\vec{a} = \\frac{v^2}{R}\\vec{N}\\) est purement normale et dirigée vers le centre de courbure.",
            difficulty: 1,
            tags: ["frenet"],
            formula: true
          },
          {
            id: "phys_cin_4",
            question: "Un avion accélère uniformément sur une piste depuis le repos avec \\(a = 2\\,\\text{m/s}^2\\). Quelle distance parcourt-il en \\(10\\,\\text{s}\\) ?",
            options: ["A) 20 m", "B) 100 m", "C) 200 m", "D) 50 m", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(x = \\frac{1}{2}at^2 = \\frac{1}{2} \\times 2 \\times 10^2 = 100\\,\\text{m}\\).",
            difficulty: 1,
            tags: ["MRUA"],
            formula: true
          },
          {
            id: "phys_cin_5",
            question: "Dans un mouvement circulaire, à quoi est égal le terme \\(2\\dot{r}\\dot{\\theta} + r\\ddot{\\theta}\\) ?",
            options: ["A) \\(\\frac{1}{r}\\frac{d}{dt}(r^2\\dot{\\theta})\\)", "B) \\(\\frac{d}{dt}(r\\dot{\\theta})\\)", "C) \\(a_r\\)", "D) \\(a_\\theta\\)", "E) Aucune de ces réponses"],
            correct: [0, 3],
            explanation: "C'est la composante orthoradiale \\(a_\\theta\\). Or \\(\\frac{1}{r}\\frac{d}{dt}(r^2\\dot{\\theta}) = \\frac{1}{r}(2r\\dot{r}\\dot{\\theta} + r^2\\ddot{\\theta}) = 2\\dot{r}\\dot{\\theta} + r\\ddot{\\theta}\\). Ce qui explique que \\(a_\\theta = 0 \\iff r^2\\dot{\\theta} = \\text{cste}\\) (loi des aires).",
            difficulty: 2,
            tags: ["polaires", "loi des aires"],
            formula: true
          },
          {
            id: "phys_cin_6",
            question: "Une voiture passe de \\(0\\) à \\(30\\,\\text{m/s}\\) sur une distance de \\(150\\,\\text{m}\\) à accélération constante. Que vaut l'accélération ?",
            options: ["A) \\(2\\,\\text{m/s}^2\\)", "B) \\(3\\,\\text{m/s}^2\\)", "C) \\(4\\,\\text{m/s}^2\\)", "D) \\(5\\,\\text{m/s}^2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Relation indépendante du temps : \\(v^2 - v_0^2 = 2a d \\implies a = \\frac{30^2}{2 \\times 150} = \\frac{900}{300} = 3\\,\\text{m/s}^2\\).",
            difficulty: 1,
            tags: ["MRUA"],
            formula: true
          },
          {
            id: "phys_cin_7",
            question: "Un point a pour équations horaires \\(x(t) = R\\cos(\\omega t)\\), \\(y(t) = R\\sin(\\omega t)\\), \\(z(t) = vt\\). Quelle est sa trajectoire ?",
            options: ["A) Un cercle", "B) Une ellipse", "C) Une hélice circulaire", "D) Une parabole", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "La projection dans le plan \\((x,y)\\) est un cercle de rayon \\(R\\) et la cote \\(z\\) croît linéairement : c'est une hélice circulaire.",
            difficulty: 1,
            tags: ["trajectoire"],
            formula: true
          },
          {
            id: "phys_cin_8",
            question: "Dans un référentiel tournant à la vitesse angulaire \\(\\vec{\\Omega}\\), l'accélération de Coriolis d'un point de vitesse relative \\(\\vec{v}_r\\) vaut :",
            options: ["A) \\(\\vec{\\Omega} \\wedge \\vec{v}_r\\)", "B) \\(2\\vec{\\Omega} \\wedge \\vec{v}_r\\)", "C) \\(-2\\vec{\\Omega} \\wedge \\vec{v}_r\\)", "D) \\(\\vec{\\Omega} \\wedge (\\vec{\\Omega} \\wedge \\vec{r})\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par définition de la composition des accélérations, \\(\\vec{a}_c = 2\\vec{\\Omega} \\wedge \\vec{v}_r\\). (Attention : la *force* d'inertie de Coriolis vaut \\(-m\\vec{a}_c = -2m\\vec{\\Omega} \\wedge \\vec{v}_r\\)).",
            difficulty: 2,
            tags: ["coriolis"],
            formula: true
          },
          {
            id: "phys_cin_9",
            question: "Si \\(\\vec{v} \\cdot \\vec{a} > 0\\) à un instant \\(t\\), alors le mouvement est :",
            options: ["A) Décéléré", "B) Accéléré (\\(v\\) augmente)", "C) Circulaire", "D) Rectiligne", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\frac{d}{dt}(v^2) = 2\\vec{v}\\cdot\\vec{a}\\). Si \\(\\vec{v}\\cdot\\vec{a} > 0\\), la norme de la vitesse augmente : le mouvement est accéléré.",
            difficulty: 1,
            tags: ["vitesse", "accélération"],
            formula: true
          },
          {
            id: "phys_cin_10",
            question: "Un projectile est lancé dans le vide avec une vitesse \\(v_0\\) faisant un angle \\(\\alpha\\) avec l'horizontale. Quelle est sa portée horizontale maximale (en fonction de \\(v_0\\) et \\(g\\)) ?",
            options: ["A) \\(\\frac{v_0^2}{g}\\)", "B) \\(\\frac{v_0^2}{2g}\\)", "C) \\(\\frac{2v_0^2}{g}\\)", "D) \\(\\frac{v_0}{g}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "La portée vaut \\(X = \\frac{v_0^2 \\sin(2\\alpha)}{g}\\). Elle est maximale pour \\(\\sin(2\\alpha) = 1\\) (soit \\(\\alpha = 45^\\circ\\)) et vaut \\(\\frac{v_0^2}{g}\\).",
            difficulty: 2,
            tags: ["balistique"],
            formula: true
          },
          {
            id: "phys_cin_11",
            question: "Que vaut \\(\\frac{d\\vec{u}_r}{d\\theta}\\) en coordonnées polaires ?",
            options: ["A) \\(\\vec{u}_\\theta\\)", "B) \\(-\\vec{u}_\\theta\\)", "C) \\(\\vec{u}_r\\)", "D) \\(\\vec{0}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\vec{u}_r = \\cos\\theta\\vec{u}_x + \\sin\\theta\\vec{u}_y\\), donc \\(\\frac{d\\vec{u}_r}{d\\theta} = -\\sin\\theta\\vec{u}_x + \\cos\\theta\\vec{u}_y = \\vec{u}_\\theta\\).",
            difficulty: 1,
            tags: ["polaires"],
            formula: true
          },
          {
            id: "phys_cin_12",
            question: "Un train roule à \\(108\\,\\text{km/h}\\). Quelle est sa vitesse en \\(\\text{m/s}\\) ?",
            options: ["A) \\(20\\,\\text{m/s}\\)", "B) \\(30\\,\\text{m/s}\\)", "C) \\(36\\,\\text{m/s}\\)", "D) \\(25\\,\\text{m/s}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "On divise par \\(3.6\\) : \\(108 / 3.6 = 30\\,\\text{m/s}\\).",
            difficulty: 1,
            tags: ["conversions"],
            formula: false
          },
          {
            id: "phys_cin_13",
            question: "Un disque tourne à \\(600\\,\\text{tr/min}\\). Quelle est sa vitesse angulaire \\(\\omega\\) ?",
            options: ["A) \\(10\\pi\\,\\text{rad/s}\\)", "B) \\(20\\pi\\,\\text{rad/s}\\)", "C) \\(60\\pi\\,\\text{rad/s}\\)", "D) \\(10\\,\\text{rad/s}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(600\\,\\text{tr/min} = 10\\,\\text{tr/s}\\), donc \\(\\omega = 2\\pi f = 20\\pi\\,\\text{rad/s}\\).",
            difficulty: 1,
            tags: ["rotation"],
            formula: true
          },
          {
            id: "phys_cin_14",
            question: "En coordonnées sphériques \\((r, \\theta, \\varphi)\\), le vecteur déplacement élémentaire \\(d\\vec{OM}\\) s'écrit :",
            options: ["A) \\(dr\\vec{u}_r + r\\,d\\theta\\vec{u}_\\theta + r\\sin\\theta\\,d\\varphi\\vec{u}_\\varphi\\)", "B) \\(dr\\vec{u}_r + d\\theta\\vec{u}_\\theta + d\\varphi\\vec{u}_\\varphi\\)", "C) \\(dr\\vec{u}_r + r\\sin\\theta\\,d\\theta\\vec{u}_\\theta + r\\,d\\varphi\\vec{u}_\\varphi\\)", "D) \\(dr\\vec{u}_r + r\\,d\\theta\\vec{u}_\\theta + r\\cos\\theta\\,d\\varphi\\vec{u}_\\varphi\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Formule fondamentale en sphériques : \\(d\\vec{OM} = dr\\vec{u}_r + r\\,d\\theta\\vec{u}_\\theta + r\\sin\\theta\\,d\\varphi\\vec{u}_\\varphi\\).",
            difficulty: 2,
            tags: ["sphériques"],
            formula: true
          },
          {
            id: "phys_cin_15",
            question: "Une particule se déplace sur un axe avec \\(x(t) = 3\\cos(2t)\\). Quelle est sa vitesse maximale ?",
            options: ["A) 3", "B) 6", "C) 2", "D) 12", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(v(t) = \\dot{x}(t) = -6\\sin(2t)\\), donc \\(v_{\\max} = 6\\).",
            difficulty: 1,
            tags: ["oscillateur"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 2. DYNAMIQUE DU POINT
      // =====================================================
      {
        id: "dynamique",
        name: "Dynamique du point",
        icon: "🚀",
        theory: `<h3>1. Lois de Newton (dans un référentiel galiléen)</h3>
<ul>
  <li><strong>1ère loi (Principe d'inertie) :</strong> Si \\(\\sum \\vec{F} = \\vec{0}\\), alors \\(\\vec{v} = \\overrightarrow{\\text{cste}}\\).</li>
  <li><strong>2ème loi (PFD) :</strong> \\(\\frac{d\\vec{p}}{dt} = \\sum \\vec{F}\\), soit pour une masse constante : \\(m\\vec{a} = \\sum \\vec{F}\\).</li>
  <li><strong>3ème loi (Action-Réaction) :</strong> \\(\\vec{F}_{A\\to B} = -\\vec{F}_{B\\to A}\\).</li>
</ul>
<h3>2. Théorèmes énergétiques et moment cinétique</h3>
<div class="formula-box">
  • <strong>Théorème de l'énergie cinétique (TEC) :</strong> \\(\\Delta E_c = \\sum W(\\vec{F})\\), avec \\(E_c = \\frac{1}{2}mv^2\\).<br>
  • <strong>Énergie mécanique :</strong> \\(E_m = E_c + E_p\\). \\(\\Delta E_m = W_{\\text{non conservatif}}\\).<br>
  • <strong>Théorème du moment cinétique (TMC) :</strong> \\(\\frac{d\\vec{L}_O}{dt} = \\sum \\mathcal{M}_O(\\vec{F})\\) (pour \\(O\\) fixe), avec \\(\\vec{L}_O = \\vec{OM} \\wedge m\\vec{v}\\).
</div>
<h3>3. Référentiels non galiléens</h3>
<p>Dans un référentiel \\(\\mathcal{R}'\\) non galiléen, on ajoute deux forces d'inertie :</p>
<ul>
  <li><strong>Force d'inertie d'entraînement :</strong> \\(\\vec{F}_{ie} = -m\\vec{a}_e\\) (en rotation pure : force centrifuge \\(m\\omega^2 HM\\vec{u}_r\\)).</li>
  <li><strong>Force d'inertie de Coriolis :</strong> \\(\\vec{F}_{ic} = -2m\\vec{\\Omega} \\wedge \\vec{v}_r\\) (travail toujours nul car orthogonale à \\(\\vec{v}_r\\)).</li>
</ul>
<h3>4. Oscillateur harmonique</h3>
<p>Autour d'un équilibre stable, une force de rappel linéaire \\(F=-kx\\) conduit à \\(m\\ddot{x}+kx=0\\). Le mouvement est sinusoïdal, de pulsation propre \\(\\omega_0=\\sqrt{k/m}\\) et de période \\(T_0=2\\pi\\sqrt{m/k}\\).</p>
<div class="formula-box">\\(x(t)=A\\cos(\\omega_0 t+\\varphi)\\) &nbsp; · &nbsp; \\(E_m=\\frac12m\\dot{x}^{,2}+\\frac12kx^2=\\text{cste}\\)</div>
<p>Avec un frottement visqueux \\(F_f=-h\\dot{x}\\), l'amplitude décroît : l'amortissement peut être faible, critique ou fort.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Que dit la deuxième loi de Newton à masse constante ?", back: "Dans un référentiel galiléen, ΣF=ma." },
          { id: "card_2", front: "Quelles étapes suivre pour appliquer la dynamique ?", back: "Définir système et référentiel, faire le bilan des forces, projeter ΣF=ma sur des axes adaptés." }
        ],
        questions: [
          {
            id: "phys_dyn_1",
            question: "Un bloc de masse \\(m\\) glisse sans frottement sur un plan incliné d'angle \\(\\alpha\\) par rapport à l'horizontale. Quelle est son accélération le long du plan ?",
            options: ["A) \\(g\\cos\\alpha\\)", "B) \\(g\\sin\\alpha\\)", "C) \\(g\\tan\\alpha\\)", "D) \\(g\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "En projetant le PFD selon la ligne de plus grande pente : \\(ma = mg\\sin\\alpha \\implies a = g\\sin\\alpha\\).",
            difficulty: 1,
            tags: ["PFD", "plan incliné"],
            formula: true
          },
          {
            id: "phys_dyn_2",
            question: "Un objet de masse \\(m\\) est lâché sans vitesse initiale d'une hauteur \\(h\\) sans frottement. Quelle est sa vitesse en bas ?",
            options: ["A) \\(gh\\)", "B) \\(\\sqrt{gh}\\)", "C) \\(\\sqrt{2gh}\\)", "D) \\(2gh\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Conservation de l'énergie mécanique : \\(\\frac{1}{2}mv^2 = mgh \\implies v = \\sqrt{2gh}\\).",
            difficulty: 1,
            tags: ["énergie mécanique"],
            formula: true
          },
          {
            id: "phys_dyn_3",
            question: "Quelle est la puissance de la force d'inertie de Coriolis \\(\\vec{F}_{ic} = -2m\\vec{\\Omega}\\wedge\\vec{v}_r\\) dans le référentiel relatif ?",
            options: ["A) Positive", "B) Négative", "C) Toujours nulle", "D) Proportionnelle à \\(v_r^2\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\mathcal{P}(\\vec{F}_{ic}) = \\vec{F}_{ic} \\cdot \\vec{v}_r = (-2m\\vec{\\Omega}\\wedge\\vec{v}_r)\\cdot\\vec{v}_r = 0\\) car le produit vectoriel est orthogonal à \\(\\vec{v}_r\\).",
            difficulty: 1,
            tags: ["coriolis", "puissance"],
            formula: true
          },
          {
            id: "phys_dyn_4",
            question: "Un ressort de raideur \\(k\\) et de longueur à vide \\(\\ell_0\\) est allongé de \\(x\\). Quelle est son énergie potentielle élastique ?",
            options: ["A) \\(kx\\)", "B) \\(\\frac{1}{2}kx^2\\)", "C) \\(kx^2\\)", "D) \\(-\\frac{1}{2}kx^2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La force de rappel \\(-kx\\vec{u}_x\\) dérive de l'énergie potentielle \\(E_p = \\frac{1}{2}kx^2\\).",
            difficulty: 1,
            tags: ["ressort", "énergie"],
            formula: true
          },
          {
            id: "phys_dyn_5",
            question: "Quelle est la période des petites oscillations d'un pendule simple de longueur \\(\\ell\\) ?",
            options: ["A) \\(2\\pi\\sqrt{\\frac{g}{\\ell}}\\)", "B) \\(2\\pi\\sqrt{\\frac{\\ell}{g}}\\)", "C) \\(\\frac{1}{2\\pi}\\sqrt{\\frac{g}{\\ell}}\\)", "D) \\(2\\pi\\frac{\\ell}{g}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\ddot{\\theta} + \\frac{g}{\\ell}\\theta = 0\\), donc \\(\\omega_0 = \\sqrt{g/\\ell}\\) et \\(T = \\frac{2\\pi}{\\omega_0} = 2\\pi\\sqrt{\\frac{\\ell}{g}}\\).",
            difficulty: 1,
            tags: ["pendule"],
            formula: true
          },
          {
            id: "phys_dyn_6",
            question: "Dans l'hémisphère Nord, la force de Coriolis dévie un mobile en mouvement horizontal vers :",
            options: ["A) Sa gauche", "B) Sa droite", "C) Le haut", "D) Le bas", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Dans l'hémisphère Nord, la composante verticale de \\(\\vec{\\Omega}\\) est vers le haut (\\(\\Omega\\sin\\lambda > 0\\)), donc \\(-2m\\vec{\\Omega}\\wedge\\vec{v}_r\\) dévie le mobile vers sa droite.",
            difficulty: 2,
            tags: ["coriolis"],
            formula: false
          },
          {
            id: "phys_dyn_7",
            question: "Un point matériel est soumis à une force conservative \\(\\vec{F} = -\\overrightarrow{\\text{grad}}\\,E_p\\). Une position d'équilibre \\(x_0\\) est stable si :",
            options: ["A) \\(E_p'(x_0) = 0\\) et \\(E_p''(x_0) > 0\\)", "B) \\(E_p'(x_0) = 0\\) et \\(E_p''(x_0) < 0\\)", "C) \\(E_p(x_0) = 0\\)", "D) \\(E_p'(x_0) > 0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Une position d'équilibre correspond à un extremum de \\(E_p\\) (\\(E_p'(x_0)=0\\)), et elle est stable s'il s'agit d'un minimum local (\\(E_p''(x_0) > 0\\)).",
            difficulty: 1,
            tags: ["équilibre", "stabilité"],
            formula: true
          },
          {
            id: "phys_dyn_8",
            question: "Un oscillateur harmonique amorti vérifie \\(\\ddot{x} + \\frac{\\omega_0}{Q}\\dot{x} + \\omega_0^2 x = 0\\). Le régime est pseudo-périodique si :",
            options: ["A) \\(Q < 1/2\\)", "B) \\(Q = 1/2\\)", "C) \\(Q > 1/2\\)", "D) \\(Q = 0\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Le discriminant de l'équation caractéristique est \\(\\Delta = \\omega_0^2(\\frac{1}{Q^2} - 4)\\). Il est strictement négatif (régime pseudo-périodique) si et seulement si \\(Q > 1/2\\).",
            difficulty: 2,
            tags: ["oscillateur", "facteur de qualité"],
            formula: true
          },
          {
            id: "phys_dyn_9",
            question: "Un véhicule de masse \\(m\\) négocie un virage horizontal de rayon \\(R\\) à la vitesse \\(v\\). Le coefficient de frottement statique pneu/route est \\(\\mu_s\\). Quelle est la vitesse maximale sans dérapage ?",
            options: ["A) \\(\\sqrt{\\mu_s g R}\\)", "B) \\(\\mu_s g R\\)", "C) \\(\\sqrt{\\frac{g R}{\\mu_s}}\\)", "D) \\(\\sqrt{2\\mu_s g R}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "La force centripète nécessaire est \\(m\\frac{v^2}{R} = T \\le \\mu_s N = \\mu_s mg \\implies v \\le \\sqrt{\\mu_s g R}\\).",
            difficulty: 2,
            tags: ["frottements", "virage"],
            formula: true
          },
          {
            id: "phys_dyn_10",
            question: "Un système de deux masses \\(m_1\\) et \\(m_2\\) reliées par un ressort de raideur \\(k\\) a pour masse réduite \\(\\mu\\) :",
            options: ["A) \\(m_1 + m_2\\)", "B) \\(\\frac{m_1 m_2}{m_1 + m_2}\\)", "C) \\(\\frac{m_1 + m_2}{2}\\)", "D) \\(\\sqrt{m_1 m_2}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La masse réduite vérifie \\(\\frac{1}{\\mu} = \\frac{1}{m_1} + \\frac{1}{m_2} \\implies \\mu = \\frac{m_1 m_2}{m_1 + m_2}\\).",
            difficulty: 2,
            tags: ["problème à deux corps"],
            formula: true
          },
          {
            id: "phys_dyn_11",
            question: "Dans un référentiel en translation rectiligne uniformément accélérée d'accélération \\(\\vec{a}_0\\), la force d'inertie d'entraînement vaut :",
            options: ["A) \\(m\\vec{a}_0\\)", "B) \\(-m\\vec{a}_0\\)", "C) \\(\\vec{0}\\)", "D) \\(-2m\\vec{a}_0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\vec{F}_{ie} = -m\\vec{a}_e = -m\\vec{a}_0\\).",
            difficulty: 1,
            tags: ["référentiel non galiléen"],
            formula: true
          },
          {
            id: "phys_dyn_12",
            question: "Un parachutiste subit une force de frottement fluide \\(\\vec{f} = -\\alpha v \\vec{v}\\). Quelle est sa vitesse limite \\(v_{\\text{lim}}\\) ?",
            options: ["A) \\(\\frac{mg}{\\alpha}\\)", "B) \\(\\sqrt{\\frac{mg}{\\alpha}}\\)", "C) \\(\\frac{\\alpha}{mg}\\)", "D) \\(\\sqrt{\\frac{\\alpha}{mg}}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "À la vitesse limite, l'accélération est nulle donc le poids compense les frottements : \\(mg = \\alpha v_{\\text{lim}}^2 \\implies v_{\\text{lim}} = \\sqrt{\\frac{mg}{\\alpha}}\\).",
            difficulty: 1,
            tags: ["frottement quadratique"],
            formula: true
          },
          {
            id: "phys_dyn_13",
            question: "Lors d'un choc élastique entre deux particules :",
            options: ["A) La quantité de mouvement totale est conservée", "B) L'énergie cinétique totale est conservée", "C) L'énergie cinétique est partiellement dissipée", "D) Les deux particules restent collées", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Un choc élastique conserve à la fois la quantité de mouvement totale (système isolé) et l'énergie cinétique totale.",
            difficulty: 1,
            tags: ["choc"],
            formula: false
          },
          {
            id: "phys_dyn_14",
            question: "Quelle est la dimension d'une raideur \\(k\\) (en unités SI) ?",
            options: ["A) \\(\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}\\)", "B) \\(\\text{kg}\\cdot\\text{s}^{-2}\\)", "C) \\(\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}\\)", "D) \\(\\text{N}\\cdot\\text{m}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(F = kx \\implies [k] = [F]/[L] = (M L T^{-2}) / L = M T^{-2}\\), soit \\(\\text{kg}\\cdot\\text{s}^{-2}\\) (ou \\(\\text{N/m}\\)).",
            difficulty: 2,
            tags: ["analyse dimensionnelle"],
            formula: true
          },
          {
            id: "phys_dyn_15",
            question: "Un mobile de masse \\(2\\,\\text{kg}\\) passe de \\(3\\,\\text{m/s}\\) à \\(5\\,\\text{m/s}\\). Quel est le travail total des forces appliquées ?",
            options: ["A) 4 J", "B) 16 J", "C) 8 J", "D) 32 J", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par le TEC, \\(W = \\Delta E_c = \\frac{1}{2}m(v_2^2 - v_1^2) = \\frac{1}{2}\\times 2 \\times (25 - 9) = 16\\,\\text{J}\\).",
            difficulty: 1,
            tags: ["TEC"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 3. FORCES CENTRALES ET GRAVITATION
      // =====================================================
      {
        id: "forces_centrales",
        name: "Forces centrales et gravitation",
        icon: "🛰️",
        theory: `<h3>1. Mouvement à force centrale</h3>
<p>Une force est centrale si elle est constamment dirigée vers un point fixe \\(O\\) : \\(\\vec{F} = F(r)\\vec{u}_r\\).</p>
<ul>
  <li><strong>Conservation du moment cinétique :</strong> \\(\\mathcal{M}_O(\\vec{F}) = \\vec{0} \\implies \\vec{L}_O = \\overrightarrow{\\text{cste}}\\).</li>
  <li><strong>Conséquences :</strong> Le mouvement est <strong>plan</strong> (dans le plan orthogonal à \\(\\vec{L}_O\\)) et obéit à la <strong>loi des aires</strong> : \\(C = r^2\\dot{\\theta} = \\text{cste}\\).</li>
</ul>
<h3>2. Énergie potentielle effective</h3>
<div class="formula-box">
  \\(E_m = \\frac{1}{2}m\\dot{r}^2 + E_{p,\\text{eff}}(r)\\) &nbsp;avec&nbsp; \\(E_{p,\\text{eff}}(r) = E_p(r) + \\frac{mC^2}{2r^2}\\)
</div>
<h3>3. Champ gravitationnel et lois de Kepler</h3>
<ul>
  <li><strong>Force de gravitation :</strong> \\(\\vec{F} = -\\frac{GMm}{r^2}\\vec{u}_r\\), énergie potentielle \\(E_p(r) = -\\frac{GMm}{r}\\).</li>
  <li><strong>1ère loi :</strong> Les trajectoires liées sont des ellipses dont l'astre attracteur occupe un foyer.</li>
  <li><strong>2ème loi :</strong> Loi des aires (\\(r^2\\dot{\\theta} = \\text{cste}\\)).</li>
  <li><strong>3ème loi :</strong> \\(\\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM}\\) (\\(a\\) = demi-grand axe).</li>
  <li><strong>Énergie d'une orbite elliptique :</strong> \\(E_m = -\\frac{GMm}{2a} < 0\\).</li>
  <li><strong>Vitesse de libération :</strong> \\(v_{\\text{lib}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_1\\) (où \\(v_1 = \\sqrt{\\frac{GM}{R}}\\) est la 1ère vitesse cosmique).</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle grandeur se conserve sous une force centrale ?", back: "Le moment cinétique par rapport au centre, car le moment de la force est nul." },
          { id: "card_2", front: "Quelle est la norme de la force gravitationnelle ?", back: "Gm₁m₂/r², dirigée selon la droite joignant les deux masses." }
        ],
        questions: [
          {
            id: "phys_fc_1",
            question: "Lors d'un mouvement à force centrale, quelles grandeurs sont conservées ?",
            options: ["A) Le vecteur vitesse \\(\\vec{v}\\)", "B) Le vecteur moment cinétique \\(\\vec{L}_O\\)", "C) La constante des aires \\(C = r^2\\dot{\\theta}\\)", "D) La norme de l'accélération", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "Le moment en \\(O\\) d'une force centrale est nul, donc \\(\\vec{L}_O\\) est constant (B), ce qui implique que \\(r^2\\dot{\\theta} = L_O/m = C\\) est constant (C).",
            difficulty: 1,
            tags: ["moment cinétique", "loi des aires"],
            formula: true
          },
          {
            id: "phys_fc_2",
            question: "Quelle est l'énergie mécanique d'un satellite de masse \\(m\\) sur une orbite circulaire de rayon \\(r\\) autour d'un astre de masse \\(M\\) ?",
            options: ["A) \\(-\\frac{GMm}{r}\\)", "B) \\(-\\frac{GMm}{2r}\\)", "C) \\(\\frac{GMm}{2r}\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Sur une orbite circulaire, \\(\\frac{mv^2}{r} = \\frac{GMm}{r^2} \\implies E_c = \\frac{GMm}{2r}\\). Or \\(E_p = -\\frac{GMm}{r}\\), donc \\(E_m = E_c + E_p = -\\frac{GMm}{2r}\\).",
            difficulty: 1,
            tags: ["orbite circulaire", "énergie"],
            formula: true
          },
          {
            id: "phys_fc_3",
            question: "Quelle est la relation entre la vitesse de libération \\(v_{\\text{lib}}\\) et la vitesse sur orbite circulaire rasant la surface \\(v_1\\) ?",
            options: ["A) \\(v_{\\text{lib}} = 2v_1\\)", "B) \\(v_{\\text{lib}} = \\sqrt{2}\\,v_1\\)", "C) \\(v_{\\text{lib}} = v_1 / \\sqrt{2}\\)", "D) \\(v_{\\text{lib}} = v_1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(v_1 = \\sqrt{GM/R}\\) et \\(v_{\\text{lib}} = \\sqrt{2GM/R} = \\sqrt{2}\\,v_1\\).",
            difficulty: 1,
            tags: ["vitesse de libération"],
            formula: true
          },
          {
            id: "phys_fc_4",
            question: "D'après la 3ème loi de Kepler, si le rayon d'une orbite circulaire est multiplié par 4, la période de révolution \\(T\\) est multipliée par :",
            options: ["A) 2", "B) 4", "C) 8", "D) 16", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(T^2 \\propto r^3\\). Si \\(r' = 4r\\), alors \\(T'^2 = 4^3 T^2 = 64 T^2 \\implies T' = 8T\\).",
            difficulty: 1,
            tags: ["kepler"],
            formula: true
          },
          {
            id: "phys_fc_5",
            question: "Pour qu'une trajectoire dans un champ newtonien attractif soit une hyperbole, son énergie mécanique doit être :",
            options: ["A) \\(E_m < 0\\)", "B) \\(E_m = 0\\)", "C) \\(E_m > 0\\)", "D) \\(E_m = -\\infty\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(E_m < 0\\) : ellipse (état lié) ; \\(E_m = 0\\) : parabole ; \\(E_m > 0\\) : hyperbole (état de diffusion).",
            difficulty: 1,
            tags: ["coniques", "énergie"],
            formula: true
          },
          {
            id: "phys_fc_6",
            question: "Un satellite géostationnaire a une période de révolution égale à :",
            options: ["A) 12 heures", "B) 23 h 56 min (jour sidéral)", "C) 24 h 04 min", "D) 365 jours", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Pour rester fixe par rapport à un point de la Terre, sa période doit égaler la période de rotation propre de la Terre par rapport au référentiel géocentrique (jour sidéral \\(\\approx 23\\,\\text{h}\\,56\\,\\text{min}\\)).",
            difficulty: 2,
            tags: ["géostationnaire"],
            formula: false
          },
          {
            id: "phys_fc_7",
            question: "Sur une orbite elliptique, la vitesse du satellite est maximale :",
            options: ["A) À l'apogée", "B) Au périgée", "C) Aux extrémités du petit axe", "D) Elle est constante", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par la loi des aires (\\(r v \\sin\\alpha = \\text{cste}\\)) ou la conservation de l'énergie mécanique (\\(E_c = E_m + \\frac{GMm}{r}\\)), la vitesse est maximale lorsque \\(r\\) est minimal, c'est-à-dire au périgée.",
            difficulty: 1,
            tags: ["ellipse"],
            formula: false
          },
          {
            id: "phys_fc_8",
            question: "Si \\(g_0\\) est l'intensité de la pesanteur à la surface de la Terre (rayon \\(R_T\\)), que vaut \\(g(h)\\) à l'altitude \\(h = R_T\\) ?",
            options: ["A) \\(g_0/2\\)", "B) \\(g_0/4\\)", "C) \\(g_0/8\\)", "D) \\(g_0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(g(r) = \\frac{GM}{r^2}\\). À \\(r = R_T + R_T = 2R_T\\), \\(g = \\frac{g_0}{2^2} = \\frac{g_0}{4}\\).",
            difficulty: 1,
            tags: ["gravitation"],
            formula: true
          },
          {
            id: "phys_fc_9",
            question: "L'énergie potentielle effective d'un corps dans un champ gravitationnel s'écrit :",
            options: ["A) \\(-\\frac{GMm}{r} + \\frac{L^2}{2mr^2}\\)", "B) \\(-\\frac{GMm}{r} - \\frac{L^2}{2mr^2}\\)", "C) \\(\\frac{GMm}{r} + \\frac{L^2}{2mr^2}\\)", "D) \\(-\\frac{GMm}{r^2} + \\frac{L^2}{2mr^2}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(E_{p,\\text{eff}}(r) = E_p(r) + \\frac{L^2}{2mr^2} = -\\frac{GMm}{r} + \\frac{L^2}{2mr^2}\\), où le second terme est la barrière centrifuge.",
            difficulty: 2,
            tags: ["énergie potentielle effective"],
            formula: true
          },
          {
            id: "phys_fc_10",
            question: "Si un satellite subit un léger freinage atmosphérique en haute altitude, son rayon orbital diminue et sa vitesse :",
            options: ["A) Diminue", "B) Augmente", "C) Reste constante", "D) S'annule", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "C'est le paradoxe du satellite : \\(v = \\sqrt{GM/r}\\), donc si \\(r\\) diminue (l'énergie mécanique diminue en devenant plus négative), l'énergie cinétique \\(E_c = -E_m\\) et la vitesse augmentent !",
            difficulty: 3,
            tags: ["orbite", "freinage"],
            formula: true
          },
          {
            id: "phys_fc_11",
            question: "La première vitesse cosmique autour de la Terre vaut environ :",
            options: ["A) \\(3.1\\,\\text{km/s}\\)", "B) \\(7.9\\,\\text{km/s}\\)", "C) \\(11.2\\,\\text{km/s}\\)", "D) \\(340\\,\\text{m/s}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(v_1 = \\sqrt{g_0 R_T} \\approx \\sqrt{9.8 \\times 6.4\\times 10^6} \\approx 7.9\\,\\text{km/s}\\). (11.2 km/s est la vitesse de libération).",
            difficulty: 2,
            tags: ["ordres de grandeur"],
            formula: true
          },
          {
            id: "phys_fc_12",
            question: "Dans l'expérience de Rutherford (interaction coulombienne répulsive), la force centrale est en \\(+K/r^2\\). La trajectoire est toujours :",
            options: ["A) Une ellipse", "B) Une parabole", "C) Une hyperbole", "D) Un cercle", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Pour une force répulsive, \\(E_p(r) = +K/r > 0\\), donc \\(E_m = E_c + E_p > 0\\) toujours : la trajectoire est nécessairement une hyperbole.",
            difficulty: 2,
            tags: ["rutherford"],
            formula: true
          },
          {
            id: "phys_fc_13",
            question: "Un satellite géostationnaire doit obligatoirement se trouver :",
            options: ["A) Au-dessus d'un pôle", "B) Dans le plan équatorial", "C) À 400 km d'altitude", "D) Sur une orbite polaire", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le plan de l'orbite contient le centre de la Terre. Pour rester à la verticale d'un même point de la Terre en rotation, l'orbite doit être dans le plan équatorial (et circulaire, dans le sens direct).",
            difficulty: 1,
            tags: ["géostationnaire"],
            formula: false
          },
          {
            id: "phys_fc_14",
            question: "La constante de gravitation universelle \\(G\\) a pour unité SI :",
            options: ["A) \\(\\text{m}^3\\cdot\\text{kg}^{-1}\\cdot\\text{s}^{-2}\\)", "B) \\(\\text{N}\\cdot\\text{m}^2\\cdot\\text{kg}^{-2}\\)", "C) \\(\\text{m}^2\\cdot\\text{s}^{-2}\\)", "D) \\(\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(F = G\\frac{m^2}{r^2} \\implies [G] = \\frac{\\text{N}\\cdot\\text{m}^2}{\\text{kg}^2} = \\text{m}^3\\cdot\\text{kg}^{-1}\\cdot\\text{s}^{-2}\\). (A et B sont la même unité !)",
            difficulty: 2,
            tags: ["unités"],
            formula: true
          },
          {
            id: "phys_fc_15",
            question: "L'énergie cinétique d'un satellite sur orbite circulaire vaut \\(E_c\\). Que vaut son énergie potentielle \\(E_p\\) ?",
            options: ["A) \\(-E_c\\)", "B) \\(-2E_c\\)", "C) \\(2E_c\\)", "D) \\(-E_c/2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Théorème du viriel pour une orbite circulaire gravitationnelle : \\(E_p = -2E_c\\) et \\(E_m = -E_c\\).",
            difficulty: 2,
            tags: ["énergie", "viriel"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 4. OPTIQUE GÉOMÉTRIQUE
      // =====================================================
      {
        id: "optique",
        name: "Optique géométrique",
        icon: "🔍",
        theory: `<h3>1. Lois de Snell-Descartes</h3>
<ul>
  <li>Le rayon réfracté (ou réfléchi) est dans le plan d'incidence.</li>
  <li><strong>Réflexion :</strong> \\(i_1' = -i_1\\).</li>
  <li><strong>Réfraction :</strong> \\(n_1 \\sin i_1 = n_2 \\sin i_2\\). Si \\(n_1 > n_2\\), il y a <strong>réflexion totale</strong> pour \\(i_1 \\ge i_{\\text{lim}}\\) avec \\(\\sin i_{\\text{lim}} = \\frac{n_2}{n_1}\\).</li>
</ul>
<h3>2. Lentilles minces (conditions de Gauss)</h3>
<div class="formula-box">
  • <strong>Relation de conjugaison (Descartes) :</strong> \\(\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'} = V\\) (vergence en dioptries \\(\\delta\\))<br>
  • <strong>Grandissement transversal :</strong> \\(\\gamma = \\frac{\\overline{A'B'}}{\\overline{AB}} = \\frac{\\overline{OA'}}{\\overline{OA}}\\)<br>
  • <strong>Formule de Newton :</strong> \\(\\overline{FA} \\cdot \\overline{F'A'} = -f'^2\\)
</div>
<h3>3. Miroirs sphériques</h3>
<p>De centre \\(C\\), sommet \\(S\\), rayon \\(R = \\overline{SC}\\), foyer \\(F\\) au milieu de \\([SC]\\) (\\(f' = \\overline{SF} = \\frac{R}{2}\\)) :</p>
<div class="formula-box">
  \\(\\frac{1}{\\overline{SA'}} + \\frac{1}{\\overline{SA}} = \\frac{2}{\\overline{SC}} = \\frac{1}{\\overline{SF}}\\) &nbsp;|&nbsp; \\(\\gamma = -\\frac{\\overline{SA'}}{\\overline{SA}}\\)
</div>
<h3>4. Instruments d'optique</h3>
<ul>
  <li><strong>Œil emmétrope :</strong> Ponctum Remotum (PR) à l'infini, Ponctum Proximum (PP) à \\(d_m \\approx 25\\,\\text{cm}\\).</li>
  <li><strong>Lunette astronomique afocale :</strong> \\(F'_1\\) confondu avec \\(F_2\\). Grossissement \\(G = -\\frac{f'_1}{f'_2}\\).</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle relation de conjugaison utilise-t-on pour une lentille mince ?", back: "Avec distances algébriques orientées : 1/OA′−1/OA=1/OF′." },
          { id: "card_2", front: "Que signifient les conditions de Gauss ?", back: "Rayons proches de l’axe et faiblement inclinés ; elles justifient les approximations paraxiales." }
        ],
        questions: [
          {
            id: "phys_opt_1",
            question: "Un rayon passe d'un milieu d'indice \\(n_1 = 1.5\\) vers l'air (\\(n_2 = 1\\)). À partir de quel angle d'incidence \\(i_{\\text{lim}}\\) y a-t-il réflexion totale ?",
            options: ["A) \\(\\sin i_{\\text{lim}} = 2/3\\)", "B) \\(\\sin i_{\\text{lim}} = 3/2\\)", "C) \\(\\sin i_{\\text{lim}} = 1/3\\)", "D) \\(i_{\\text{lim}} = 45^\\circ\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(n_1 \\sin i_{\\text{lim}} = n_2 \\sin(90^\\circ) = n_2 \\implies \\sin i_{\\text{lim}} = \\frac{1}{1.5} = \\frac{2}{3}\\).",
            difficulty: 1,
            tags: ["descartes", "réflexion totale"],
            formula: true
          },
          {
            id: "phys_opt_2",
            question: "Un objet réel est placé à \\(20\\,\\text{cm}\\) devant une lentille convergente de distance focale \\(f' = 10\\,\\text{cm}\\). Où se forme l'image ?",
            options: ["A) À \\(20\\,\\text{cm}\\) après la lentille", "B) À \\(10\\,\\text{cm}\\) après la lentille", "C) À \\(20\\,\\text{cm}\\) avant la lentille", "D) À l'infini", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\overline{OA} = -20\\,\\text{cm}\\), donc \\(\\frac{1}{\\overline{OA'}} = \\frac{1}{10} + \\frac{1}{-20} = \\frac{1}{20} \\implies \\overline{OA'} = +20\\,\\text{cm}\\) (montage \\(2f' - 2f'\\), grandissement \\(\\gamma = -1\\)).",
            difficulty: 1,
            tags: ["lentilles"],
            formula: true
          },
          {
            id: "phys_opt_3",
            question: "Quelle est la vergence d'une lentille divergente de distance focale \\(f' = -25\\,\\text{cm}\\) ?",
            options: ["A) \\(-4\\,\\delta\\)", "B) \\(+4\\,\\delta\\)", "C) \\(-0.04\\,\\delta\\)", "D) \\(-2.5\\,\\delta\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(V = \\frac{1}{f'\\text{(en m)}} = \\frac{1}{-0.25} = -4\\,\\delta\\).",
            difficulty: 1,
            tags: ["vergence"],
            formula: true
          },
          {
            id: "phys_opt_4",
            question: "Une lunette astronomique afocale est constituée d'un objectif de focale \\(f'_1 = 1\\,\\text{m}\\) et d'un oculaire de focale \\(f'_2 = 2\\,\\text{cm}\\). Quel est son encombrement et son grossissement en valeur absolue ?",
            options: ["A) Encombrement = 1.02 m", "B) Grossissement = 50", "C) Encombrement = 0.98 m", "D) Grossissement = 20", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Encombrement : \\(O_1 O_2 = f'_1 + f'_2 = 1 + 0.02 = 1.02\\,\\text{m}\\). Grossissement : \\(|G| = \\frac{f'_1}{f'_2} = \\frac{100}{2} = 50\\).",
            difficulty: 1,
            tags: ["lunette astronomique"],
            formula: true
          },
          {
            id: "phys_opt_5",
            question: "Un objet est placé dans le plan focal objet d'une lentille convergente. L'image se forme :",
            options: ["A) Au foyer image", "B) À l'infini", "C) Sur la lentille", "D) Au centre optique", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Tout rayon issu d'un point du plan focal objet émerge parallèlement : l'image est rejetée à l'infini.",
            difficulty: 1,
            tags: ["foyers"],
            formula: false
          },
          {
            id: "phys_opt_6",
            question: "Pour un objet réel placé entre le centre optique \\(O\\) et le foyer objet \\(F\\) d'une lentille convergente, l'image est :",
            options: ["A) Réelle et inversée", "B) Virtuelle et droite", "C) Plus grande que l'objet", "D) Plus petite que l'objet", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "C'est le principe de la loupe : pour \\(-f' < \\overline{OA} < 0\\), \\(\\overline{OA'} < 0\\) (image virtuelle) et \\(\\gamma = \\frac{f'}{f'+\\overline{OA}} > 1\\) (image droite et agrandie).",
            difficulty: 2,
            tags: ["loupe"],
            formula: true
          },
          {
            id: "phys_opt_7",
            question: "Deux lentilles accolées de vergences \\(V_1 = +5\\,\\delta\\) et \\(V_2 = -2\\,\\delta\\) équivalent à une lentille de vergence :",
            options: ["A) \\(+3\\,\\delta\\)", "B) \\(+7\\,\\delta\\)", "C) \\(-10\\,\\delta\\)", "D) \\(2.5\\,\\delta\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Les vergences de lentilles minces accolées s'ajoutent : \\(V = V_1 + V_2 = 5 - 2 = +3\\,\\delta\\).",
            difficulty: 1,
            tags: ["lentilles accolées"],
            formula: true
          },
          {
            id: "phys_opt_8",
            question: "Quelles sont les conditions de Gauss pour obtenir un stigmatisme approché ?",
            options: ["A) Rayons peu inclinés par rapport à l'axe optique", "B) Rayons passant loin du centre optique", "C) Rayons proches de l'axe optique (paraxiaux)", "D) Lumière monochromatique uniquement", "E) Aucune de ces réponses"],
            correct: [0, 2],
            explanation: "Les conditions de Gauss imposent des rayons paraxiaux : proches de l'axe optique et faiblement inclinés par rapport à celui-ci (\\(\\sin i \\approx i\\)).",
            difficulty: 1,
            tags: ["gauss"],
            formula: false
          },
          {
            id: "phys_opt_9",
            question: "Un œil myope voit flou de loin car son image d'un objet à l'infini se forme :",
            options: ["A) En avant de la rétine", "B) En arrière de la rétine", "C) Sur la rétine", "D) Sur le cristallin", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Un œil myope est trop convergent : l'image d'un objet à l'infini se forme avant la rétine. On le corrige avec une lentille divergente.",
            difficulty: 1,
            tags: ["œil"],
            formula: false
          },
          {
            id: "phys_opt_10",
            question: "Un rayon lumineux traverse une lame à faces parallèles d'épaisseur \\(e\\) plongée dans l'air. À la sortie, le rayon émergent est :",
            options: ["A) Dévié d'un angle non nul", "B) Parallèle au rayon incident", "C) Décalé latéralement (si \\(i\\neq 0\\))", "D) Confondu avec la normale", "E) Aucune de ces réponses"],
            correct: [1, 2],
            explanation: "En appliquant Snell-Descartes aux deux faces parallèles, \\(i_{\\text{sortie}} = i_{\\text{entrée}}\\) : le rayon émergent est parallèle au rayon incident, mais translaté latéralement.",
            difficulty: 2,
            tags: ["lame à faces parallèles"],
            formula: false
          },
          {
            id: "phys_opt_11",
            question: "Une fibre optique à saut d'indice a un cœur d'indice \\(n_1\\) et une gaine d'indice \\(n_2\\). Pour guider la lumière, il faut :",
            options: ["A) \\(n_1 > n_2\\)", "B) \\(n_1 < n_2\\)", "C) \\(n_1 = n_2\\)", "D) \\(n_2 = 1\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Pour qu'il y ait réflexion totale interne à l'interface cœur/gaine, l'indice du cœur doit être supérieur à celui de la gaine : \\(n_1 > n_2\\).",
            difficulty: 1,
            tags: ["fibre optique"],
            formula: false
          },
          {
            id: "phys_opt_12",
            question: "Avec un miroir sphérique concave de rayon \\(R = 40\\,\\text{cm}\\) (\\(\\overline{SC} = -40\\,\\text{cm}\\)), quelle est sa distance focale \\(f' = \\overline{SF}\\) ?",
            options: ["A) \\(-20\\,\\text{cm}\\)", "B) \\(+20\\,\\text{cm}\\)", "C) \\(-40\\,\\text{cm}\\)", "D) \\(-80\\,\\text{cm}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\overline{SF} = \\frac{\\overline{SC}}{2} = -20\\,\\text{cm}\\).",
            difficulty: 1,
            tags: ["miroir sphérique"],
            formula: true
          },
          {
            id: "phys_opt_13",
            question: "Un prisme d'angle au sommet \\(A\\) et d'indice \\(n\\) donne une déviation \\(D\\) minimale lorsque le rayon à l'intérieur vérifie :",
            options: ["A) \\(i = i'\\)", "B) \\(r = r' = A/2\\)", "C) \\(i = 0\\)", "D) \\(D = A\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Au minimum de déviation, le trajet est symétrique : \\(i = i'\\) et \\(r = r' = A/2\\).",
            difficulty: 2,
            tags: ["prisme"],
            formula: true
          },
          {
            id: "phys_opt_14",
            question: "La vitesse de la lumière dans un verre d'indice \\(n = 1.5\\) vaut environ :",
            options: ["A) \\(3\\times 10^8\\,\\text{m/s}\\)", "B) \\(2\\times 10^8\\,\\text{m/s}\\)", "C) \\(4.5\\times 10^8\\,\\text{m/s}\\)", "D) \\(1.5\\times 10^8\\,\\text{m/s}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(v = \\frac{c}{n} = \\frac{3\\times 10^8}{1.5} = 2\\times 10^8\\,\\text{m/s}\\).",
            difficulty: 1,
            tags: ["indice"],
            formula: true
          },
          {
            id: "phys_opt_15",
            question: "Dans un microscope, la distance entre le foyer image de l'objectif et le foyer objet de l'oculaire s'appelle :",
            options: ["A) La distance focale", "B) L'intervalle optique \\(\\Delta\\)", "C) Le grossissement", "D) La vergence", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "C'est l'intervalle optique \\(\\Delta = \\overline{F'_1 F_2}\\), permettant de calculer la puissance \\(P = \\frac{\\Delta}{f'_1 f'_2}\\).",
            difficulty: 2,
            tags: ["microscope"],
            formula: false
          }
        ]
      },
      // =====================================================
      // 5. THERMODYNAMIQUE
      // =====================================================
      {
        id: "thermodynamique",
        name: "Thermodynamique",
        icon: "🔥",
        theory: `<h3>1. Modèle du gaz parfait (GP)</h3>
<div class="formula-box">
  \\(PV = nRT\\) &nbsp;|&nbsp; \\(U = nC_{V,m}T\\) (1ère loi de Joule) &nbsp;|&nbsp; \\(H = U + PV = nC_{P,m}T\\)<br>
  Relation de Mayer : \\(C_{P,m} - C_{V,m} = R\\) &nbsp;|&nbsp; \\(\\gamma = \\frac{C_{P,m}}{C_{V,m}}\\) (\\(\\gamma = 5/3\\) monoatomique, \\(7/5\\) diatomique)
</div>
<h3>2. Premier principe</h3>
<p>\\(\\Delta U = W + Q\\) (ou \\(\\Delta H = W_u + Q\\) à pression constante : \\(\\Delta H = Q_P\\)).</p>
<ul>
  <li>Travail des forces de pression : \\(\\delta W = -P_{\\text{ext}} dV\\).</li>
  <li><strong>Transformation adiabatique réversible (isentropique) d'un GP :</strong> Lois de Laplace : \\(PV^\\gamma = \\text{cste}\\), \\(TV^{\\gamma-1} = \\text{cste}\\).</li>
</ul>
<h3>3. Second principe et machines thermiques</h3>
<div class="formula-box">
  \\(\\Delta S = S_{\\text{éch}} + S_{\\text{créée}}\\) avec \\(\\delta S_{\\text{éch}} = \\frac{\\delta Q}{T_{\\text{frontière}}}\\) et \\(S_{\\text{créée}} \\ge 0\\) (\\(=0\\) si réversible).
</div>
<ul>
  <li><strong>Moteur ditherme :</strong> Rendement \\(\\eta = \\frac{-W}{Q_C} \\le \\eta_{\\text{Carnot}} = 1 - \\frac{T_F}{T_C}\\).</li>
  <li><strong>Machine frigorifique :</strong> Efficacité \\(e = \\frac{Q_F}{W} \\le \\frac{T_F}{T_C - T_F}\\).</li>
</ul>`,
        courseQuestions: [
          { id: "card_1", front: "Dans quel sens s’effectue spontanément un transfert thermique ?", back: "Du corps chaud vers le corps froid." },
          { id: "card_2", front: "Quelle relation relie les capacités d’un gaz parfait ?", back: "Cₚ−Cᵥ=nR, ou cₚ−cᵥ=Rₛ en grandeurs massiques." }
        ],
        questions: [
          {
            id: "phys_thermo_1",
            question: "Lors d'une détente de Joule-Gay-Lussac (détente adiabatique dans le vide) d'un gaz parfait, quelles grandeurs restent constantes ?",
            options: ["A) La température \\(T\\)", "B) L'énergie interne \\(U\\)", "C) L'entropie \\(S\\)", "D) La pression \\(P\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(Q = 0\\) (adiabatique) et \\(W = 0\\) (vide, \\(P_{\\text{ext}}=0\\)), donc \\(\\Delta U = 0\\). Pour un GP, \\(U\\) ne dépend que de \\(T\\), donc \\(T\\) reste constante. En revanche, c'est irréversible, donc \\(\\Delta S > 0\\).",
            difficulty: 1,
            tags: ["joule-gay-lussac", "premier principe"],
            formula: true
          },
          {
            id: "phys_thermo_2",
            question: "Un moteur fonctionne entre une source chaude à \\(600\\,\\text{K}\\) et une source froide à \\(300\\,\\text{K}\\). Quel est son rendement maximal théorique (Carnot) ?",
            options: ["A) \\(25\\%\\)", "B) \\(50\\%\\)", "C) \\(75\\%\\)", "D) \\(100\\%\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\eta_{\\text{Carnot}} = 1 - \\frac{T_F}{T_C} = 1 - \\frac{300}{600} = 0.5 = 50\\%\\).",
            difficulty: 1,
            tags: ["carnot", "machines thermiques"],
            formula: true
          },
          {
            id: "phys_thermo_3",
            question: "Pour un gaz parfait diatomique (comme l'air, \\(\\gamma = 7/5\\)), que vaut \\(C_{V,m}\\) ?",
            options: ["A) \\(\\frac{3}{2}R\\)", "B) \\(\\frac{5}{2}R\\)", "C) \\(\\frac{7}{2}R\\)", "D) \\(R\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(C_{V,m} = \\frac{R}{\\gamma - 1} = \\frac{R}{7/5 - 1} = \\frac{5}{2}R\\).",
            difficulty: 1,
            tags: ["gaz parfait"],
            formula: true
          },
          {
            id: "phys_thermo_4",
            question: "Lors d'une transformation isotherme réversible d'un gaz parfait de \\(V_1\\) à \\(V_2\\), le travail reçu par le gaz vaut :",
            options: ["A) \\(-nRT\\ln(V_2/V_1)\\)", "B) \\(nRT\\ln(V_2/V_1)\\)", "C) \\(-P(V_2 - V_1)\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(W = -\\int_{V_1}^{V_2} \\frac{nRT}{V}\\,dV = -nRT\\ln\\left(\\frac{V_2}{V_1}\\right)\\).",
            difficulty: 1,
            tags: ["travail", "isotherme"],
            formula: true
          },
          {
            id: "phys_thermo_5",
            question: "La variation d'entropie \\(\\Delta S\\) d'un gaz parfait subissant une détente isotherme de \\(V_1\\) à \\(V_2\\) vaut :",
            options: ["A) \\(0\\)", "B) \\(nR\\ln(V_2/V_1)\\)", "C) \\(-nR\\ln(V_2/V_1)\\)", "D) \\(nC_V \\ln(V_2/V_1)\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(dS = \\frac{dU + P\\,dV}{T} = nC_V\\frac{dT}{T} + nR\\frac{dV}{V}\\). À \\(T\\) constante, \\(\\Delta S = nR\\ln\\left(\\frac{V_2}{V_1}\\right)\\).",
            difficulty: 2,
            tags: ["entropie"],
            formula: true
          },
          {
            id: "phys_thermo_6",
            question: "Dans une transformation isobare (pression constante), le transfert thermique \\(Q\\) reçu par le système est égal à :",
            options: ["A) \\(\\Delta U\\)", "B) \\(\\Delta H\\)", "C) \\(W\\)", "D) \\(T\\Delta S\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "À pression constante (sans autre travail que celui des forces de pression), \\(Q_P = \\Delta H\\).",
            difficulty: 1,
            tags: ["enthalpie"],
            formula: true
          },
          {
            id: "phys_thermo_7",
            question: "Laquelle de ces équations correspond à la loi de Laplace pour une transformation adiabatique réversible d'un GP ?",
            options: ["A) \\(PV^\\gamma = \\text{cste}\\)", "B) \\(TV^{\\gamma-1} = \\text{cste}\\)", "C) \\(PV = \\text{cste}\\)", "D) \\(T^\\gamma P^{\\gamma-1} = \\text{cste}\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(PV^\\gamma = \\text{cste}\\) et \\(TV^{\\gamma-1} = \\text{cste}\\) sont deux formes équivalentes de la loi de Laplace. En utilisant \\(PV=nRT\\), une troisième forme est \\(T^\\gamma P^{1-\\gamma}=\\text{cste}\\) ; l’option D inverse l’exposant de \\(P\\).",
            difficulty: 1,
            tags: ["laplace"],
            formula: true
          },
          {
            id: "phys_thermo_8",
            question: "L'inégalité de Clausius pour un cycle ditherme s'écrit :",
            options: ["A) \\(\\frac{Q_C}{T_C} + \\frac{Q_F}{T_F} \\le 0\\)", "B) \\(\\frac{Q_C}{T_C} + \\frac{Q_F}{T_F} \\ge 0\\)", "C) \\(Q_C + Q_F = 0\\)", "D) \\(W + Q_C + Q_F > 0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Sur un cycle, \\(\\Delta S = 0 = S_{\\text{éch}} + S_{\\text{créée}}\\), donc \\(S_{\\text{éch}} = \\frac{Q_C}{T_C} + \\frac{Q_F}{T_F} = -S_{\\text{créée}} \\le 0\\).",
            difficulty: 2,
            tags: ["clausius", "second principe"],
            formula: true
          },
          {
            id: "phys_thermo_9",
            question: "Que vaut le coefficient de performance (efficacité) maximal d'une pompe à chaleur entre \\(T_F = 270\\,\\text{K}\\) et \\(T_C = 300\\,\\text{K}\\) ?",
            options: ["A) 9", "B) 10", "C) 0.1", "D) 11", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(e_{\\text{PAC, max}} = \\frac{T_C}{T_C - T_F} = \\frac{300}{300 - 270} = \\frac{300}{30} = 10\\).",
            difficulty: 2,
            tags: ["pompe à chaleur"],
            formula: true
          },
          {
            id: "phys_thermo_10",
            question: "La vaporisation d'un corps pur à pression constante :",
            options: ["A) Est endothermique (\\(\\Delta H > 0\\))", "B) Se fait à température constante", "C) Augmente l'entropie", "D) Diminue le volume", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Le passage liquide \\(\\to\\) vapeur d'un corps pur à \\(P\\) fixée est isotherme (à \\(T_{\\text{éb}}(P)\\)) et endothermique (\\(\\Delta_{\\text{vap}}H > 0\\), et \\(\\Delta S > 0\\)).",
            difficulty: 1,
            tags: ["changement d'état"],
            formula: false
          },
          {
            id: "phys_thermo_11",
            question: "Un système isolé évolue spontanément. Son entropie \\(S\\) :",
            options: ["A) Diminue", "B) Reste toujours constante", "C) Ne peut qu'augmenter ou rester constante", "D) Tend vers 0", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Pour un système isolé, \\(\\delta S_{\\text{éch}} = 0\\), donc \\(\\Delta S = S_{\\text{créée}} \\ge 0\\).",
            difficulty: 1,
            tags: ["second principe"],
            formula: false
          },
          {
            id: "phys_thermo_12",
            question: "Quelle est l'unité SI de l'entropie ?",
            options: ["A) \\(\\text{J}\\)", "B) \\(\\text{J}\\cdot\\text{K}^{-1}\\)", "C) \\(\\text{W}\\cdot\\text{K}^{-1}\\)", "D) \\(\\text{J}\\cdot\\text{mol}^{-1}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\Delta S = Q/T\\) s'exprime en \\(\\text{J}\\cdot\\text{K}^{-1}\\).",
            difficulty: 1,
            tags: ["unités"],
            formula: true
          },
          {
            id: "phys_thermo_13",
            question: "Dans un diagramme de Clapeyron \\((P, V)\\), l'aire d'un cycle parcouru dans le sens horaire représente :",
            options: ["A) Un travail reçu positif (\\(W > 0\\))", "B) Un travail fourni positif (\\(W < 0\\), cycle moteur)", "C) La variation d'énergie interne", "D) L'entropie créée", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(W = -\\oint P\\,dV\\). Dans le sens horaire, \\(\\oint P\\,dV > 0\\), donc \\(W < 0\\) : le cycle est moteur.",
            difficulty: 2,
            tags: ["clapeyron"],
            formula: true
          },
          {
            id: "phys_thermo_14",
            question: "Lors d'une détente de Joule-Thomson (lamination adiabatique en régime permanent), quelle grandeur est conservée ?",
            options: ["A) La température \\(T\\)", "B) L'énergie interne \\(U\\)", "C) L'enthalpie \\(H\\)", "D) L'entropie \\(S\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "La détente de Joule-Thomson est isenthalpique (\\(\\Delta h = 0\\)).",
            difficulty: 2,
            tags: ["joule-thomson"],
            formula: false
          },
          {
            id: "phys_thermo_15",
            question: "Le point critique d'un corps pur correspond à la limite au-delà de laquelle :",
            options: ["A) Le solide fond", "B) On ne distingue plus le liquide du gaz (fluide supercritique)", "C) Les trois phases coexistent", "D) L'entropie s'annule", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Au-delà du point critique (\\(T > T_c\\) ou \\(P > P_c\\)), il n'y a plus de transition liquide-vapeur : le fluide est supercritique.",
            difficulty: 1,
            tags: ["corps pur"],
            formula: false
          }
        ]
      },
      // =====================================================
      // 6. ÉLECTROCINÉTIQUE
      // =====================================================
      {
        id: "electrocinetique",
        name: "Électrocinétique",
        icon: "⚡",
        theory: `<h3>1. Lois de Kirchhoff et composants</h3>
<ul>
  <li><strong>Loi des nœuds :</strong> \\(\\sum I_{\\text{entrants}} = \\sum I_{\\text{sortants}}\\).</li>
  <li><strong>Loi des mailles :</strong> La somme algébrique des tensions le long d'une maille fermée est nulle.</li>
  <li><strong>Condensateur :</strong> \\(i = C\\frac{du}{dt}\\) (continuité de \\(u_C\\)). Énergie : \\(E_c = \\frac{1}{2}Cu^2\\).</li>
  <li><strong>Bobine :</strong> \\(u = L\\frac{di}{dt}\\) (continuité de \\(i_L\\)). Énergie : \\(E_m = \\frac{1}{2}Li^2\\).</li>
</ul>
<h3>2. Régime transitoire (1er et 2nd ordre)</h3>
<ul>
  <li><strong>Circuit RC :</strong> Constante de temps \\(\\tau = RC\\).</li>
  <li><strong>Circuit RL :</strong> Constante de temps \\(\\tau = \\frac{L}{R}\\).</li>
  <li><strong>Circuit RLC série :</strong> \\(\\omega_0 = \\frac{1}{\\sqrt{LC}}\\), facteur de qualité \\(Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}\\).</li>
</ul>
<h3>3. Régime sinusoïdal forcé (RSF) et filtres</h3>
<div class="formula-box">
  Impédances complexes : \\(\\underline{Z}_R = R\\), &nbsp; \\(\\underline{Z}_L = jL\\omega\\), &nbsp; \\(\\underline{Z}_C = \\frac{1}{jC\\omega}\\)<br>
  Puissance moyenne : \\(P = U_{\\text{eff}} I_{\\text{eff}} \\cos\\varphi\\)
</div>
<p>En basse fréquence (\\(\\omega \\to 0\\)), un condensateur est équivalent à un interrupteur ouvert et une bobine à un fil. En haute fréquence (\\(\\omega \\to \\infty\\)), c'est l'inverse.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Que dit la loi des nœuds ?", back: "La somme algébrique des intensités en un nœud est nulle." },
          { id: "card_2", front: "Quelle est la constante de temps d’un circuit RC série ?", back: "τ=RC." }
        ],
        questions: [
          {
            id: "phys_elec_1",
            question: "Un condensateur de capacité \\(C = 10\\,\\mu\\text{F}\\) est chargé à travers une résistance \\(R = 100\\,\\text{k}\\Omega\\). Que vaut la constante de temps \\(\\tau\\) ?",
            options: ["A) \\(0.1\\,\\text{s}\\)", "B) \\(1\\,\\text{s}\\)", "C) \\(10\\,\\text{s}\\)", "D) \\(1\\,\\text{ms}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\tau = RC = 100\\times 10^3 \\times 10\\times 10^{-6} = 10^5 \\times 10^{-5} = 1\\,\\text{s}\\).",
            difficulty: 1,
            tags: ["RC"],
            formula: true
          },
          {
            id: "phys_elec_2",
            question: "Dans un circuit RLC série en RSF, la résonance en intensité a lieu pour la pulsation :",
            options: ["A) \\(\\omega_0 = \\sqrt{LC}\\)", "B) \\(\\omega_0 = \\frac{1}{\\sqrt{LC}}\\)", "C) \\(\\omega_0 = \\frac{R}{L}\\)", "D) \\(\\omega_0 = \\frac{1}{RC}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "L'impédance totale \\(\\underline{Z} = R + j(L\\omega - \\frac{1}{C\\omega})\\) a un module minimal égal à \\(R\\) lorsque \\(L\\omega - \\frac{1}{C\\omega} = 0 \\iff \\omega = \\omega_0 = \\frac{1}{\\sqrt{LC}}\\).",
            difficulty: 1,
            tags: ["résonance", "RLC"],
            formula: true
          },
          {
            id: "phys_elec_3",
            question: "En régime continu (\\(\\omega = 0\\)), comment se comportent respectivement un condensateur et une bobine idéale ?",
            options: ["A) Condensateur = interrupteur ouvert", "B) Bobine = fil (court-circuit)", "C) Condensateur = fil", "D) Bobine = interrupteur ouvert", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "En continu, \\(i_C = C\\frac{du_C}{dt} = 0\\) (interrupteur ouvert) et \\(u_L = L\\frac{di_L}{dt} = 0\\) (fil).",
            difficulty: 1,
            tags: ["régime continu"],
            formula: false
          },
          {
            id: "phys_elec_4",
            question: "Quelle est la fréquence de coupure à \\(-3\\,\\text{dB}\\) d'un filtre passe-bas RC ?",
            options: ["A) \\(f_c = \\frac{1}{RC}\\)", "B) \\(f_c = \\frac{1}{2\\pi RC}\\)", "C) \\(f_c = 2\\pi RC\\)", "D) \\(f_c = \\frac{RC}{2\\pi}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La pulsation de coupure est \\(\\omega_c = \\frac{1}{RC}\\), donc la fréquence de coupure est \\(f_c = \\frac{\\omega_c}{2\\pi} = \\frac{1}{2\\pi RC}\\).",
            difficulty: 1,
            tags: ["filtre"],
            formula: true
          },
          {
            id: "phys_elec_5",
            question: "Deux condensateurs de capacités \\(C_1\\) et \\(C_2\\) sont associés en SÉRIE. La capacité équivalente \\(C_{\\text{eq}}\\) vaut :",
            options: ["A) \\(C_1 + C_2\\)", "B) \\(\\frac{C_1 C_2}{C_1 + C_2}\\)", "C) \\(\\frac{C_1 + C_2}{2}\\)", "D) \\(\\sqrt{C_1 C_2}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "En série, les inverses des capacités s'ajoutent : \\(\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} \\implies C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2}\\).",
            difficulty: 1,
            tags: ["association"],
            formula: true
          },
          {
            id: "phys_elec_6",
            question: "À la résonance d'un circuit RLC série alimenté sous tension efficace \\(U\\), la tension efficace aux bornes du condensateur vaut :",
            options: ["A) \\(U\\)", "B) \\(Q U\\)", "C) \\(U/Q\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "À \\(\\omega = \\omega_0\\), \\(I = U/R\\) et \\(U_C = \\frac{I}{C\\omega_0} = \\frac{U}{RC\\omega_0} = Q U\\) (surtension).",
            difficulty: 2,
            tags: ["facteur de qualité"],
            formula: true
          },
          {
            id: "phys_elec_7",
            question: "Dans un filtre passe-bande de pulsation centrale \\(\\omega_0\\) et de facteur de qualité \\(Q\\), quelle est la largeur de la bande passante \\(\\Delta\\omega\\) ?",
            options: ["A) \\(Q \\omega_0\\)", "B) \\(\\frac{\\omega_0}{Q}\\)", "C) \\(\\frac{Q}{\\omega_0}\\)", "D) \\(\\frac{\\omega_0}{2Q}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(Q = \\frac{\\omega_0}{\\Delta\\omega} \\implies \\Delta\\omega = \\frac{\\omega_0}{Q}\\).",
            difficulty: 1,
            tags: ["bande passante"],
            formula: true
          },
          {
            id: "phys_elec_8",
            question: "Un générateur de Thévenin \\((E, r)\\) débite dans une charge \\(R\\). Pour quelle valeur de \\(R\\) la puissance reçue par la charge est-elle maximale ?",
            options: ["A) \\(R = 0\\)", "B) \\(R = r\\)", "C) \\(R = 2r\\)", "D) \\(R \\to \\infty\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(P = R I^2 = R \\frac{E^2}{(R+r)^2}\\), maximale lorsque \\(R = r\\) (adaptation d'impédance).",
            difficulty: 2,
            tags: ["thévenin", "adaptation"],
            formula: true
          },
          {
            id: "phys_elec_9",
            question: "Quelle grandeur est continue lors d'une commutation dans une bobine idéale ?",
            options: ["A) La tension \\(u_L\\)", "B) Le courant \\(i_L\\)", "C) La dérivée \\(di_L/dt\\)", "D) La puissance", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "L'énergie magnétique \\(\\frac{1}{2}Li^2\\) ne peut pas varier instantanément, donc le courant \\(i_L\\) dans une bobine est continu.",
            difficulty: 1,
            tags: ["bobine"],
            formula: false
          },
          {
            id: "phys_elec_10",
            question: "Le gain en décibels d'une fonction de transfert \\(H\\) vaut \\(G_{\\text{dB}} = 20\\log_{10}|H|\\). Si \\(|H| = 1/\\sqrt{2}\\), que vaut \\(G_{\\text{dB}}\\) ?",
            options: ["A) \\(-3\\,\\text{dB}\\)", "B) \\(-6\\,\\text{dB}\\)", "C) \\(-10\\,\\text{dB}\\)", "D) \\(-20\\,\\text{dB}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(20\\log_{10}(2^{-1/2}) = -10\\log_{10}(2) \\approx -3\\,\\text{dB}\\).",
            difficulty: 1,
            tags: ["bode"],
            formula: true
          },
          {
            id: "phys_elec_11",
            question: "La puissance moyenne dissipée par effet Joule dans une résistance \\(R\\) parcourue par un courant sinusoïdal \\(i(t) = I_m \\cos(\\omega t)\\) vaut :",
            options: ["A) \\(R I_m^2\\)", "B) \\(\\frac{1}{2} R I_m^2\\)", "C) \\(2 R I_m^2\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(P = R I_{\\text{eff}}^2\\) avec \\(I_{\\text{eff}} = \\frac{I_m}{\\sqrt{2}}\\), donc \\(P = \\frac{1}{2} R I_m^2\\).",
            difficulty: 1,
            tags: ["puissance"],
            formula: true
          },
          {
            id: "phys_elec_12",
            question: "Un circuit RL de résistance \\(R = 10\\,\\Omega\\) et d'inductance \\(L = 0.2\\,\\text{H}\\) a une constante de temps \\(\\tau\\) de :",
            options: ["A) \\(2\\,\\text{s}\\)", "B) \\(50\\,\\text{s}\\)", "C) \\(0.02\\,\\text{s}\\)", "D) \\(0.2\\,\\text{s}\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\tau = \\frac{L}{R} = \\frac{0.2}{10} = 0.02\\,\\text{s} = 20\\,\\text{ms}\\).",
            difficulty: 1,
            tags: ["RL"],
            formula: true
          },
          {
            id: "phys_elec_13",
            question: "L'impédance complexe d'un condensateur est \\(\\underline{Z}_C = \\frac{1}{jC\\omega}\\). Quel est le déphasage du courant par rapport à la tension ?",
            options: ["A) Le courant est en avance de \\(\\pi/2\\)", "B) Le courant est en retard de \\(\\pi/2\\)", "C) Ils sont en phase", "D) Ils sont en opposition de phase", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\underline{I} = jC\\omega \\underline{U}\\), donc \\(\\arg(\\underline{I}/\\underline{U}) = +\\frac{\\pi}{2}\\) : le courant est en avance de \\(\\pi/2\\) sur la tension.",
            difficulty: 2,
            tags: ["impédance"],
            formula: true
          },
          {
            id: "phys_elec_14",
            question: "Un diviseur de tension est constitué de \\(R_1\\) et \\(R_2\\) en série alimentées par \\(E\\). La tension aux bornes de \\(R_2\\) (à vide) vaut :",
            options: ["A) \\(E \\frac{R_1}{R_1+R_2}\\)", "B) \\(E \\frac{R_2}{R_1+R_2}\\)", "C) \\(E \\frac{R_1+R_2}{R_2}\\)", "D) \\(E \\frac{R_2}{R_1}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Formule du pont diviseur de tension : \\(U_2 = E \\frac{R_2}{R_1+R_2}\\).",
            difficulty: 1,
            tags: ["diviseur"],
            formula: true
          },
          {
            id: "phys_elec_15",
            question: "Au bout d'une durée \\(t = 3\\tau\\) lors de la charge d'un condensateur initialement déchargé, la tension \\(u_C\\) atteint environ :",
            options: ["A) \\(63\\%\\) de \\(E\\)", "B) \\(86\\%\\) de \\(E\\)", "C) \\(95\\%\\) de \\(E\\)", "D) \\(99\\%\\) de \\(E\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(1 - e^{-3} \\approx 1 - 0.05 = 0.95 = 95\\%\\) (à \\(\\tau\\) : 63%, à \\(3\\tau\\) : 95%, à \\(5\\tau\\) : 99%).",
            difficulty: 1,
            tags: ["RC"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 7. ÉLECTROSTATIQUE ET MAGNÉTOSTATIQUE
      // =====================================================
      {
        id: "electromagnetisme",
        name: "Électrostatique et Magnétostatique",
        icon: "🧲",
        theory: `<h3>1. Électrostatique</h3>
<ul>
  <li><strong>Champ et potentiel :</strong> \\(\\vec{E} = -\\overrightarrow{\\text{grad}}\\,V\\). Pour une charge ponctuelle : \\(V(r) = \\frac{q}{4\\pi\\varepsilon_0 r}\\), \\(\\vec{E} = \\frac{q}{4\\pi\\varepsilon_0 r^2}\\vec{u}_r\\).</li>
  <li><strong>Théorème de Gauss :</strong> \\(\\oiint_S \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{int}}}{\\varepsilon_0}\\).</li>
  <li><strong>Condensateur plan :</strong> \\(E = \\frac{\\sigma}{\\varepsilon_0}\\), capacité \\(C = \\frac{\\varepsilon_0 S}{e}\\), énergie volumique \\(u_e = \\frac{1}{2}\\varepsilon_0 E^2\\).</li>
</ul>
<h3>2. Magnétostatique</h3>
<ul>
  <li><strong>Force de Lorentz :</strong> \\(\\vec{F} = q(\\vec{E} + \\vec{v} \\wedge \\vec{B})\\). La force magnétique ne travaille pas !</li>
  <li><strong>Force de Laplace :</strong> \\(d\\vec{F} = I\\,d\\vec{\\ell} \\wedge \\vec{B}\\).</li>
  <li><strong>Théorème d'Ampère :</strong> \\(\\oint_\\mathcal{C} \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enlacé}}\\).</li>
  <li><strong>Solénoïde infini :</strong> \\(B = \\mu_0 n I\\) à l'intérieur (uniforme), nul à l'extérieur.</li>
</ul>
<h3>3. Induction : un flux qui varie crée une tension</h3>
<p>Si le flux magnétique \\(\\Phi_B=\\int_S\\vec{B}\\cdot d\\vec{S}\\) à travers un circuit change, une force électromotrice apparaît :</p>
<div class="formula-box">\\(e=-\\frac{d\\Phi_B}{dt}\\) (loi de Faraday-Lenz)</div>
<p>Le signe moins traduit la loi de Lenz : le courant induit s'oppose à la variation de flux qui l'a produit. Pour une bobine de \\(N\\) spires, \\(e=-N\\,d\\Phi_B/dt\\).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Que dit la loi de Gauss électrique ?", back: "Le flux de E sur une surface fermée vaut Qint/ε₀." },
          { id: "card_2", front: "Que dit la loi d’Ampère en régime stationnaire ?", back: "La circulation de B sur un contour fermé vaut μ₀ fois le courant enlacé." }
        ],
        questions: [
          {
            id: "phys_em_1",
            question: "Une charge \\(q > 0\\) pénètre avec une vitesse \\(\\vec{v}\\) perpendiculaire à un champ magnétique uniforme \\(\\vec{B}\\). Sa trajectoire est :",
            options: ["A) Rectiligne uniforme", "B) Parabolique", "C) Circulaire uniforme", "D) Elliptique", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "La force magnétique \\(q\\vec{v}\\wedge\\vec{B}\\) ne travaille pas (donc \\(v = \\text{cste}\\)) et est perpendiculaire à \\(\\vec{v}\\) et \\(\\vec{B}\\), donnant un mouvement circulaire uniforme de rayon \\(R = \\frac{mv}{qB}\\).",
            difficulty: 1,
            tags: ["lorentz"],
            formula: true
          },
          {
            id: "phys_em_2",
            question: "À l'intérieur d'une sphère uniformément chargée en surface (charge totale \\(Q\\)), le champ électrostatique vaut :",
            options: ["A) \\(\\frac{Q}{4\\pi\\varepsilon_0 r^2}\\)", "B) \\(0\\)", "C) \\(\\frac{Q r}{4\\pi\\varepsilon_0 R^3}\\)", "D) Infini", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par le théorème de Gauss appliqué à une sphère de rayon \\(r < R\\), la charge intérieure est nulle (\\(Q_{\\text{int}}=0\\)), donc par symétrie sphérique \\(\\vec{E} = \\vec{0}\\).",
            difficulty: 1,
            tags: ["gauss"],
            formula: true
          },
          {
            id: "phys_em_3",
            question: "Quel est le champ magnétique créé par un fil rectiligne infini parcouru par un courant \\(I\\) à une distance \\(r\\) ?",
            options: ["A) \\(\\frac{\\mu_0 I}{2\\pi r}\\)", "B) \\(\\frac{\\mu_0 I}{4\\pi r^2}\\)", "C) \\(\\mu_0 I r\\)", "D) \\(\\frac{\\mu_0 I}{2 r}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Par le théorème d'Ampère sur un cercle de rayon \\(r\\) centré sur le fil : \\(B \\cdot 2\\pi r = \\mu_0 I \\implies B = \\frac{\\mu_0 I}{2\\pi r}\\).",
            difficulty: 1,
            tags: ["ampère"],
            formula: true
          },
          {
            id: "phys_em_4",
            question: "Le champ magnétique à l'intérieur d'un solénoïde infini comportant \\(n\\) spires par unité de longueur parcourues par un courant \\(I\\) vaut :",
            options: ["A) \\(\\mu_0 n I\\)", "B) \\(\\frac{\\mu_0 n I}{2}\\)", "C) \\(\\mu_0 I / n\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Application classique du théorème d'Ampère : \\(B = \\mu_0 n I\\) (dirigé selon l'axe).",
            difficulty: 1,
            tags: ["solénoïde", "ampère"],
            formula: true
          },
          {
            id: "phys_em_5",
            question: "La capacité d'un condensateur plan de surface \\(S\\) et d'épaisseur \\(e\\) (dans le vide) vaut :",
            options: ["A) \\(\\frac{\\varepsilon_0 S}{e}\\)", "B) \\(\\frac{\\varepsilon_0 e}{S}\\)", "C) \\(\\varepsilon_0 S e\\)", "D) \\(\\frac{S}{\\varepsilon_0 e}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(U = E e = \\frac{\\sigma}{\\varepsilon_0}e = \\frac{Q e}{\\varepsilon_0 S} \\implies C = \\frac{Q}{U} = \\frac{\\varepsilon_0 S}{e}\\).",
            difficulty: 1,
            tags: ["condensateur"],
            formula: true
          },
          {
            id: "phys_em_6",
            question: "Le potentiel électrostatique \\(V\\) est relié au champ \\(\\vec{E}\\) par :",
            options: ["A) \\(\\vec{E} = \\overrightarrow{\\text{grad}}\\,V\\)", "B) \\(\\vec{E} = -\\overrightarrow{\\text{grad}}\\,V\\)", "C) \\(V = \\text{div}\\,\\vec{E}\\)", "D) \\(\\vec{E} = \\overrightarrow{\\text{rot}}\\,V\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\vec{E} = -\\overrightarrow{\\text{grad}}\\,V\\) : le champ électrique est dirigé vers les potentiels décroissants.",
            difficulty: 1,
            tags: ["potentiel"],
            formula: true
          },
          {
            id: "phys_em_7",
            question: "Une particule de charge \\(q\\) décrit un cercle dans un champ \\(\\vec{B}\\) uniforme. Quelle est sa pulsation cyclotron \\(\\omega_c\\) ?",
            options: ["A) \\(\\frac{|q|B}{m}\\)", "B) \\(\\frac{m}{|q|B}\\)", "C) \\(\\frac{q B}{2\\pi m}\\)", "D) \\(|q|Bm\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(R = \\frac{mv}{|q|B}\\) et \\(\\omega_c = \\frac{v}{R} = \\frac{|q|B}{m}\\) (indépendante de la vitesse).",
            difficulty: 2,
            tags: ["cyclotron"],
            formula: true
          },
          {
            id: "phys_em_8",
            question: "À grande distance \\(r\\) d'un dipôle électrostatique, le champ \\(\\vec{E}\\) décroît en :",
            options: ["A) \\(1/r\\)", "B) \\(1/r^2\\)", "C) \\(1/r^3\\)", "D) \\(1/r^4\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Le potentiel d'un dipôle décroît en \\(1/r^2\\), donc son gradient (le champ \\(\\vec{E}\\)) décroît en \\(1/r^3\\).",
            difficulty: 2,
            tags: ["dipôle"],
            formula: true
          },
          {
            id: "phys_em_9",
            question: "Deux fils parallèles infinis parcourus par des courants de MÊME sens :",
            options: ["A) S'attirent", "B) Se repoussent", "C) N'exercent aucune force l'un sur l'autre", "D) Tournent l'un autour de l'autre", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Par la force de Laplace, deux courants parallèles de même sens s'attirent ; de sens contraires, ils se repoussent.",
            difficulty: 2,
            tags: ["laplace"],
            formula: false
          },
          {
            id: "phys_em_10",
            question: "Quelle est l'unité SI du champ magnétique \\(B\\) ?",
            options: ["A) Le Weber (Wb)", "B) Le Tesla (T)", "C) Le Henry (H)", "D) L'Ampère par mètre (A/m)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "L'unité SI de \\(B\\) est le Tesla (T). (Le Weber est l'unité du flux magnétique, le Henry celle de l'inductance).",
            difficulty: 1,
            tags: ["unités"],
            formula: false
          },
          {
            id: "phys_em_11",
            question: "Le flux du champ magnétique \\(\\vec{B}\\) à travers toute surface fermée est :",
            options: ["A) Proportionnel aux courants enlacés", "B) Toujours nul", "C) Égal à \\(\\mu_0 Q_{\\text{int}}\\)", "D) Positif", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Équation de Maxwell-flux : \\(\\text{div}\\,\\vec{B} = 0 \\implies \\oiint_S \\vec{B}\\cdot d\\vec{S} = 0\\) (flux conservatif).",
            difficulty: 1,
            tags: ["flux magnétique"],
            formula: true
          },
          {
            id: "phys_em_12",
            question: "La densité volumique d'énergie magnétique dans le vide vaut :",
            options: ["A) \\(\\frac{B^2}{2\\mu_0}\\)", "B) \\(\\frac{1}{2}\\mu_0 B^2\\)", "C) \\(\\frac{B}{2\\mu_0}\\)", "D) \\(\\mu_0 B^2\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(u_m = \\frac{B^2}{2\\mu_0}\\) (analogue à \\(u_e = \\frac{1}{2}\\varepsilon_0 E^2\\)).",
            difficulty: 2,
            tags: ["énergie magnétique"],
            formula: true
          },
          {
            id: "phys_em_13",
            question: "Un plan infini uniformément chargé avec la densité surfacique \\(\\sigma > 0\\) crée de part et d'autre un champ :",
            options: ["A) \\(\\frac{\\sigma}{\\varepsilon_0}\\)", "B) \\(\\frac{\\sigma}{2\\varepsilon_0}\\)", "C) \\(\\frac{\\sigma}{4\\pi\\varepsilon_0 r}\\)", "D) Nul", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par le théorème de Gauss sur un cylindre traversant le plan : \\(2 E S = \\frac{\\sigma S}{\\varepsilon_0} \\implies E = \\frac{\\sigma}{2\\varepsilon_0}\\).",
            difficulty: 1,
            tags: ["gauss"],
            formula: true
          },
          {
            id: "phys_em_14",
            question: "Pour qu'un filtre de Wien (champs \\(\\vec{E}\\) et \\(\\vec{B}\\) croisés orthogonaux) laisse passer une particule chargée en ligne droite, sa vitesse doit valoir :",
            options: ["A) \\(v = E \\cdot B\\)", "B) \\(v = E / B\\)", "C) \\(v = B / E\\)", "D) \\(v = \\sqrt{E/B}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La force de Lorentz s'annule si \\(qE = qvB \\implies v = \\frac{E}{B}\\).",
            difficulty: 2,
            tags: ["lorentz"],
            formula: true
          },
          {
            id: "phys_em_15",
            question: "La circulation du champ électrostatique \\(\\vec{E}\\) le long d'un contour fermé quelconque est :",
            options: ["A) Toujours nulle", "B) Égale à \\(Q_{\\text{int}}/\\varepsilon_0\\)", "C) Égale à \\(\\mu_0 I\\)", "D) Toujours positive", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\vec{E} = -\\overrightarrow{\\text{grad}}\\,V\\) donc \\(\\overrightarrow{\\text{rot}}\\,\\vec{E} = \\vec{0}\\) : la circulation le long d'une courbe fermée est toujours nulle.",
            difficulty: 1,
            tags: ["circulation"],
            formula: true
          },
          {
            id: "phys_em_16",
            question: "Une bobine est traversée par un flux magnétique qui diminue. Le courant induit crée un champ qui :",
            options: ["A) Renforce la diminution du flux", "B) S'oppose à la diminution du flux", "C) Est toujours nul", "D) Dépend uniquement de la résistance", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Selon la loi de Lenz, le courant induit s'oppose à la variation de flux. Si le flux diminue, son champ tend donc à le maintenir.",
            difficulty: 2,
            tags: ["induction", "loi de Lenz"],
            formula: false
          },
          {
            id: "phys_em_17",
            question: "Le flux à travers une spire passe de \\(0{,}4\\,\\text{Wb}\\) à \\(0\\) en \\(0{,}2\\,\\text{s}\\). Quelle est la valeur absolue de la f.é.m. moyenne induite ?",
            options: ["A) \\(0{,}08\\,\\text{V}\\)", "B) \\(0{,}5\\,\\text{V}\\)", "C) \\(2\\,\\text{V}\\)", "D) \\(5\\,\\text{V}\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Pour une spire, \(|e_{\\text{moy}}|=|\\Delta\\Phi|/\\Delta t=0{,}4/0{,}2=2\\,\\text{V}\).",
            difficulty: 1,
            tags: ["induction", "Faraday"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 8. ONDES ET INTERFÉRENCES
      // =====================================================
      {
        id: "ondes",
        name: "Ondes et interférences",
        icon: "〰️",
        theory: `<h3>1. Équation d'onde de d'Alembert</h3>
<div class="formula-box">
  \\(\\frac{\\partial^2 s}{\\partial x^2} - \\frac{1}{c^2}\\frac{\\partial^2 s}{\\partial t^2} = 0\\)
</div>
<p>Solution générale : \\(s(x,t) = f(t - x/c) + g(t + x/c)\\) (onde progressive se propageant à la célérité \\(c\\) dans le sens \\(+x\\) et \\(-x\\)).</p>
<ul>
  <li><strong>Onde plane progressive harmonique (OPPH) :</strong> \\(s(x,t) = A\\cos(\\omega t - kx + \\varphi_0)\\), avec \\(\\omega = ck\\), \\(k = \\frac{2\\pi}{\\lambda}\\), \\(\\lambda = cT = \\frac{c}{f}\\).</li>
</ul>
<h3>2. Ondes stationnaires (corde de Melde)</h3>
<p>Pour une corde de longueur \\(L\\) fixée aux deux extrémités, les longueurs d'onde des modes propres sont \\(\\lambda_n = \\frac{2L}{n}\\) et les fréquences \\(f_n = n \\frac{c}{2L}\\) (\\(n \\in \\mathbb{N}^*\\)).</p>
<h3>3. Interférences à deux ondes (Fentes d'Young)</h3>
<div class="formula-box">
  Intensité : \\(I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\varphi\\) &nbsp;|&nbsp; \\(\\Delta\\varphi = \\frac{2\\pi \\delta}{\\lambda}\\)<br>
  Fentes d'Young : \\(\\delta \\approx \\frac{a x}{D}\\) &nbsp;|&nbsp; Interfrange : \\(i = \\frac{\\lambda D}{a}\\)
</div>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle relation lie célérité, longueur d’onde et fréquence ?", back: "c=λf." },
          { id: "card_2", front: "Quand les interférences sont-elles constructives ?", back: "Quand la différence de marche δ=kλ, avec k entier, pour des sources cohérentes." }
        ],
        questions: [
          {
            id: "phys_ondes_1",
            question: "Une onde sonore se propage dans l'air à \\(c = 340\\,\\text{m/s}\\) à la fréquence \\(f = 680\\,\\text{Hz}\\). Quelle est sa longueur d'onde \\(\\lambda\\) ?",
            options: ["A) \\(2\\,\\text{m}\\)", "B) \\(0.5\\,\\text{m}\\)", "C) \\(1\\,\\text{m}\\)", "D) \\(0.25\\,\\text{m}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\lambda = \\frac{c}{f} = \\frac{340}{680} = 0.5\\,\\text{m}\\).",
            difficulty: 1,
            tags: ["longueur d'onde"],
            formula: true
          },
          {
            id: "phys_ondes_2",
            question: "Dans le dispositif des fentes d'Young (écartement \\(a\\), distance à l'écran \\(D\\), longueur d'onde \\(\\lambda\\)), que vaut l'interfrange \\(i\\) ?",
            options: ["A) \\(\\frac{\\lambda a}{D}\\)", "B) \\(\\frac{\\lambda D}{a}\\)", "C) \\(\\frac{a D}{\\lambda}\\)", "D) \\(\\frac{D}{\\lambda a}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Formule fondamentale des fentes d'Young : \\(i = \\frac{\\lambda D}{a}\\).",
            difficulty: 1,
            tags: ["young", "interférences"],
            formula: true
          },
          {
            id: "phys_ondes_3",
            question: "Les interférences de deux ondes cohérentes sont constructives lorsque la différence de marche \\(\\delta\\) vaut (avec \\(k \\in \\mathbb{Z}\\)) :",
            options: ["A) \\(k\\lambda\\)", "B) \\((k + 1/2)\\lambda\\)", "C) \\(k\\lambda/2\\)", "D) \\(2k\\lambda\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Interférence constructive \\(\\iff \\Delta\\varphi = 2k\\pi \\iff \\delta = k\\lambda\\).",
            difficulty: 1,
            tags: ["interférences"],
            formula: true
          },
          {
            id: "phys_ondes_4",
            question: "Une onde a pour équation \\(y(x,t) = 0.05 \\cos(10\\pi t - 2\\pi x)\\) (en unités SI). Quelles sont sa célérité \\(c\\) et sa longueur d'onde \\(\\lambda\\) ?",
            options: ["A) \\(c = 5\\,\\text{m/s}\\)", "B) \\(\\lambda = 1\\,\\text{m}\\)", "C) \\(c = 20\\,\\text{m/s}\\)", "D) \\(\\lambda = 2\\,\\text{m}\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(\\omega = 10\\pi\\,\\text{rad/s}\\) et \\(k = 2\\pi\\,\\text{rad/m}\\). Donc \\(\\lambda = \\frac{2\\pi}{k} = 1\\,\\text{m}\\) et \\(c = \\frac{\\omega}{k} = \\frac{10\\pi}{2\\pi} = 5\\,\\text{m/s}\\).",
            difficulty: 2,
            tags: ["OPPH"],
            formula: true
          },
          {
            id: "phys_ondes_5",
            question: "La célérité des ondes transversales sur une corde tendue de tension \\(T\\) et de masse linéique \\(\\mu\\) vaut :",
            options: ["A) \\(\\sqrt{T/\\mu}\\)", "B) \\(\\sqrt{\\mu/T}\\)", "C) \\(T/\\mu\\)", "D) \\(\\sqrt{T\\mu}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Formule de la célérité sur une corde : \\(c = \\sqrt{\\frac{T}{\\mu}}\\).",
            difficulty: 1,
            tags: ["corde vibrante"],
            formula: true
          },
          {
            id: "phys_ondes_6",
            question: "Dans une onde stationnaire, quelle est la distance entre deux nœuds consécutifs ?",
            options: ["A) \\(\\lambda\\)", "B) \\(\\lambda/2\\)", "C) \\(\\lambda/4\\)", "D) \\(2\\lambda\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La distance entre deux nœuds (ou deux ventres) consécutifs est \\(\\frac{\\lambda}{2}\\).",
            difficulty: 1,
            tags: ["onde stationnaire"],
            formula: true
          },
          {
            id: "phys_ondes_7",
            question: "Pour deux sources cohérentes de même intensité \\(I_0\\), que vaut l'intensité maximale lors des interférences ?",
            options: ["A) \\(I_0\\)", "B) \\(2I_0\\)", "C) \\(4I_0\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(I = I_0 + I_0 + 2I_0\\cos\\Delta\\varphi = 2I_0(1 + \\cos\\Delta\\varphi)\\). Pour \\(\\cos\\Delta\\varphi = 1\\), \\(I_{\\max} = 4I_0\\).",
            difficulty: 1,
            tags: ["interférences"],
            formula: true
          },
          {
            id: "phys_ondes_8",
            question: "Par rapport à la propagation dans le vide, une onde lumineuse passant dans le verre d'indice \\(n\\) conserve :",
            options: ["A) Sa longueur d'onde \\(\\lambda\\)", "B) Sa fréquence \\(f\\)", "C) Sa célérité \\(c\\)", "D) Son nombre d'onde \\(k\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La fréquence \\(f\\) (et donc la pulsation \\(\\omega\\)) est imposée par la source et ne change pas lors du changement de milieu. \\(v = c/n\\) et \\(\\lambda = \\lambda_0/n\\) diminuent.",
            difficulty: 1,
            tags: ["réfraction", "fréquence"],
            formula: false
          },
          {
            id: "phys_ondes_9",
            question: "Lors de la diffraction d'une onde lumineuse de longueur d'onde \\(\\lambda\\) par une fente de largeur \\(a\\), le demi-angle de diffraction \\(\\theta\\) du premier minimum vaut (pour petits angles) :",
            options: ["A) \\(\\theta = \\frac{\\lambda}{a}\\)", "B) \\(\\theta = \\frac{a}{\\lambda}\\)", "C) \\(\\theta = 1.22\\frac{\\lambda}{a}\\)", "D) \\(\\theta = \\frac{\\lambda}{2a}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Pour une fente rectiligne de largeur \\(a\\), \\(\\theta = \\frac{\\lambda}{a}\\). (Le facteur \\(1.22\\) correspond à une ouverture circulaire de diamètre \\(D\\)).",
            difficulty: 1,
            tags: ["diffraction"],
            formula: true
          },
          {
            id: "phys_ondes_10",
            question: "Une corde de longueur \\(L = 1\\,\\text{m}\\) fixée aux deux bouts vibre dans son mode fondamental (\\(n=1\\)) à \\(f_1 = 200\\,\\text{Hz}\\). Quelle est la célérité de l'onde sur la corde ?",
            options: ["A) \\(100\\,\\text{m/s}\\)", "B) \\(200\\,\\text{m/s}\\)", "C) \\(400\\,\\text{m/s}\\)", "D) \\(800\\,\\text{m/s}\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Pour le fondamental, \\(L = \\lambda_1 / 2 \\implies \\lambda_1 = 2L = 2\\,\\text{m}\\). Donc \\(c = \\lambda_1 f_1 = 2 \\times 200 = 400\\,\\text{m/s}\\).",
            difficulty: 2,
            tags: ["modes propres"],
            formula: true
          },
          {
            id: "phys_ondes_11",
            question: "Si le contraste (visibilité) des franges d'interférence vaut \\(V = \\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}} = 1\\), alors :",
            options: ["A) \\(I_1 = I_2\\)", "B) \\(I_{\\min} = 0\\)", "C) Les sources sont incohérentes", "D) Les franges sont invisibles", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(V = 1 \\iff I_{\\min} = 0\\), ce qui pour deux sources cohérentes totalement corrélées signifie \\(I_1 = I_2\\).",
            difficulty: 2,
            tags: ["contraste"],
            formula: true
          },
          {
            id: "phys_ondes_12",
            question: "L'effet Doppler pour une source sonore s'approchant d'un observateur immobile à la vitesse \\(v_s\\) donne une fréquence perçue :",
            options: ["A) Plus grave (\\(f' < f\\))", "B) Plus aiguë (\\(f' > f\\))", "C) Identique (\\(f' = f\\))", "D) Nulle", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(f' = \\frac{f}{1 - v_s/c} > f\\) : les fronts d'onde sont comprimés, le son perçu est plus aigu.",
            difficulty: 1,
            tags: ["doppler"],
            formula: true
          },
          {
            id: "phys_ondes_13",
            question: "Une onde sonore dans un fluide est une onde :",
            options: ["A) Transversale", "B) Longitudinale", "C) Électromagnétique", "D) Qui se propage dans le vide", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le son dans un fluide est une onde mécanique longitudinale de compression-dilatation (elle nécessite un milieu matériel).",
            difficulty: 1,
            tags: ["acoustique"],
            formula: false
          },
          {
            id: "phys_ondes_14",
            question: "Lors de la réflexion d'une onde sur une extrémité fixe d'une corde, le coefficient de réflexion en amplitude vaut :",
            options: ["A) \\(+1\\)", "B) \\(-1\\)", "C) \\(0\\)", "D) \\(1/2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le déplacement total au point fixe doit être nul : \\(y_i + y_r = 0 \\implies y_r = -y_i\\), soit un déphasage de \\(\\pi\\) (coefficient \\(-1\\)).",
            difficulty: 2,
            tags: ["réflexion"],
            formula: true
          },
          {
            id: "phys_ondes_15",
            question: "La relation de dispersion dans le vide pour les ondes électromagnétiques est :",
            options: ["A) \\(\\omega = ck\\)", "B) \\(\\omega^2 = \\omega_p^2 + c^2 k^2\\)", "C) \\(\\omega = k^2\\)", "D) \\(\\omega = c/k\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Le vide est un milieu non dispersif où \\(\\omega = ck\\) (la vitesse de phase est égale à la vitesse de groupe \\(c\\)).",
            difficulty: 1,
            tags: ["dispersion"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 9. MÉCANIQUE DES FLUIDES
      // =====================================================
      {
        id: "fluides",
        name: "Mécanique des fluides",
        icon: "💧",
        theory: `<h3>1. Statique des fluides (dans le champ de pesanteur \\(\\vec{g} = -g\\vec{u}_z\\))</h3>
<div class="formula-box">
  Équation fondamentale : \\(\\overrightarrow{\\text{grad}}\\,P = \\rho \\vec{g} \\implies \\frac{dP}{dz} = -\\rho g\\)
</div>
<ul>
  <li><strong>Fluide incompressible (\\(\\rho = \\text{cste}\\)) :</strong> \\(P(z) + \\rho g z = \\text{cste}\\), soit \\(P_B - P_A = \\rho g h\\) (\\(h = z_A - z_B\\)).</li>
  <li><strong>Atmosphère isotherme (GP) :</strong> \\(P(z) = P_0 e^{-z/H}\\) avec \\(H = \\frac{RT}{Mg}\\).</li>
  <li><strong>Poussée d'Archimède :</strong> Tout corps immergé subit une force verticale vers le haut égale au poids du volume de fluide déplacé : \\(\\vec{\\Pi} = -\\rho_{\\text{fluide}} V_{\\text{imm}} \\vec{g}\\).</li>
</ul>
<h3>2. Dynamique des fluides parfaits (Équation de Bernoulli)</h3>
<p>Pour un écoulement permanent, incompressible et sans viscosité, Bernoulli s'applique le long d'une ligne de courant. Si l'écoulement est aussi irrotationnel, la même constante vaut dans tout le fluide.</p>
<div class="formula-box">
  \\(P + \\frac{1}{2}\\rho v^2 + \\rho g z = \\text{cste}\\)
</div>
<p><strong>Conservation du débit volumique :</strong> \\(D_v = S \\cdot v = \\text{cste}\\) (effet Venturi : si la section \\(S\\) diminue, la vitesse moyenne \\(v\\) augmente ; à altitude égale, Bernoulli donne une pression statique plus faible).</p>
<blockquote><strong>Portance :</strong> Bernoulli relie vitesse et pression dans l'écoulement, mais ne suffit pas à lui seul à expliquer une aile. L'incidence et la forme de l'aile dévient l'air vers le bas et créent une répartition de pression ; la résultante aérodynamique peut alors avoir une composante vers le haut.</blockquote>`,
        courseQuestions: [
          { id: "card_1", front: "Quelles hypothèses usuelles permettent d’appliquer Bernoulli ?", back: "Écoulement stationnaire d’un fluide parfait incompressible, sans apport de travail ni dissipation visqueuse significative." },
          { id: "card_2", front: "Comment s’exprime la conservation du débit volumique ?", back: "Qᵥ=Sv est constant pour un écoulement stationnaire incompressible sans source." }
        ],
        questions: [
          {
            id: "phys_fl_1",
            question: "À quelle profondeur dans l'eau (\\(\\rho = 1000\\,\\text{kg/m}^3\\), \\(g \\approx 10\\,\\text{m/s}^2\\)) la pression augmente-t-elle de \\(1\\,\\text{bar}\\) (\\(10^5\\,\\text{Pa}\\)) ?",
            options: ["A) \\(1\\,\\text{m}\\)", "B) \\(10\\,\\text{m}\\)", "C) \\(100\\,\\text{m}\\)", "D) \\(0.1\\,\\text{m}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\Delta P = \\rho g h \\implies h = \\frac{10^5}{1000 \\times 10} = 10\\,\\text{m}\\).",
            difficulty: 1,
            tags: ["hydrostatique"],
            formula: true
          },
          {
            id: "phys_fl_2",
            question: "Un glaçon de masse volumique \\(\\rho_g = 0.9\\,\\text{g/cm}^3\\) flotte dans l'eau (\\(\\rho_e = 1.0\\,\\text{g/cm}^3\\)). Quelle fraction de son volume est immergée ?",
            options: ["A) \\(10\\%\\)", "B) \\(50\\%\\)", "C) \\(90\\%\\)", "D) \\(100\\%\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "À l'équilibre, le poids égale la poussée d'Archimède : \\(\\rho_g V g = \\rho_e V_{\\text{imm}} g \\implies \\frac{V_{\\text{imm}}}{V} = \\frac{\\rho_g}{\\rho_e} = 0.9 = 90\\%\\).",
            difficulty: 1,
            tags: ["archimède"],
            formula: true
          },
          {
            id: "phys_fl_3",
            question: "Dans un tube de Venturi horizontal, la section passe de \\(S_1\\) à \\(S_2 = S_1 / 2\\) pour un fluide incompressible parfait. La vitesse \\(v_2\\) et la pression \\(P_2\\) vérifient :",
            options: ["A) \\(v_2 = 2 v_1\\)", "B) \\(P_2 < P_1\\)", "C) \\(v_2 = v_1 / 2\\)", "D) \\(P_2 > P_1\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Conservation du débit : \\(S_1 v_1 = S_2 v_2 \\implies v_2 = 2v_1\\). Par Bernoulli (à \\(z\\) constant), \\(P_1 + \\frac{1}{2}\\rho v_1^2 = P_2 + \\frac{1}{2}\\rho v_2^2\\), donc comme \\(v_2 > v_1\\), \\(P_2 < P_1\\).",
            difficulty: 1,
            tags: ["bernoulli", "venturi"],
            formula: true
          },
          {
            id: "phys_fl_4",
            question: "D'après la formule de Torricelli, l'eau s'écoulant par un petit orifice situé à une profondeur \\(h\\) sous la surface libre d'un grand réservoir sort à la vitesse :",
            options: ["A) \\(\\sqrt{gh}\\)", "B) \\(\\sqrt{2gh}\\)", "C) \\(2gh\\)", "D) \\(gh\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Bernoulli entre la surface (\\(P_0, v\\approx 0, z=h\\)) et l'orifice (\\(P_0, v, z=0\\)) donne \\(\\rho g h = \\frac{1}{2}\\rho v^2 \\implies v = \\sqrt{2gh}\\).",
            difficulty: 1,
            tags: ["torricelli", "bernoulli"],
            formula: true
          },
          {
            id: "phys_fl_5",
            question: "Quelle est la dimension de \\(\\frac{1}{2}\\rho v^2\\) (pression dynamique) ?",
            options: ["A) Une énergie", "B) Une force", "C) Une pression (Pascal)", "D) Une puissance", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Dans l'équation de Bernoulli \\(P + \\frac{1}{2}\\rho v^2 + \\rho g z = \\text{cste}\\), chaque terme est homogène à une pression (en Pa, soit des \\(\\text{J/m}^3\\)).",
            difficulty: 1,
            tags: ["bernoulli", "unités"],
            formula: false
          },
          {
            id: "phys_fl_6",
            question: "Dans un modèle d'écoulement incompressible, parfait et stationnaire autour d'un profil, si la vitesse locale est plus grande sur l'extrados que sur l'intrados à même altitude, Bernoulli prédit :",
            options: ["A) Une pression statique plus faible sur l'extrados", "B) Une pression statique plus forte sur l'extrados", "C) Des pressions statiques égales", "D) Une pression dynamique nulle sur l'extrados", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "À altitude égale, Bernoulli donne P + ½ρv² = constante : si la vitesse locale est plus grande sur l'extrados dans les hypothèses indiquées, la pression statique y est plus faible. Cette relation ne détermine pas pourquoi le champ de vitesse prend cette forme ; Bernoulli seul ne constitue donc pas une explication complète de la portance.",
            difficulty: 1,
            tags: ["aérodynamique", "bernoulli"],
            formula: false
          },
          {
            id: "phys_fl_7",
            question: "Dans une atmosphère isotherme de gaz parfait, la pression varie avec l'altitude \\(z\\) selon :",
            options: ["A) Une loi linéaire", "B) Une décroissance exponentielle \\(P_0 e^{-z/H}\\)", "C) Une loi quadratique", "D) Une constante", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\frac{dP}{dz} = -\\rho g = -\\frac{PM}{RT}g \\implies P(z) = P_0 e^{-z/H}\\) avec \\(H = \\frac{RT}{Mg} \\approx 8.5\\,\\text{km}\\).",
            difficulty: 2,
            tags: ["atmosphère"],
            formula: true
          },
          {
            id: "phys_fl_8",
            question: "Un tube de Pitot mesure la vitesse \\(v\\) d'un avion par différence entre la pression totale \\(P_t\\) et la pression statique \\(P_s\\). On a :",
            options: ["A) \\(P_t - P_s = \\frac{1}{2}\\rho v^2\\)", "B) \\(P_t - P_s = \\rho v^2\\)", "C) \\(P_t + P_s = \\frac{1}{2}\\rho v^2\\)", "D) \\(P_t - P_s = \\rho g v\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "En régime incompressible, \\(P_t = P_s + \\frac{1}{2}\\rho v^2\\), donc \\(v = \\sqrt{\\frac{2(P_t - P_s)}{\\rho}}\\).",
            difficulty: 2,
            tags: ["pitot", "bernoulli"],
            formula: true
          },
          {
            id: "phys_fl_9",
            question: "Un glaçon flotte dans un verre d'eau rempli à ras bord. Quand le glaçon fond entièrement, le niveau de l'eau :",
            options: ["A) Monte et déborde", "B) Baisse", "C) Reste exactement identique", "D) Dépend de la température", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Le poids du glaçon vaut le poids du volume d'eau déplacé. En fondant, le glaçon donne exactement ce même volume d'eau liquide : le niveau ne change pas.",
            difficulty: 2,
            tags: ["archimède"],
            formula: false
          },
          {
            id: "phys_fl_10",
            question: "Le théorème de Pascal stipule que dans un fluide incompressible au repos, toute variation de pression en un point est :",
            options: ["A) Atténuée avec la distance", "B) Transmise intégralement à tous les points du fluide", "C) Nulle", "D) Doublée au fond", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "C'est le principe de la presse hydraulique : \\(\\Delta P\\) est transmis intégralement partout.",
            difficulty: 1,
            tags: ["pascal"],
            formula: false
          },
          {
            id: "phys_fl_11",
            question: "Dans un écoulement incompressible, la conservation de la masse se traduit localement par :",
            options: ["A) \\(\\text{div}\\,\\vec{v} = 0\\)", "B) \\(\\overrightarrow{\\text{rot}}\\,\\vec{v} = \\vec{0}\\)", "C) \\(\\vec{v} = \\vec{0}\\)", "D) \\(\\text{grad}\\,P = \\vec{0}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "L'équation de continuité \\(\\frac{\\partial \\rho}{\\partial t} + \\text{div}(\\rho\\vec{v}) = 0\\) donne, pour \\(\\rho = \\text{cste}\\), \\(\\text{div}\\,\\vec{v} = 0\\).",
            difficulty: 2,
            tags: ["continuité"],
            formula: true
          },
          {
            id: "phys_fl_12",
            question: "Un fluide parfait est un fluide dont on néglige :",
            options: ["A) La masse volumique", "B) La viscosité (et la conductivité thermique)", "C) La pression", "D) Le poids", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Un fluide parfait est non visqueux (pas de forces de frottement interne) et non conducteur thermique.",
            difficulty: 1,
            tags: ["fluide parfait"],
            formula: false
          },
          {
            id: "phys_fl_13",
            question: "Un écoulement est dit stationnaire (ou permanent) si :",
            options: ["A) La vitesse des particules est nulle", "B) Les grandeurs eulériennes (\\(\\vec{v}, P, \\rho\\)) ne dépendent pas du temps", "C) La trajectoire est rectiligne", "D) La pression est uniforme", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Un écoulement est stationnaire lorsque \\(\\frac{\\partial \\vec{v}}{\\partial t} = \\vec{0}\\) et \\(\\frac{\\partial P}{\\partial t} = 0\\) en tout point fixe.",
            difficulty: 1,
            tags: ["stationnaire"],
            formula: false
          },
          {
            id: "phys_fl_14",
            question: "Dans l'approximation du baromètre à mercure (\\(\\rho_{\\text{Hg}} \\approx 13600\\,\\text{kg/m}^3\\)), la hauteur de mercure correspondant à \\(1\\,\\text{atm} \\approx 1.013\\times 10^5\\,\\text{Pa}\\) est d'environ :",
            options: ["A) \\(10\\,\\text{m}\\)", "B) \\(76\\,\\text{cm}\\)", "C) \\(76\\,\\text{mm}\\)", "D) \\(1\\,\\text{m}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(h = \\frac{1.013\\times 10^5}{13600 \\times 9.81} \\approx 0.76\\,\\text{m} = 76\\,\\text{cm}\\).",
            difficulty: 1,
            tags: ["baromètre"],
            formula: true
          },
          {
            id: "phys_fl_15",
            question: "Le nombre de Reynolds \\(Re = \\frac{\\rho v L}{\\eta}\\) permet de caractériser :",
            options: ["A) Le régime d'écoulement (laminaire vs turbulent)", "B) La compressibilité", "C) La température du fluide", "D) La poussée d'Archimède", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Le nombre de Reynolds est le rapport des effets convectifs (inertie) aux effets diffusifs (viscosité). Faible \\(Re\\) : laminaire ; grand \\(Re\\) : turbulent.",
            difficulty: 1,
            tags: ["reynolds"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 10. QUANTITÉ DE MOUVEMENT ET SYSTÈMES DE POINTS
      // =====================================================
      {
        id: "quantite_mouvement",
        name: "Quantité de mouvement et systèmes",
        icon: "💥",
        theory: `<h3>1. Objectifs du chapitre</h3>
<p>Savoir étudier un système de plusieurs points matériels : centre d'inertie, théorème de la résultante cinétique, chocs élastiques/inélastiques et systèmes à masse variable.</p>
<h3>2. Centre d'inertie et quantité de mouvement</h3>
<div class="formula-box">
  • <strong>Centre de masse \\(G\\) :</strong> \\(M\\overrightarrow{OG} = \\sum_i m_i \\overrightarrow{OM_i}\\) (avec \\(M = \\sum_i m_i\\))<br>
  • <strong>Quantité de mouvement totale :</strong> \\(\\vec{P} = \\sum_i m_i \\vec{v}_i = M\\vec{v}_G\\)<br>
  • <strong>Théorème de la résultante cinétique (TRC) :</strong> \\(\\frac{d\\vec{P}}{dt} = \\sum \\vec{F}_{\\text{ext}}\\)
</div>
<p>Les forces intérieures s'annulent deux à deux (3ème loi de Newton) et n'interviennent pas dans \\(\\frac{d\\vec{P}}{dt}\\). Si le système est isolé (\\(\\sum \\vec{F}_{\\text{ext}} = \\vec{0}\\)), alors \\(\\vec{P} = \\overrightarrow{\\text{cste}}\\).</p>
<h3>3. Chocs et systèmes à masse variable</h3>
<ul>
  <li><strong>Choc élastique :</strong> Conservation de \\(\\vec{P}\\) ET de \\(E_c\\).</li>
  <li><strong>Choc mou (totalement inélastique) :</strong> Les deux corps restent collés ; \\(\\vec{P}\\) est conservée, mais \\(E_c\\) diminue (dissipée en chaleur/déformation).</li>
  <li><strong>Fusée (équation de Tsiolkovski) :</strong> \\(m\\frac{dv}{dt} = -u\\frac{dm}{dt} + F_{\\text{ext}}\\), où \\(u\\) est la vitesse d'éjection des gaz par rapport à la fusée.</li>
</ul>
<p><strong>Piège classique :</strong> Ne jamais écrire \\(F_{\\text{ext}} = \\frac{d(mv)}{dt} = m\\dot{v} + \\dot{m}v\\) directement pour une fusée : le système ouvert perd de la masse ! Il faut appliquer le TRC à un <em>système fermé</em> entre \\(t\\) et \\(t+dt\\) (fusée + gaz éjectés).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Comment définir la quantité de mouvement ?", back: "Pour un point matériel, p=mv ; pour un système, elle est la somme des quantités de mouvement des constituants." },
          { id: "card_2", front: "Que dit le théorème de la quantité de mouvement ?", back: "La dérivée de la quantité de mouvement totale est égale à la résultante des forces extérieures." }
        ],
        questions: [
          {
            id: "phys_qm_1",
            question: "Un système isolé de deux particules de masses \\(m_1\\) et \\(m_2\\) subit un choc. Quelle grandeur est TOUJOURS conservée ?",
            options: ["A) L'énergie cinétique totale", "B) La quantité de mouvement totale \\(\\vec{P}\\)", "C) La vitesse de chaque particule", "D) L'énergie mécanique de \\(m_1\\) seule", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le système étant isolé (\\(\\sum \\vec{F}_{\\text{ext}} = \\vec{0}\\)), le TRC assure la conservation de \\(\\vec{P}\\) que le choc soit élastique ou inélastique.",
            difficulty: 1,
            tags: ["conservation", "chocs"],
            formula: true
          },
          {
            id: "phys_qm_2",
            question: "Une bille de masse \\(m\\) lancée à vitesse \\(v_0\\) percute de front une bille identique (masse \\(m\\)) immobile lors d'un choc élastique. Après le choc, leurs vitesses sont :",
            options: ["A) \\(v_1 = 0\\) et \\(v_2 = v_0\\)", "B) \\(v_1 = v_2 = v_0/2\\)", "C) \\(v_1 = -v_0\\) et \\(v_2 = 0\\)", "D) \\(v_1 = v_0/2\\) et \\(v_2 = v_0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Pour deux masses égales en choc frontal élastique, il y a échange complet des vitesses : la première s'arrête et la seconde repart à \\(v_0\\).",
            difficulty: 1,
            tags: ["choc élastique"],
            formula: true
          },
          {
            id: "phys_qm_3",
            question: "Une masse \\(m\\) à la vitesse \\(v_0\\) entre en collision molle (reste collée) avec une masse \\(m\\) immobile. Quelle fraction de l'énergie cinétique initiale est perdue ?",
            options: ["A) \\(0\\%\\)", "B) \\(25\\%\\)", "C) \\(50\\%\\)", "D) \\(75\\%\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Conservation de \\(P\\) : \\(mv_0 = (2m)v' \\implies v' = v_0/2\\). \\(E_{c,i} = \\frac{1}{2}mv_0^2\\) et \\(E_{c,f} = \\frac{1}{2}(2m)(v_0/2)^2 = \\frac{1}{4}mv_0^2 = \\frac{1}{2}E_{c,i}\\). La moitié (50%) est dissipée.",
            difficulty: 2,
            tags: ["choc mou"],
            formula: true
          },
          {
            id: "phys_qm_4",
            question: "Un canon de masse \\(M = 1000\\,\\text{kg}\\) initialement immobile tire horizontalement un obus de masse \\(m = 10\\,\\text{kg}\\) à \\(v = 500\\,\\text{m/s}\\). Quelle est la vitesse de recul \\(V\\) du canon ?",
            options: ["A) \\(5\\,\\text{m/s}\\)", "B) \\(0.5\\,\\text{m/s}\\)", "C) \\(50\\,\\text{m/s}\\)", "D) \\(10\\,\\text{m/s}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Quantité de mouvement initiale nulle : \\(MV = mv \\implies V = \\frac{10 \\times 500}{1000} = 5\\,\\text{m/s}\\).",
            difficulty: 1,
            tags: ["recul"],
            formula: true
          },
          {
            id: "phys_qm_5",
            question: "Dans le théorème de König pour l'énergie cinétique, \\(E_c\\) d'un système dans \\(\\mathcal{R}\\) vaut :",
            options: ["A) \\(\\frac{1}{2}Mv_G^2 + E_c^*\\)", "B) \\(\\frac{1}{2}Mv_G^2\\)", "C) \\(E_c^*\\)", "D) \\(\\frac{1}{2}Mv_G^2 - E_c^*\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(E_c = \\frac{1}{2}Mv_G^2 + E_c^*\\), somme de l'énergie cinétique du centre de masse affecté de la masse totale et de l'énergie cinétique barycentrique.",
            difficulty: 2,
            tags: ["könig"],
            formula: true
          },
          {
            id: "phys_qm_6",
            question: "Dans le référentiel barycentrique \\(\\mathcal{R}^*\\), la quantité de mouvement totale \\(\\vec{P}^*\\) d'un système vaut :",
            options: ["A) \\(M\\vec{v}_G\\)", "B) \\(\\vec{0}\\)", "C) \\(\\vec{P}/2\\)", "D) Dépend des forces", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par définition du référentiel barycentrique, \\(\\vec{v}_G^* = \\vec{0}\\), donc \\(\\vec{P}^* = M\\vec{v}_G^* = \\vec{0}\\).",
            difficulty: 1,
            tags: ["barycentrique"],
            formula: true
          },
          {
            id: "phys_qm_7",
            question: "La poussée d'un moteur-fusée éjectant un débit massique \\(D_m = -\\dot{m} > 0\\) à la vitesse relative \\(u\\) vaut :",
            options: ["A) \\(D_m u\\)", "B) \\(\\frac{1}{2}D_m u^2\\)", "C) \\(D_m / u\\)", "D) \\(m u\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "La force de poussée vaut \\(F_{\\text{poussée}} = D_m u = -u\\frac{dm}{dt}\\).",
            difficulty: 1,
            tags: ["fusée"],
            formula: true
          },
          {
            id: "phys_qm_8",
            question: "Un projectile explose en plein vol sous l'effet de forces purement intérieures. Juste après l'explosion, le centre de masse \\(G\\) :",
            options: ["A) S'arrête net", "B) Poursuit exactement la même trajectoire parabolique", "C) Tombe à la verticale", "D) Accélère vers le haut", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Les forces d'explosion sont intérieures : elles ne modifient pas le mouvement de \\(G\\) qui reste régi uniquement par le poids extérieur.",
            difficulty: 1,
            tags: ["centre de masse"],
            formula: false
          },
          {
            id: "phys_qm_9",
            question: "L'impulsion \\(\\vec{I} = \\int_{t_1}^{t_2} \\vec{F}\\,dt\\) reçue par un point matériel est égale à :",
            options: ["A) \\(\\Delta E_c\\)", "B) \\(\\Delta \\vec{p}\\)", "C) \\(\\Delta \\vec{L}_O\\)", "D) \\(W(\\vec{F})\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "En intégrant le PFD \\(\\frac{d\\vec{p}}{dt} = \\vec{F}\\), on obtient \\(\\vec{p}(t_2) - \\vec{p}(t_1) = \\int_{t_1}^{t_2} \\vec{F}\\,dt\\).",
            difficulty: 1,
            tags: ["impulsion"],
            formula: true
          },
          {
            id: "phys_qm_10",
            question: "Une balle de masse \\(m\\) rebondit élastiquement et perpendiculairement sur un mur immobile avec la vitesse \\(v\\). La variation de quantité de mouvement de la balle en norme vaut :",
            options: ["A) \\(0\\)", "B) \\(mv\\)", "C) \\(2mv\\)", "D) \\(\\frac{1}{2}mv^2\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "\\(\\vec{p}_i = mv\\vec{u}_x\\) et \\(\\vec{p}_f = -mv\\vec{u}_x\\), donc \\(|\\Delta \\vec{p}| = |-2mv\\vec{u}_x| = 2mv\\).",
            difficulty: 1,
            tags: ["rebond"],
            formula: true
          },
          {
            id: "phys_qm_11",
            question: "D'après l'équation de Tsiolkovski dans le vide sans pesanteur, l'accroissement de vitesse d'une fusée passant de la masse \\(m_0\\) à \\(m_f\\) vaut :",
            options: ["A) \\(u \\ln(m_0 / m_f)\\)", "B) \\(u (m_0 / m_f)\\)", "C) \\(u (1 - m_f / m_0)\\)", "D) \\(u \\ln(m_f / m_0)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(dv = -u\\frac{dm}{m} \\implies \\Delta v = u\\ln\\left(\\frac{m_0}{m_f}\\right)\\).",
            difficulty: 2,
            tags: ["tsiolkovski"],
            formula: true
          },
          {
            id: "phys_qm_12",
            question: "Le moment cinétique d'un système par rapport à un point fixe \\(O\\) vérifie le théorème de König :",
            options: ["A) \\(\\vec{L}_O = \\overrightarrow{OG} \\wedge M\\vec{v}_G + \\vec{L}^*\\)", "B) \\(\\vec{L}_O = \\vec{L}^*\\)", "C) \\(\\vec{L}_O = \\overrightarrow{OG} \\wedge M\\vec{v}_G\\)", "D) \\(\\vec{L}_O = M v_G^2\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Le moment cinétique en \\(O\\) est la somme du moment cinétique du centre de masse affecté de la masse totale et du moment cinétique propre \\(\\vec{L}^*\\).",
            difficulty: 2,
            tags: ["könig"],
            formula: true
          },
          {
            id: "phys_qm_13",
            question: "Si deux masses \\(m_1 = 2\\,\\text{kg}\\) et \\(m_2 = 4\\,\\text{kg}\\) sont situées respectivement en \\(x_1 = 0\\) et \\(x_2 = 6\\,\\text{m}\\), quelle est l'abscisse \\(x_G\\) de leur centre de masse ?",
            options: ["A) \\(3\\,\\text{m}\\)", "B) \\(4\\,\\text{m}\\)", "C) \\(2\\,\\text{m}\\)", "D) \\(5\\,\\text{m}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(x_G = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \\frac{2\\times 0 + 4\\times 6}{2 + 4} = \\frac{24}{6} = 4\\,\\text{m}\\).",
            difficulty: 1,
            tags: ["centre de masse"],
            formula: true
          },
          {
            id: "phys_qm_14",
            question: "Pour un système de deux points en interaction mutuelle, l'énergie cinétique barycentrique s'écrit en fonction de la masse réduite \\(\\mu\\) et de la vitesse relative \\(v_r\\) :",
            options: ["A) \\(\\frac{1}{2}\\mu v_r^2\\)", "B) \\(\\frac{1}{2}(m_1+m_2) v_r^2\\)", "C) \\(\\mu v_r^2\\)", "D) \\(\\frac{1}{2}\\frac{v_r^2}{\\mu}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(E_c^* = \\frac{1}{2}\\mu v_r^2\\) avec \\(\\mu = \\frac{m_1 m_2}{m_1 + m_2}\\).",
            difficulty: 2,
            tags: ["deux corps"],
            formula: true
          },
          {
            id: "phys_qm_15",
            question: "Quelle est la dimension d'une quantité de mouvement \\(p\\) ?",
            options: ["A) \\(\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}\\)", "B) \\(\\text{N}\\cdot\\text{s}\\)", "C) \\(\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}\\)", "D) \\(\\text{J}\\cdot\\text{s}\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\([p] = [m][v] = \\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}\\), ce qui équivaut aussi à \\([F][t] = \\text{N}\\cdot\\text{s}\\).",
            difficulty: 1,
            tags: ["unités"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 11. MÉCANIQUE DU SOLIDE ET MOMENT CINÉTIQUE
      // =====================================================
      {
        id: "solides",
        name: "Mécanique du solide",
        icon: "⚙️",
        theory: `<h3>1. Objectifs du chapitre</h3>
<p>Modéliser un solide en rotation autour d'un axe fixe : moment d'inertie, théorème du moment cinétique scalaire, énergie cinétique de rotation et condition de roulement sans glissement.</p>
<h3>2. Solide en rotation autour d'un axe fixe \\((\\Delta)\\)</h3>
<div class="formula-box">
  • <strong>Moment cinétique scalaire :</strong> \\(L_\\Delta = J_\\Delta \\dot{\\theta}\\)<br>
  • <strong>Théorème du moment cinétique (TMC) :</strong> \\(J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}})\\)<br>
  • <strong>Énergie cinétique de rotation :</strong> \\(E_c = \\frac{1}{2}J_\\Delta \\dot{\\theta}^2\\)
</div>
<h3>3. Moments d'inertie usuels (par rapport à l'axe de symétrie)</h3>
<ul>
  <li><strong>Cerceau / cylindre creux</strong> de rayon \\(R\\) : \\(J_\\Delta = mR^2\\).</li>
  <li><strong>Disque / cylindre plein</strong> de rayon \\(R\\) : \\(J_\\Delta = \\frac{1}{2}mR^2\\).</li>
  <li><strong>Boule pleine</strong> de rayon \\(R\\) : \\(J_\\Delta = \\frac{2}{5}mR^2\\).</li>
  <li><strong>Tige homogène</strong> de longueur \\(L\\) (axe perpendiculaire passant par le centre) : \\(J_\\Delta = \\frac{1}{12}mL^2\\).</li>
  <li><strong>Théorème d'Huygens (Steiner) :</strong> \\(J_\\Delta = J_{\\Delta_G} + m d^2\\) (où \\(d\\) est la distance entre l'axe \\(\\Delta\\) et l'axe parallèle passant par \\(G\\)).</li>
</ul>
<h3>4. Roulement sans glissement &amp; Piège classique</h3>
<p>Pour une roue de rayon \\(R\\) roulant sans glisser sur un sol fixe : \\(v_G = R\\dot{\\theta}\\) (en valeur absolue), la vitesse du point de contact \\(I\\) appartient au solide est nulle (\\(\\vec{v}(I \\in \\text{solide}) = \\vec{0}\\)) et la réaction tangentielle \\(T\\) ne travaille pas ! L'énergie cinétique totale vaut alors \\(E_c = \\frac{1}{2}mv_G^2 + \\frac{1}{2}J_G \\dot{\\theta}^2\\).</p>
<p><strong>Piège classique :</strong> Ne pas confondre le moment d'inertie d'un disque (\\(\\frac{1}{2}mR^2\\)) et d'une sphère pleine (\\(\\frac{2}{5}mR^2\\)), ni oublier le terme de translation \\(\\frac{1}{2}mv_G^2\\) pour un solide qui roule.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle relation lie les vitesses de deux points d’un solide ?", back: "v(B)=v(A)+Ω×AB." },
          { id: "card_2", front: "Quel est le moment cinétique autour d’un axe principal fixe ?", back: "L=IΩ sur cet axe." }
        ],
        questions: [
          {
            id: "phys_sol_1",
            question: "Quel est le moment d'inertie d'un disque homogène de masse \\(m\\) et de rayon \\(R\\) par rapport à son axe de révolution ?",
            options: ["A) \\(mR^2\\)", "B) \\(\\frac{1}{2}mR^2\\)", "C) \\(\\frac{2}{5}mR^2\\)", "D) \\(\\frac{1}{4}mR^2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Pour un disque ou cylindre plein homogène, \\(J_\\Delta = \\frac{1}{2}mR^2\\).",
            difficulty: 1,
            tags: ["moment d'inertie"],
            formula: true
          },
          {
            id: "phys_sol_2",
            question: "Un patineur en rotation sur lui-même sans frottement replie ses bras le long du corps. Son moment d'inertie \\(J\\) diminue, donc sa vitesse angulaire \\(\\omega\\) :",
            options: ["A) Diminue", "B) Reste constante", "C) Augmente", "D) S'annule", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Le moment des forces extérieures par rapport à l'axe vertical est nul, donc \\(L_\\Delta = J\\omega = \\text{cste}\\). Si \\(J\\) diminue, \\(\\omega\\) augmente.",
            difficulty: 1,
            tags: ["TMC", "patineur"],
            formula: true
          },
          {
            id: "phys_sol_3",
            question: "D'après le théorème d'Huygens, quel est le moment d'inertie d'une tige de masse \\(m\\) et longueur \\(L\\) par rapport à un axe perpendiculaire passant par une de ses EXTRÉMITÉS (sachant \\(J_G = \\frac{1}{12}mL^2\\)) ?",
            options: ["A) \\(\\frac{1}{3}mL^2\\)", "B) \\(\\frac{1}{6}mL^2\\)", "C) \\(\\frac{1}{12}mL^2\\)", "D) \\(mL^2\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "La distance entre le centre et l'extrémité est \\(d = L/2\\). Par Huygens : \\(J = \\frac{1}{12}mL^2 + m\\left(\\frac{L}{2}\\right)^2 = \\left(\\frac{1}{12}+\\frac{1}{4}\\right)mL^2 = \\frac{1}{3}mL^2\\).",
            difficulty: 2,
            tags: ["huygens"],
            formula: true
          },
          {
            id: "phys_sol_4",
            question: "Un cylindre plein de masse \\(m\\) et rayon \\(R\\) roule sans glisser sur un plan horizontal à la vitesse \\(v_G\\). Quelle est son énergie cinétique totale ?",
            options: ["A) \\(\\frac{1}{2}mv_G^2\\)", "B) \\(\\frac{3}{4}mv_G^2\\)", "C) \\(mv_G^2\\)", "D) \\(\\frac{1}{4}mv_G^2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(E_c = \\frac{1}{2}mv_G^2 + \\frac{1}{2}J_G\\dot{\\theta}^2 = \\frac{1}{2}mv_G^2 + \\frac{1}{2}(\\frac{1}{2}mR^2)(\\frac{v_G}{R})^2 = \\frac{1}{2}mv_G^2 + \\frac{1}{4}mv_G^2 = \\frac{3}{4}mv_G^2\\).",
            difficulty: 2,
            tags: ["roulement sans glissement"],
            formula: true
          },
          {
            id: "phys_sol_5",
            question: "Un cerceau, un disque plein et une boule pleine de même rayon \\(R\\) sont lâchés sans vitesse initiale en haut d'un même plan incliné et roulent sans glisser. Lequel arrive en bas en PREMIER ?",
            options: ["A) Le cerceau", "B) Le disque plein", "C) La boule pleine", "D) Ils arrivent tous en même temps", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Plus le rapport \\(J/(mR^2)\\) est petit, moins l'énergie est immobilisée en rotation et plus la translation est rapide : boule (\\(2/5 = 0.4\\)) < disque (\\(1/2 = 0.5\\)) < cerceau (\\(1\\)). La boule gagne !",
            difficulty: 2,
            tags: ["roulement", "énergie"],
            formula: false
          },
          {
            id: "phys_sol_6",
            question: "Lors d'un roulement sans glissement sur un support fixe, la puissance de l'action de contact (normale + tangentielle) du support sur le solide vaut :",
            options: ["A) \\(-f_s v_G\\)", "B) \\(0\\)", "C) \\(T v_G\\)", "D) \\(-T R \\dot{\\theta}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Au point de contact \\(I\\), la vitesse du point matériel appartenant au solide est nulle (\\(\\vec{v}(I \\in S) = \\vec{0}\\)), donc \\(\\mathcal{P} = \\vec{R} \\cdot \\vec{v}(I) = 0\\).",
            difficulty: 1,
            tags: ["roulement sans glissement", "puissance"],
            formula: true
          },
          {
            id: "phys_sol_7",
            question: "Un pendule pesant est constitué d'un solide de moment d'inertie \\(J_\\Delta\\) et de masse \\(m\\) dont le centre de masse \\(G\\) est à distance \\(a\\) de l'axe \\(\\Delta\\). Quelle est sa pulsation propre \\(\\omega_0\\) des petites oscillations ?",
            options: ["A) \\(\\sqrt{\\frac{mga}{J_\\Delta}}\\)", "B) \\(\\sqrt{\\frac{J_\\Delta}{mga}}\\)", "C) \\(\\sqrt{\\frac{g}{a}}\\)", "D) \\(\\frac{mga}{J_\\Delta}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "TMC : \\(J_\\Delta \\ddot{\\theta} = -mga\\sin\\theta \\approx -mga\\theta \\implies \\ddot{\\theta} + \\frac{mga}{J_\\Delta}\\theta = 0\\), d'où \\(\\omega_0 = \\sqrt{\\frac{mga}{J_\\Delta}}\\).",
            difficulty: 2,
            tags: ["pendule pesant"],
            formula: true
          },
          {
            id: "phys_sol_8",
            question: "Le moment d'une force \\(\\vec{F}\\) appliquée en \\(M\\) par rapport à un point \\(O\\) vaut :",
            options: ["A) \\(\\overrightarrow{OM} \\cdot \\vec{F}\\)", "B) \\(\\overrightarrow{OM} \\wedge \\vec{F}\\)", "C) \\(\\vec{F} \\wedge \\overrightarrow{OM}\\)", "D) \\(OM \\cdot F\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Par définition, \\(\\overrightarrow{\\mathcal{M}}_O(\\vec{F}) = \\overrightarrow{OM} \\wedge \\vec{F}\\).",
            difficulty: 1,
            tags: ["moment d'une force"],
            formula: true
          },
          {
            id: "phys_sol_9",
            question: "La puissance d'un couple de moment \\(\\Gamma\\) agissant sur un solide en rotation autour d'un axe fixe à la vitesse angulaire \\(\\omega\\) vaut :",
            options: ["A) \\(\\Gamma \\omega\\)", "B) \\(\\frac{1}{2}\\Gamma \\omega^2\\)", "C) \\(\\Gamma / \\omega\\)", "D) \\(J \\Gamma \\omega\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "En rotation autour d'un axe fixe, \\(\\mathcal{P} = \\Gamma \\omega\\) (analogue de \\(F \\cdot v\\) en translation).",
            difficulty: 1,
            tags: ["puissance", "couple"],
            formula: true
          },
          {
            id: "phys_sol_10",
            question: "Si \\(\\Gamma\\) est constant et freine un volant d'inertie \\(J\\) de \\(\\omega_0\\) à \\(0\\), quel angle \\(\\Delta\\theta\\) parcourt-il avant l'arrêt ?",
            options: ["A) \\(\\frac{J\\omega_0^2}{2\\Gamma}\\)", "B) \\(\\frac{J\\omega_0}{\\Gamma}\\)", "C) \\(\\frac{\\Gamma}{J\\omega_0^2}\\)", "D) \\(\\frac{J\\omega_0^2}{\\Gamma}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Par le TEC : \\(-\\Gamma \\Delta\\theta = 0 - \\frac{1}{2}J\\omega_0^2 \\implies \\Delta\\theta = \\frac{J\\omega_0^2}{2\\Gamma}\\).",
            difficulty: 2,
            tags: ["TEC", "rotation"],
            formula: true
          },
          {
            id: "phys_sol_11",
            question: "Un solide est en équilibre mécanique si et seulement si :",
            options: ["A) La somme des forces extérieures est nulle", "B) La somme des moments des forces extérieures en un point est nulle", "C) L'énergie cinétique est constante et non nulle", "D) La résultante des forces est égale au poids", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "Les deux conditions nécessaires et suffisantes d'équilibre d'un solide indéformable sont la nullité de la résultante des forces extérieures ET la nullité du moment résultant.",
            difficulty: 1,
            tags: ["équilibre"],
            formula: false
          },
          {
            id: "phys_sol_12",
            question: "Quelle est l'unité SI d'un moment d'inertie \\(J\\) ?",
            options: ["A) \\(\\text{kg}\\cdot\\text{m}\\)", "B) \\(\\text{kg}\\cdot\\text{m}^2\\)", "C) \\(\\text{N}\\cdot\\text{m}\\)", "D) \\(\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(J = \\sum m_i r_i^2\\) s'exprime en \\(\\text{kg}\\cdot\\text{m}^2\\).",
            difficulty: 1,
            tags: ["unités"],
            formula: true
          },
          {
            id: "phys_sol_13",
            question: "Pour deux forces parallèles de même intensité \\(F\\), de sens contraires, distantes de \\(d\\) (un couple), la norme du moment résultant vaut :",
            options: ["A) \\(0\\)", "B) \\(F d\\)", "C) \\(2 F d\\)", "D) \\(F d / 2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le moment d'un couple est indépendant du point de calcul et vaut \\(F \\cdot d\\) (où \\(d\\) est le bras de levier).",
            difficulty: 1,
            tags: ["couple"],
            formula: true
          },
          {
            id: "phys_sol_14",
            question: "Dans le mouvement d'un gyroscope soumis à son poids (précession), l'axe de rotation propre :",
            options: ["A) Tombe immédiatement à la verticale", "B) Décrit un cône autour de la verticale (précession)", "C) Reste immobile", "D) Accélère exponentiellement", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le moment du poids étant orthogonal à \\(\\vec{L}_O\\), il fait tourner la direction de \\(\\vec{L}_O\\) horizontalement : c'est le phénomène de précession.",
            difficulty: 2,
            tags: ["gyroscope"],
            formula: false
          },
          {
            id: "phys_sol_15",
            question: "Un cylindre plein de rayon \\(R = 0.2\\,\\text{m}\\) tourne à \\(\\omega = 10\\,\\text{rad/s}\\) sans glisser. Quelle est la vitesse de son centre \\(G\\) ?",
            options: ["A) \\(2\\,\\text{m/s}\\)", "B) \\(50\\,\\text{m/s}\\)", "C) \\(0.2\\,\\text{m/s}\\)", "D) \\(20\\,\\text{m/s}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(v_G = R\\omega = 0.2 \\times 10 = 2\\,\\text{m/s}\\).",
            difficulty: 1,
            tags: ["roulement"],
            formula: true
          }
        ]
      },
      // =====================================================
      // 12. INDUCTION ÉLECTROMAGNÉTIQUE
      // =====================================================
      {
        id: "induction",
        name: "Induction électromagnétique",
        icon: "🔌",
        theory: `<h3>1. Objectifs du chapitre</h3>
<p>Comprendre l'apparition d'une force électromotrice (f.é.m.) induite (loi de Faraday), déterminer le sens du courant induit (loi de Lenz), et réaliser un bilan électromécanique (rails de Laplace, freinage par courants de Foucault).</p>
<h3>2. Flux magnétique et lois de Faraday-Lenz</h3>
<div class="formula-box">
  • <strong>Flux magnétique :</strong> \\(\\Phi = \\iint_S \\vec{B} \\cdot d\\vec{S}\\) (en Weber, Wb)<br>
  • <strong>Loi de Faraday :</strong> \\(e = -\\frac{d\\Phi}{dt}\\) (convention récepteur/générateur orientée par la règle du tire-bouchon)<br>
  • <strong>Loi de Lenz :</strong> Par ses effets, le phénomène d'induction s'oppose aux causes qui lui donnent naissance.
</div>
<h3>3. Auto-induction et induction mutuelle</h3>
<ul>
  <li><strong>Auto-induction :</strong> \\(\\Phi_{\\text{propre}} = L i\\), d'où \\(e = -L\\frac{di}{dt}\\) (et tension en convention récepteur \\(u_L = L\\frac{di}{dt}\\)).</li>
  <li><strong>Induction mutuelle :</strong> \\(\\Phi_{1\\to 2} = M i_1\\) et \\(\\Phi_{2\\to 1} = M i_2\\) avec \\(|M| \\le \\sqrt{L_1 L_2}\\).</li>
  <li><strong>Énergie magnétique de deux bobines couplées :</strong> \\(E_m = \\frac{1}{2}L_1 i_1^2 + \\frac{1}{2}L_2 i_2^2 + M i_1 i_2\\).</li>
</ul>
<h3>4. Rails de Laplace &amp; Piège classique</h3>
<p>Pour une barre de longueur \\(a\\) glissant à vitesse \\(v\\) sur deux rails dans un champ \\(B\\) orthogonal : \\(|e| = B a v\\). Si le circuit a une résistance \\(R\\), le courant induit crée une force de Laplace freinante \\(F_L = \\frac{B^2 a^2}{R} v\\) (freinage électromagnétique). L'énergie mécanique perdue est intégralement dissipée par effet Joule dans \\(R\\).</p>
<p><strong>Piège classique :</strong> Oublier que le flux peut varier soit parce que \\(\\vec{B}(t)\\) varie dans le temps (induction de Neumann), soit parce que le circuit se déplace/déforme dans un champ permanent (induction de Lorentz), soit les deux.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Que dit la loi de Faraday ?", back: "La f.é.m. induite vaut e=−dΦ/dt." },
          { id: "card_2", front: "Que traduit la loi de Lenz ?", back: "Le courant induit s’oppose, par ses effets, à la variation du flux qui lui donne naissance." }
        ],
        questions: [
          {
            id: "phys_ind_1",
            question: "Une spire plane de surface \\(S = 0.1\\,\\text{m}^2\\) est placée perpendiculairement à un champ \\(B(t) = 2t\\) (en T). Quelle est la valeur absolue de la f.é.m. induite ?",
            options: ["A) \\(0.1\\,\\text{V}\\)", "B) \\(0.2\\,\\text{V}\\)", "C) \\(2\\,\\text{V}\\)", "D) \\(20\\,\\text{V}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\Phi(t) = B(t) S = 0.2 t\\,\\text{Wb}\\). Par la loi de Faraday, \\(|e| = \\left|\\frac{d\\Phi}{dt}\\right| = 0.2\\,\\text{V}\\).",
            difficulty: 1,
            tags: ["faraday"],
            formula: true
          },
          {
            id: "phys_ind_2",
            question: "La loi de Lenz stipule que le sens du courant induit est tel qu'il :",
            options: ["A) Amplifie la variation de flux", "B) S'oppose à la cause qui lui donne naissance", "C) Est toujours dans le sens trigonométrique", "D) Annule immédiatement la résistance du circuit", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "La loi de Lenz traduit la modération : les effets du courant induit (champ propre ou force de Laplace) s'opposent à la variation de flux ou au mouvement qui l'a créé.",
            difficulty: 1,
            tags: ["lenz"],
            formula: false
          },
          {
            id: "phys_ind_3",
            question: "Une barre conductrice de longueur \\(a = 0.5\\,\\text{m}\\) glisse à \\(v = 4\\,\\text{m/s}\\) sur des rails parallèles dans un champ orthogonal \\(B = 0.5\\,\\text{T}\\). Que vaut la f.é.m. induite \\(|e|\\) ?",
            options: ["A) \\(1\\,\\text{V}\\)", "B) \\(2\\,\\text{V}\\)", "C) \\(0.5\\,\\text{V}\\)", "D) \\(4\\,\\text{V}\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(|e| = B a v = 0.5 \\times 0.5 \\times 4 = 1\\,\\text{V}\\).",
            difficulty: 1,
            tags: ["rails de laplace"],
            formula: true
          },
          {
            id: "phys_ind_4",
            question: "Deux bobines d'inductances propres \\(L_1 = 4\\,\\text{mH}\\) et \\(L_2 = 9\\,\\text{mH}\\) ont une inductance mutuelle \\(M\\). Quelle est la valeur maximale théorique de \\(|M|\\) ?",
            options: ["A) \\(13\\,\\text{mH}\\)", "B) \\(6\\,\\text{mH}\\)", "C) \\(6.5\\,\\text{mH}\\)", "D) \\(36\\,\\text{mH}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(|M| \\le \\sqrt{L_1 L_2} = \\sqrt{4 \\times 9} = \\sqrt{36} = 6\\,\\text{mH}\\).",
            difficulty: 1,
            tags: ["induction mutuelle"],
            formula: true
          },
          {
            id: "phys_ind_5",
            question: "Dans l'expérience des rails de Laplace en circuit fermé (résistance \\(R\\)) sans générateur, la barre lancée à \\(v_0\\) finit par s'arrêter. L'énergie cinétique initiale est entièrement convertie en :",
            options: ["A) Énergie potentielle de pesanteur", "B) Énergie thermique par effet Joule dans \\(R\\)", "C) Énergie nucléaire", "D) Énergie chimique", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le bilan d'énergie montre que la puissance de la force de Laplace freinante est exactement opposée à la puissance Joule \\(R i^2\\) dissipée dans le circuit.",
            difficulty: 1,
            tags: ["bilan énergétique"],
            formula: false
          },
          {
            id: "phys_ind_6",
            question: "Un disque métallique tourne entre les pôles d'un aimant. Il est rapidement freiné par :",
            options: ["A) Les forces de viscosité de l'air uniquement", "B) Les courants de Foucault", "C) La force centrifuge", "D) L'effet photoélectrique", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Les variations locales de flux dans le conducteur massif engendrent des courants induits (courants de Foucault) qui, par Lenz, freinent le disque.",
            difficulty: 1,
            tags: ["courants de foucault"],
            formula: false
          },
          {
            id: "phys_ind_7",
            question: "Un cadre rectangulaire fermé se déplace à vitesse constante dans un champ magnétique UNIFORME et STATIONNAIRE (en restant entièrement dedans, sans tourner). Le courant induit vaut :",
            options: ["A) \\(B a v / R\\)", "B) \\(0\\)", "C) \\(2 B a v / R\\)", "D) Infini", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le flux \\(\\Phi = \\vec{B}\\cdot\\vec{S}\\) reste constant au cours du temps, donc \\(e = -\\frac{d\\Phi}{dt} = 0\\) et aucun courant n'est induit.",
            difficulty: 2,
            tags: ["flux magnétique"],
            formula: true
          },
          {
            id: "phys_ind_8",
            question: "Un alternateur fait tourner une spire d'aire \\(S\\) à la vitesse angulaire \\(\\omega\\) dans un champ uniforme \\(B\\). La f.é.m. induite a pour amplitude :",
            options: ["A) \\(B S \\omega\\)", "B) \\(B S / \\omega\\)", "C) \\(B S \\omega^2\\)", "D) \\(B S\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(\\Phi(t) = B S \\cos(\\omega t) \\implies e(t) = -\\frac{d\\Phi}{dt} = B S \\omega \\sin(\\omega t)\\), d'amplitude \\(B S \\omega\\).",
            difficulty: 1,
            tags: ["alternateur"],
            formula: true
          },
          {
            id: "phys_ind_9",
            question: "L'auto-inductance \\(L\\) d'un solénoïde long de longueur \\(\\ell\\), section \\(S\\), comportant \\(N\\) spires (dans le vide) vaut :",
            options: ["A) \\(\\mu_0 \\frac{N^2 S}{\\ell}\\)", "B) \\(\\mu_0 \\frac{N S}{\\ell}\\)", "C) \\(\\mu_0 \\frac{N^2 \\ell}{S}\\)", "D) \\(\\mu_0 N S \\ell\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "\\(B = \\mu_0 \\frac{N}{\\ell}i\\), donc \\(\\Phi_{\\text{total}} = N B S = \\mu_0 \\frac{N^2 S}{\\ell} i \\implies L = \\mu_0 \\frac{N^2 S}{\\ell}\\).",
            difficulty: 2,
            tags: ["inductance"],
            formula: true
          },
          {
            id: "phys_ind_10",
            question: "Dans un transformateur idéal comportant \\(N_1\\) spires au primaire et \\(N_2\\) au secondaire, le rapport des tensions efficaces \\(U_2 / U_1\\) vaut :",
            options: ["A) \\(N_1 / N_2\\)", "B) \\(N_2 / N_1\\)", "C) \\((N_2 / N_1)^2\\)", "D) \\(1\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Les deux enroulements partagent le même flux \\(\\varphi(t)\\) par spire : \\(u_1 = N_1 \\dot{\\varphi}\\) et \\(u_2 = N_2 \\dot{\\varphi}\\), donc \\(U_2/U_1 = N_2/N_1\\).",
            difficulty: 1,
            tags: ["transformateur"],
            formula: true
          },
          {
            id: "phys_ind_11",
            question: "Quelle est l'unité SI du flux magnétique \\(\\Phi\\) ?",
            options: ["A) Le Tesla (T)", "B) Le Weber (Wb)", "C) Le Henry (H)", "D) Le Volt (V)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le flux magnétique s'exprime en Weber (\\(1\\,\\text{Wb} = 1\\,\\text{T}\\cdot\\text{m}^2 = 1\\,\\text{V}\\cdot\\text{s}\\)).",
            difficulty: 1,
            tags: ["unités"],
            formula: false
          },
          {
            id: "phys_ind_12",
            question: "Une bobine d'inductance \\(L = 0.5\\,\\text{H}\\) est parcourue par un courant \\(i = 4\\,\\text{A}\\). Quelle énergie magnétique stocke-t-elle ?",
            options: ["A) \\(2\\,\\text{J}\\)", "B) \\(4\\,\\text{J}\\)", "C) \\(8\\,\\text{J}\\)", "D) \\(1\\,\\text{J}\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(E_m = \\frac{1}{2}L i^2 = \\frac{1}{2} \\times 0.5 \\times 4^2 = 0.25 \\times 16 = 4\\,\\text{J}\\).",
            difficulty: 1,
            tags: ["énergie magnétique"],
            formula: true
          },
          {
            id: "phys_ind_13",
            question: "Lorsque l'on approche le pôle Nord d'un aimant d'une bobine fermée, la face de la bobine tournée vers l'aimant devient :",
            options: ["A) Un pôle Sud (attire l'aimant)", "B) Un pôle Nord (repousse l'aimant)", "C) Neutre magnétiquement", "D) Chargée électrostatiquement", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "D'après la loi de Lenz, la bobine s'oppose à l'approche de l'aimant en créant un pôle Nord en face du pôle Nord de l'aimant.",
            difficulty: 2,
            tags: ["lenz"],
            formula: false
          },
          {
            id: "phys_ind_14",
            question: "Pour limiter les pertes par courants de Foucault dans les noyaux de transformateurs, on utilise :",
            options: ["A) Un bloc massif de cuivre", "B) Des tôles d'acier feuilletées (isolées entre elles)", "C) Un aimant permanent", "D) Un condensateur en parallèle", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Le feuilletage augmente la résistance électrique offerte aux boucles de courant de Foucault et réduit fortement les pertes.",
            difficulty: 2,
            tags: ["courants de foucault"],
            formula: false
          },
          {
            id: "phys_ind_15",
            question: "Si \\(u_1(t) = U_1 \\cos(\\omega t)\\) alimente un transformateur idéal à vide, le courant secondaire \\(i_2\\) est nul et la puissance moyenne absorbée vaut :",
            options: ["A) \\(U_1 I_1\\)", "B) \\(0\\)", "C) \\(R I_1^2\\)", "D) \\(\\frac{1}{2}L_1 I_1^2\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Dans un transformateur idéal à vide, la puissance fournie au secondaire est nulle et il n'y a aucune perte, donc la puissance moyenne absorbée est nulle.",
            difficulty: 2,
            tags: ["transformateur"],
            formula: false
          }
        ]
      },
      // =====================================================
      // 13. THERMODYNAMIQUE : TRANSFORMATIONS ET BILANS
      // =====================================================
      {
        id: "thermo_bilans",
        name: "Bilans et transformations thermo",
        icon: "🌡️",
        theory: `<h3>1. Objectifs du chapitre</h3>
<p>Savoir choisir le bon système, distinguer les types de transformations (quasi-statique, réversible, monobare, monotherme, adiabatique) et dresser des bilans énergétiques et entropiques rigoureux, y compris en écoulement permanent.</p>
<h3>2. Vocabulaire des transformations</h3>
<ul>
  <li><strong>Monotherme / Monobare :</strong> Le milieu extérieur (thermostat / pressostat) impose \\(T_{\\text{ext}}\\) ou \\(P_{\\text{ext}}\\) constante. Ce n'est pas forcément isotherme ou isobare en cours de transformation !</li>
  <li><strong>Réversible :</strong> Quasi-statique (suite d'états d'équilibre) ET sans phénomène dissipatif (\\(S_{\\text{créée}} = 0\\)).</li>
</ul>
<h3>3. Bilans sur un système fermé vs ouvert (écoulement permanent)</h3>
<div class="formula-box">
  • <strong>Système fermé :</strong> \\(\\Delta U = W + Q\\), &nbsp; \\(\\Delta H = Q_P\\) (monobare avec équilibre initial/final à \\(P_{\\text{ext}}\\))<br>
  • <strong>1er principe industriel (écoulement stationnaire, 1 entrée / 1 sortie) :</strong><br>
  \\(\\Delta h + \\Delta e_c + \\Delta e_p = w_u + q\\) &nbsp;(où \\(h\\) est l'enthalpie massique et \\(w_u\\) le travail utile massique)
</div>
<h3>4. Identités thermodynamiques &amp; Piège classique</h3>
<p>\\(dU = T\\,dS - P\\,dV\\) et \\(dH = T\\,dS + V\\,dP\\) sont valables pour TOUTE transformation infinitésimale entre états d'équilibre (car \\(U, H, S\\) sont des fonctions d'état).</p>
<p><strong>Piège classique :</strong> Appliquer la loi de Laplace \\(PV^\\gamma = \\text{cste}\\) à une transformation adiabatique <em>irréversible</em> ! Laplace ne s'applique qu'aux gaz parfaits à \\(\\gamma\\) constant subissant une transformation adiabatique <strong>et réversible</strong> (isentropique).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quel est le premier principe pour un système fermé ?", back: "ΔU=W+Q, si W et Q sont les énergies reçues par le système." },
          { id: "card_2", front: "Quel est le travail reçu des forces de pression ?", back: "δW=−p_ext dV ; en évolution réversible, p_ext=p." }
        ],
        questions: [
          {
            id: "phys_tb_1",
            question: "Au-delà du modèle du gaz parfait, quelles conditions sont requises pour la loi de Laplace \\(PV^\\gamma = \\text{cste}\\) ?",
            options: ["A) Coefficient \\(\\gamma\\) constant", "B) Transformation adiabatique et réversible (isentropique)", "C) Transformation isotherme", "D) Volume constant", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "La loi de Laplace \\(PV^\\gamma=\\text{cste}\\) suppose un gaz parfait, un coefficient \\(\\gamma\\) constant et une transformation adiabatique réversible (isentropique). L'énoncé précise déjà le modèle du gaz parfait ; les conditions restantes sont A et B.",
            difficulty: 1,
            tags: ["laplace", "hypothèses"],
            formula: true
          },
          {
            id: "phys_tb_2",
            question: "Dans le premier principe industriel pour un compresseur adiabatique en régime permanent (variations d'énergie cinétique et potentielle négligeables), le travail utile massique \\(w_u\\) reçu par le fluide vaut :",
            options: ["A) \\(\\Delta u\\)", "B) \\(\\Delta h\\)", "C) \\(\\Delta s\\)", "D) \\(-P\\Delta v\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\Delta h + \\Delta e_c + \\Delta e_p = w_u + q\\). Avec \\(q = 0\\) et \\(\\Delta e_c \\approx \\Delta e_p \\approx 0\\), il vient \\(w_u = \\Delta h\\).",
            difficulty: 1,
            tags: ["premier principe industriel"],
            formula: true
          },
          {
            id: "phys_tb_3",
            question: "Une masse \\(m\\) d'eau liquide de capacité thermique massique \\(c\\) passe de \\(T_1\\) à \\(T_2\\) à pression constante. Quelle est sa variation d'entropie \\(\\Delta S\\) ?",
            options: ["A) \\(mc(T_2 - T_1)\\)", "B) \\(mc\\ln(T_2 / T_1)\\)", "C) \\(\\frac{mc(T_2 - T_1)}{T_2}\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(dS = \\frac{dH}{T} = mc\\frac{dT}{T} \\implies \\Delta S = mc\\ln\\left(\\frac{T_2}{T_1}\\right)\\) (phase condensée incompressible).",
            difficulty: 1,
            tags: ["entropie", "phase condensée"],
            formula: true
          },
          {
            id: "phys_tb_4",
            question: "On met en contact deux corps de températures initiales \\(T_1 > T_2\\) dans une enceinte adiabatique rigide. À l'équilibre thermique à température \\(T_f\\), l'entropie créée vaut :",
            options: ["A) \\(0\\)", "B) \\(\\Delta S_1 + \\Delta S_2 > 0\\)", "C) \\(\\Delta S_1 + \\Delta S_2 < 0\\)", "D) \\(-(\\Delta S_1 + \\Delta S_2)\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "L'ensemble est isolé (\\(S_{\\text{éch}} = 0\\)) et le transfert thermique sous un écart fini de température est irréversible, donc \\(S_{\\text{créée}} = \\Delta S_{\\text{tot}} = \\Delta S_1 + \\Delta S_2 > 0\\).",
            difficulty: 1,
            tags: ["entropie créée"],
            formula: true
          },
          {
            id: "phys_tb_5",
            question: "Un gaz parfait subit une compression brutale (monobare sous \\(P_{\\text{ext}}\\)) et adiabatique de \\((P_1, V_1, T_1)\\) à \\((P_{\\text{ext}}, V_2, T_2)\\). Son travail reçu vaut :",
            options: ["A) \\(-P_{\\text{ext}}(V_2 - V_1)\\)", "B) \\(-nRT_1 \\ln(V_2/V_1)\\)", "C) \\(0\\)", "D) \\(\\Delta H\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Puisque \\(P_{\\text{ext}}\\) est constante, \\(W = -\\int P_{\\text{ext}}\\,dV = -P_{\\text{ext}}(V_2 - V_1)\\), même si la transformation est irréversible !",
            difficulty: 2,
            tags: ["travail", "monobare"],
            formula: true
          },
          {
            id: "phys_tb_6",
            question: "L'identité thermodynamique pour \\(H = U + PV\\) s'écrit :",
            options: ["A) \\(dH = T\\,dS - P\\,dV\\)", "B) \\(dH = T\\,dS + V\\,dP\\)", "C) \\(dH = S\\,dT + V\\,dP\\)", "D) \\(dH = -T\\,dS + V\\,dP\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(dH = dU + P\\,dV + V\\,dP = (T\\,dS - P\\,dV) + P\\,dV + V\\,dP = T\\,dS + V\\,dP\\).",
            difficulty: 1,
            tags: ["identités thermodynamiques"],
            formula: true
          },
          {
            id: "phys_tb_7",
            question: "Un gaz parfait subit une détente isochore (volume constant) de \\(P_1\\) à \\(P_2\\). Le travail reçu \\(W\\) vaut :",
            options: ["A) \\(0\\)", "B) \\(V(P_2 - P_1)\\)", "C) \\(nR(T_2 - T_1)\\)", "D) \\(-V(P_2 - P_1)\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "À volume constant, \\(dV = 0\\) donc \\(W = -\\int P_{\\text{ext}}\\,dV = 0\\).",
            difficulty: 1,
            tags: ["isochore"],
            formula: true
          },
          {
            id: "phys_tb_8",
            question: "Dans une tuyère adiabatique horizontale en régime permanent, l'air s'accélère (\\(v_2 > v_1\\)) sans pièce mobile (\\(w_u = 0\\)). La température de l'air :",
            options: ["A) Augmente", "B) Diminue", "C) Reste constante", "D) Double", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(\\Delta h + \\frac{1}{2}(v_2^2 - v_1^2) = 0\\). Comme \\(v_2 > v_1\\), \\(\\Delta h = c_p(T_2 - T_1) < 0\\), donc la température diminue.",
            difficulty: 2,
            tags: ["tuyère", "écoulement"],
            formula: true
          },
          {
            id: "phys_tb_9",
            question: "L'enthalpie massique de fusion de la glace est \\(\\ell_f = 334\\,\\text{kJ/kg}\\) à \\(T_f = 273\\,\\text{K}\\). La variation d'entropie massique lors de la fusion réversible à \\(273\\,\\text{K}\\) vaut :",
            options: ["A) \\(\\ell_f / T_f\\)", "B) \\(-\\ell_f / T_f\\)", "C) \\(\\ell_f T_f\\)", "D) \\(0\\)", "E) Aucune de ces réponses"],
            correct: [0],
            explanation: "Fusion isotherme à \\(T_f\\) et pression constante : \\(\\Delta s = \\frac{\\Delta h}{T_f} = \\frac{\\ell_f}{T_f} > 0\\).",
            difficulty: 1,
            tags: ["changement d'état", "entropie"],
            formula: true
          },
          {
            id: "phys_tb_10",
            question: "Lors d'une transformation cyclique quelconque d'un système fermé, quelles grandeurs ont une variation globale nulle ?",
            options: ["A) \\(\\Delta U = 0\\)", "B) \\(\\Delta S = 0\\)", "C) \\(W = 0\\)", "D) \\(Q = 0\\)", "E) Aucune de ces réponses"],
            correct: [0, 1],
            explanation: "\\(U\\) et \\(S\\) sont des fonctions d'état, donc leur variation sur un cycle fermé est nulle. En revanche \\(W\\) et \\(Q\\) dépendent du chemin suivi (et \\(W + Q = 0\\)).",
            difficulty: 1,
            tags: ["fonctions d'état"],
            formula: true
          },
          {
            id: "phys_tb_11",
            question: "Un mélange liquide-vapeur d'eau à \\(100^\\circ\\text{C}\\) a un titre massique en vapeur \\(x_v = 0.4\\). Quelle est la fraction massique d'eau liquide ?",
            options: ["A) 0.4", "B) 0.6", "C) 0.5", "D) 1.4", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "\\(x_\\ell + x_v = 1 \\implies x_\\ell = 1 - 0.4 = 0.6\\).",
            difficulty: 1,
            tags: ["corps pur"],
            formula: true
          },
          {
            id: "phys_tb_12",
            question: "Dans un diagramme \\((T, S)\\), une transformation adiabatique réversible est représentée par un segment :",
            options: ["A) Horizontal", "B) Vertical", "C) Oblique de pente positive", "D) Circulaire", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "Adiabatique réversible \\(\\iff\\) isentropique (\\(S = \\text{cste}\\)), soit une droite verticale dans le diagramme entropique \\((T, S)\\).",
            difficulty: 1,
            tags: ["diagramme TS"],
            formula: false
          },
          {
            id: "phys_tb_13",
            question: "Pour un gaz parfait, la variation d'énergie interne entre deux états \\((T_1, V_1)\\) et \\((T_2, V_2)\\) dépend :",
            options: ["A) Du chemin suivi", "B) Uniquement de \\(T_1\\) et \\(T_2\\)", "C) De \\(V_1\\) et \\(V_2\\) uniquement", "D) De la réversibilité de la transformation", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "D'après la 1ère loi de Joule, pour un gaz parfait, \\(U\\) ne dépend que de \\(T\\) (\\(\\Delta U = nC_{V,m}(T_2 - T_1)\\)).",
            difficulty: 1,
            tags: ["loi de joule"],
            formula: true
          },
          {
            id: "phys_tb_14",
            question: "Une résistance électrique \\(R\\) parcourue par un courant \\(I\\) constant est maintenue à température constante \\(T_0\\) dans une pièce à \\(T_0\\). Pendant une durée \\(\\Delta t\\), l'entropie créée dans la résistance vaut :",
            options: ["A) \\(0\\)", "B) \\(\\frac{R I^2 \\Delta t}{T_0}\\)", "C) \\(-\\frac{R I^2 \\Delta t}{T_0}\\)", "D) \\(R I^2 \\Delta t\\)", "E) Aucune de ces réponses"],
            correct: [1],
            explanation: "En régime stationnaire, \\(\\Delta S = 0 = S_{\\text{éch}} + S_{\\text{créée}}\\) avec \\(S_{\\text{éch}} = \\frac{Q}{T_0} = -\\frac{RI^2\\Delta t}{T_0}\\), donc \\(S_{\\text{créée}} = \\frac{RI^2\\Delta t}{T_0} > 0\\).",
            difficulty: 3,
            tags: ["entropie créée", "effet joule"],
            formula: true
          },
          {
            id: "phys_tb_15",
            question: "Un réfrigérateur prélève \\(Q_F = 300\\,\\text{J}\\) à la source froide en recevant un travail \\(W = 100\\,\\text{J}\\). Quelle chaleur \\(|Q_C|\\) rejette-t-il à la source chaude ?",
            options: ["A) \\(200\\,\\text{J}\\)", "B) \\(300\\,\\text{J}\\)", "C) \\(400\\,\\text{J}\\)", "D) \\(100\\,\\text{J}\\)", "E) Aucune de ces réponses"],
            correct: [2],
            explanation: "Sur un cycle, \\(\\Delta U = 0 = W + Q_F + Q_C \\implies Q_C = -(W + Q_F) = -(100 + 300) = -400\\,\\text{J}\\), soit \\(400\\,\\text{J}\\) rejetés.",
            difficulty: 1,
            tags: ["machines thermiques"],
            formula: true
          }
        ]
      }
    ]
  }
};
