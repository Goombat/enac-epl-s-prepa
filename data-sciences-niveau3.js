// ============================================================
//  ENAC EPL/S – Extension « niveau 3 » (56 QCM)
//  À charger APRÈS data-sciences.js :
//    <script src="data-sciences.js"></script>
//    <script src="data-sciences-niveau3.js"></script>
//  2 questions de difficulté 3 par chapitre (28 chapitres).
//  Deux questions ont « E) Aucune de ces réponses » comme bonne réponse.
// ============================================================
(function () {
  if (!window.SCIENCE_DATA) {
    console.error("data-sciences-niveau3.js : charger data-sciences.js avant ce fichier.");
    return;
  }
  var EXTRA = {
  "complexes": [
    {
      "id": "math_complexes_16",
      "question": "Soit \\(n \\ge 2\\). On considère l'équation \\((z+1)^n = (z-1)^n\\) d'inconnue \\(z \\in \\mathbb{C}\\). Quelles propositions sont exactes ?",
      "options": [
        "A) Elle admet exactement \\(n-1\\) solutions.",
        "B) Toutes ses solutions sont imaginaires pures.",
        "C) Elle admet exactement \\(n\\) solutions.",
        "D) \\(0\\) en est solution quel que soit \\(n\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(z=1\\) n'est pas solution. Pour \\(z\\neq1\\), on pose \\(u=\\frac{z+1}{z-1}\\) : l'équation devient \\(u^n=1\\) avec \\(u\\neq 1\\) (car \\(u=1\\) est impossible), donc \\(u=e^{2ik\\pi/n}\\), \\(k\\in\\{1,\\dots,n-1\\}\\). Alors \\(z=\\frac{u+1}{u-1}=\\frac{2\\cos(k\\pi/n)}{2i\\sin(k\\pi/n)}=-i\\cot\\frac{k\\pi}{n}\\) : \\(n-1\\) solutions distinctes, toutes imaginaires pures. \\(0\\) n'est solution que si \\(n\\) est pair (\\(k=n/2\\)).",
      "difficulty": 3,
      "tags": [
        "racines n-ièmes",
        "angle moitié",
        "équation"
      ],
      "formula": true
    },
    {
      "id": "math_complexes_17",
      "question": "Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\cos\\frac{2\\pi}{5}=\\frac{\\sqrt5-1}{4}\\)",
        "B) \\(\\cos\\frac{2\\pi}{5}=\\frac{\\sqrt5+1}{4}\\)",
        "C) \\(\\cos\\frac{4\\pi}{5}=-\\frac{1+\\sqrt5}{4}\\)",
        "D) \\(\\cos\\frac{\\pi}{5}=\\frac{\\sqrt5-1}{4}\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "Avec \\(\\omega=e^{2i\\pi/5}\\), \\(1+\\omega+\\omega^2+\\omega^3+\\omega^4=0\\). En prenant la partie réelle, \\(1+2c_1+2c_2=0\\) avec \\(c_1=\\cos\\frac{2\\pi}{5}\\), \\(c_2=\\cos\\frac{4\\pi}{5}\\). De plus \\(c_1c_2=\\frac12\\left(\\cos\\frac{6\\pi}{5}+\\cos\\frac{2\\pi}{5}\\right)=\\frac{c_1+c_2}{2}=-\\frac14\\). Donc \\(c_1,c_2\\) sont les racines de \\(4X^2+2X-1\\), soit \\(\\frac{-1\\pm\\sqrt5}{4}\\). Comme \\(c_1>0\\) : \\(c_1=\\frac{\\sqrt5-1}{4}\\) et \\(c_2=-\\frac{1+\\sqrt5}{4}\\). Enfin \\(\\cos\\frac\\pi5=-\\cos\\frac{4\\pi}{5}=\\frac{\\sqrt5+1}{4}\\) (D est fausse).",
      "difficulty": 3,
      "tags": [
        "racines unité",
        "cos(2π/5)",
        "trigonométrie"
      ],
      "formula": true
    }
  ],
  "suites": [
    {
      "id": "math_suites_16",
      "question": "Soit \\((u_n)\\) définie par \\(u_0=1\\) et \\(u_{n+1}=\\sin(u_n)\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\((u_n)\\) converge vers \\(0\\).",
        "B) \\(u_n \\sim \\sqrt{\\frac{3}{n}}\\).",
        "C) \\(u_n \\sim \\frac{1}{n}\\).",
        "D) La série \\(\\sum u_n\\) converge.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "On a \\(0<u_n\\le1\\) et \\(\\sin x<x\\) sur \\(]0,1]\\) : \\((u_n)\\) est décroissante minorée, sa limite \\(\\ell\\) vérifie \\(\\ell=\\sin\\ell\\), donc \\(\\ell=0\\). Ensuite \\(\\frac1{u_{n+1}^2}-\\frac1{u_n^2}=\\frac1{\\sin^2u_n}-\\frac1{u_n^2}\\to\\frac13\\) (DL de \\(\\sin\\)), et le lemme de Cesàro donne \\(\\frac1{u_n^2}\\sim\\frac n3\\), soit \\(u_n\\sim\\sqrt{3/n}\\). Comme \\(\\sum\\frac1{\\sqrt n}\\) diverge (Riemann), \\(\\sum u_n\\) diverge.",
      "difficulty": 3,
      "tags": [
        "suite récurrente",
        "Cesàro",
        "équivalents"
      ],
      "formula": true
    },
    {
      "id": "math_suites_17",
      "question": "Soit \\(u_n=\\sum_{k=1}^{n}\\frac{1}{n+k}\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\((u_n)\\) converge vers \\(\\ln 2\\).",
        "B) \\((u_n)\\) est croissante.",
        "C) \\((u_n)\\) converge vers \\(1\\).",
        "D) \\((u_n)\\) est décroissante.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(u_n=\\frac1n\\sum_{k=1}^n\\frac{1}{1+k/n}\\) est une somme de Riemann de \\(x\\mapsto\\frac1{1+x}\\) sur \\([0,1]\\) : \\(u_n\\to\\ln2\\). Par ailleurs \\(u_{n+1}-u_n=\\frac1{2n+1}+\\frac1{2n+2}-\\frac1{n+1}=\\frac1{2n+1}-\\frac1{2n+2}>0\\) : la suite est croissante.",
      "difficulty": 3,
      "tags": [
        "sommes de Riemann",
        "monotonie",
        "ln 2"
      ],
      "formula": true
    }
  ],
  "fonctions": [
    {
      "id": "math_fonctions_16",
      "question": "Soit \\(f:\\mathbb{R}\\to\\mathbb{R}\\) continue et injective. Quelles propositions sont exactes ?",
      "options": [
        "A) \\(f\\) est strictement monotone.",
        "B) \\(f\\) est surjective.",
        "C) \\(f(\\mathbb{R})\\) est un intervalle.",
        "D) \\(f\\) est dérivable.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "Une fonction continue injective sur un intervalle est strictement monotone (raisonnement par l'absurde avec le TVI). L'image d'un intervalle par une fonction continue est un intervalle. En revanche \\(\\arctan\\) est continue injective non surjective, et \\(x\\mapsto x\\) sur \\(\\mathbb{R}_+\\), \\(2x\\) sur \\(\\mathbb{R}_-\\) est continue injective non dérivable en \\(0\\).",
      "difficulty": 3,
      "tags": [
        "TVI",
        "injectivité",
        "monotonie"
      ],
      "formula": true
    },
    {
      "id": "math_fonctions_17",
      "question": "On considère \\(f(x)=x^x=e^{x\\ln x}\\) sur \\(]0,+\\infty[\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\lim_{x\\to0^+}x^x=1\\).",
        "B) \\(f\\) admet un minimum global atteint en \\(x=\\frac1e\\).",
        "C) \\(f\\) est croissante sur \\(]0,+\\infty[\\).",
        "D) \\(\\lim_{x\\to0^+}x^x=0\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Par croissances comparées \\(x\\ln x\\to0\\) donc \\(f(x)\\to e^0=1\\). De plus \\(f'(x)=(\\ln x+1)x^x\\) est négative sur \\(]0,\\frac1e[\\) et positive ensuite : \\(f\\) décroît puis croît, avec minimum en \\(\\frac1e\\) (valeur \\(e^{-1/e}\\)).",
      "difficulty": 3,
      "tags": [
        "croissances comparées",
        "dérivée",
        "extremum"
      ],
      "formula": true
    }
  ],
  "dl": [
    {
      "id": "math_dl_16",
      "question": "Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\lim_{x\\to0}(\\cos x)^{1/x^2}=e^{-1/2}\\)",
        "B) \\(\\lim_{x\\to0}(\\cos x)^{1/x^2}=\\frac{1}{\\sqrt e}\\)",
        "C) \\(\\lim_{x\\to0}(\\cos x)^{1/x^2}=e^{1/2}\\)",
        "D) \\(\\lim_{x\\to0}(\\cos x)^{1/x^2}=0\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(\\ln(\\cos x)=\\ln\\left(1-\\frac{x^2}{2}+o(x^2)\\right)=-\\frac{x^2}{2}+o(x^2)\\), donc \\(\\frac{1}{x^2}\\ln\\cos x\\to-\\frac12\\) et la limite vaut \\(e^{-1/2}=\\frac1{\\sqrt e}\\) (A et B sont la même valeur).",
      "difficulty": 3,
      "tags": [
        "DL",
        "forme indéterminée 1^∞",
        "exponentielle"
      ],
      "formula": true
    },
    {
      "id": "math_dl_17",
      "question": "Que vaut \\(\\lim_{x\\to0}\\left(\\frac{1}{\\sin^2x}-\\frac{1}{x^2}\\right)\\) ?",
      "options": [
        "A) \\(0\\)",
        "B) \\(\\frac13\\)",
        "C) \\(\\frac12\\)",
        "D) \\(+\\infty\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        1
      ],
      "explanation": "\\(\\frac1{\\sin^2x}-\\frac1{x^2}=\\frac{x^2-\\sin^2x}{x^2\\sin^2x}\\). Or \\(\\sin^2x=x^2-\\frac{x^4}{3}+o(x^4)\\), donc le numérateur vaut \\(\\frac{x^4}{3}+o(x^4)\\) et le dénominateur \\(x^4+o(x^4)\\) : la limite vaut \\(\\frac13\\).",
      "difficulty": 3,
      "tags": [
        "DL",
        "limites",
        "sin²"
      ],
      "formula": true
    }
  ],
  "integration": [
    {
      "id": "math_int_16",
      "question": "Soit \\(I=\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx\\) (intégrale convergente). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(I=-\\frac{\\pi}{2}\\ln2\\)",
        "B) \\(I=\\int_0^{\\pi/2}\\ln(\\cos x)\\,dx\\)",
        "C) \\(I=\\frac{\\pi}{2}\\ln2\\)",
        "D) \\(I=0\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Le changement de variable \\(x\\mapsto\\frac\\pi2-x\\) donne \\(I=\\int_0^{\\pi/2}\\ln(\\cos x)\\,dx\\). Alors \\(2I=\\int_0^{\\pi/2}\\ln\\left(\\frac{\\sin2x}{2}\\right)dx=\\int_0^{\\pi/2}\\ln(\\sin2x)\\,dx-\\frac\\pi2\\ln2\\), et \\(\\int_0^{\\pi/2}\\ln(\\sin2x)\\,dx=\\frac12\\int_0^{\\pi}\\ln(\\sin u)\\,du=I\\) (symétrie de \\(\\sin\\) autour de \\(\\frac\\pi2\\)). D'où \\(2I=I-\\frac\\pi2\\ln2\\), soit \\(I=-\\frac\\pi2\\ln2\\).",
      "difficulty": 3,
      "tags": [
        "changement de variable",
        "symétrie",
        "intégrale de Euler"
      ],
      "formula": true
    },
    {
      "id": "math_int_17",
      "question": "Soit \\(I_n=\\int_0^1\\frac{x^n}{1+x}\\,dx\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(I_n\\to0\\)",
        "B) \\(I_n\\to\\frac12\\)",
        "C) \\(I_n\\sim\\frac{1}{2n}\\)",
        "D) \\(I_n\\sim\\frac1n\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "Par intégration par parties, \\(I_n=\\left[\\frac{x^{n+1}}{(n+1)(1+x)}\\right]_0^1+\\frac1{n+1}\\int_0^1\\frac{x^{n+1}}{(1+x)^2}dx=\\frac{1}{2(n+1)}+O\\left(\\frac1{n^2}\\right)\\), car l'intégrale restante est majorée par \\(\\int_0^1x^{n+1}dx=\\frac1{n+2}\\). Donc \\(I_n\\sim\\frac1{2n}\\to0\\).",
      "difficulty": 3,
      "tags": [
        "IPP",
        "équivalents",
        "suite d'intégrales"
      ],
      "formula": true
    }
  ],
  "equadiff": [
    {
      "id": "math_ed_16",
      "question": "On considère l'équation \\((E)\\) : \\(y''+y=\\cos x\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(y(x)=\\frac{x}{2}\\sin x\\) est une solution particulière de \\((E)\\).",
        "B) Toute solution de \\((E)\\) est bornée sur \\(\\mathbb{R}\\).",
        "C) Aucune solution de \\((E)\\) n'est bornée sur \\(\\mathbb{R}\\).",
        "D) \\(y(x)=\\frac12\\cos x\\) est solution de \\((E)\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "Le second membre est solution de l'équation homogène (résonance) : on cherche \\(y_p=\\frac x2\\sin x\\) ; \\(y_p''=\\cos x-\\frac x2\\sin x\\), donc \\(y_p''+y_p=\\cos x\\). Les solutions sont \\(\\frac x2\\sin x+a\\cos x+b\\sin x\\) ; le terme \\(\\frac x2\\sin x\\) atteint des valeurs arbitrairement grandes (en \\(x=\\frac\\pi2+2k\\pi\\)), qu'aucune combinaison bornée ne compense : aucune solution n'est bornée. Enfin \\(\\frac12\\cos x\\) est solution de l'homogène (D est fausse).",
      "difficulty": 3,
      "tags": [
        "résonance",
        "second membre",
        "ordre 2"
      ],
      "formula": true
    },
    {
      "id": "math_ed_17",
      "question": "On considère le problème de Cauchy \\(y'=y^2\\), \\(y(0)=1\\). Quelles propositions sont exactes ?",
      "options": [
        "A) La solution est \\(y(x)=\\frac{1}{1-x}\\).",
        "B) La solution maximale est définie sur \\(\\mathbb{R}\\) tout entier.",
        "C) L'intervalle de définition de la solution maximale est \\(]-\\infty,1[\\).",
        "D) La solution est \\(y(x)=e^x\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "Tant que \\(y\\ne0\\) : \\(\\frac{y'}{y^2}=1\\), soit \\(-\\frac1y=x+c\\). La condition \\(y(0)=1\\) donne \\(c=-1\\), donc \\(y=\\frac1{1-x}\\), qui explose en \\(x=1\\). La solution maximale contenant \\(0\\) est définie sur \\(]-\\infty,1[\\). L'équation n'est pas linéaire : une solution peut exploser en temps fini.",
      "difficulty": 3,
      "tags": [
        "variables séparables",
        "explosion en temps fini",
        "problème de Cauchy"
      ],
      "formula": true
    }
  ],
  "series": [
    {
      "id": "math_series_16",
      "question": "Soit \\(u_n=\\ln\\left(1+\\frac{(-1)^n}{\\sqrt n}\\right)\\) pour \\(n\\ge2\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\sum u_n\\) converge d'après le critère des séries alternées (Leibniz).",
        "B) \\(\\sum u_n\\) diverge.",
        "C) \\(u_n\\sim\\frac{(-1)^n}{\\sqrt n}\\).",
        "D) \\(\\sum u_n\\) converge absolument.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        1,
        2
      ],
      "explanation": "\\(u_n\\sim\\frac{(-1)^n}{\\sqrt n}\\) car \\(\\ln(1+t)\\sim t\\) quand \\(t\\to0\\). Mais attention : on ne peut pas conclure sur la nature de la série avec des équivalents de signe non constant. Ici \\(u_n=\\frac{(-1)^n}{\\sqrt n}-\\frac{1}{2n}+O\\left(n^{-3/2}\\right)\\) : le premier terme donne une série convergente (Leibniz), le deuxième une série divergente (\\(\\sum\\frac1{2n}\\)), donc \\(\\sum u_n\\) diverge (vers \\(-\\infty\\)). La série n'est pas absolument convergente non plus (\\(|u_n|\\sim\\frac1{\\sqrt n}\\)).",
      "difficulty": 3,
      "tags": [
        "développement asymptotique",
        "Leibniz",
        "piège des équivalents"
      ],
      "formula": true
    },
    {
      "id": "math_series_17",
      "question": "Soit \\(S=\\sum_{n=0}^{+\\infty}\\frac{n^2}{n!}\\). Quelles propositions sont exactes ?",
      "options": [
        "A) La série converge.",
        "B) \\(S=2e\\)",
        "C) \\(S=e\\)",
        "D) \\(S=3e\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "La série converge par d'Alembert. On écrit \\(n^2=n(n-1)+n\\) : \\(\\sum_{n\\ge2}\\frac{n(n-1)}{n!}=\\sum_{n\\ge2}\\frac1{(n-2)!}=e\\) et \\(\\sum_{n\\ge1}\\frac n{n!}=\\sum_{n\\ge1}\\frac{1}{(n-1)!}=e\\). Donc \\(S=2e\\).",
      "difficulty": 3,
      "tags": [
        "série exponentielle",
        "d'Alembert",
        "décalage d'indice"
      ],
      "formula": true
    }
  ],
  "algebre_lineaire": [
    {
      "id": "math_al_18",
      "question": "Soient \\(p\\) et \\(q\\) deux projecteurs d'un \\(\\mathbb{R}\\)-espace vectoriel \\(E\\) de dimension finie tels que \\(p\\circ q=q\\circ p\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(p\\circ q\\) est un projecteur.",
        "B) \\(p+q\\) est un projecteur.",
        "C) \\(p+q-p\\circ q\\) est un projecteur.",
        "D) \\(\\mathrm{rg}(p\\circ q)=\\min(\\mathrm{rg}\\,p,\\mathrm{rg}\\,q)\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "\\((pq)^2=p\\,qp\\,q=p\\,pq\\,q=p^2q^2=pq\\). Pour \\(s=p+q-pq\\), en utilisant \\(pq=qp\\), \\(p^2=p\\), \\(q^2=q\\) : \\(s^2=p+q-pq=s\\). \\(p+q\\) n'est pas un projecteur en général (\\(p=q=\\mathrm{id}\\) donne \\(2\\,\\mathrm{id}\\)). Enfin pour \\(p=\\mathrm{diag}(1,0)\\), \\(q=\\mathrm{diag}(0,1)\\) (qui commutent) : \\(pq=0\\), de rang \\(0\\neq\\min(1,1)\\).",
      "difficulty": 3,
      "tags": [
        "projecteur",
        "commutation",
        "rang"
      ],
      "formula": true
    },
    {
      "id": "math_al_19",
      "question": "Soit \\(n\\ge1\\) et \\(\\varphi:\\mathbb{R}_n[X]\\to\\mathbb{R}_n[X]\\), \\(P\\mapsto P'\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\ker\\varphi=\\mathbb{R}_0[X]\\) (polynômes constants), de dimension \\(1\\).",
        "B) \\(\\varphi\\) est nilpotent d'indice \\(n+1\\) (\\(\\varphi^{n+1}=0\\) et \\(\\varphi^n\\neq0\\)).",
        "C) \\(\\varphi\\) est surjective.",
        "D) \\(\\varphi\\) est diagonalisable.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(P'=0\\iff P\\) constant. \\(\\mathrm{Im}\\,\\varphi=\\mathbb{R}_{n-1}[X]\\neq\\mathbb{R}_n[X]\\) : non surjective (théorème du rang : \\(\\mathrm{rg}=n\\)). \\(\\varphi^n(X^n)=n!\\neq0\\) et \\(\\varphi^{n+1}=0\\). Sa seule valeur propre est \\(0\\), avec un sous-espace propre de dimension \\(1<n+1\\) : non diagonalisable.",
      "difficulty": 3,
      "tags": [
        "dérivation",
        "nilpotent",
        "théorème du rang"
      ],
      "formula": true
    }
  ],
  "matrices": [
    {
      "id": "math_mat_16",
      "question": "Soit \\(A\\in\\mathcal{M}_n(\\mathbb{R})\\), \\(n\\ge2\\), telle que \\(A^2-A-2I_n=0\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(A\\) est inversible et \\(A^{-1}=\\frac12(A-I_n)\\).",
        "B) \\(A\\) est diagonalisable.",
        "C) \\(A=2I_n\\) ou \\(A=-I_n\\).",
        "D) \\(\\mathrm{tr}(A)=2\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(A(A-I)=2I\\) donc \\(A^{-1}=\\frac12(A-I)\\). Le polynôme \\(X^2-X-2=(X-2)(X+1)\\) est annulateur, scindé à racines simples : \\(A\\) est diagonalisable avec \\(\\mathrm{Sp}(A)\\subset\\{2,-1\\}\\). Contre-exemple pour C et D : \\(A=\\mathrm{diag}(2,-1)\\) (trace \\(1\\)).",
      "difficulty": 3,
      "tags": [
        "polynôme annulateur",
        "inverse",
        "diagonalisation"
      ],
      "formula": true
    },
    {
      "id": "math_mat_17",
      "question": "Soit \\(A\\in GL_n(\\mathbb{R})\\), \\(n\\ge2\\), et \\(\\mathrm{com}(A)\\) sa comatrice. Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\mathrm{com}(A)^{T}=\\det(A)\\,A^{-1}\\)",
        "B) \\(\\det(\\mathrm{com}(A))=\\det(A)^{n-1}\\)",
        "C) \\(\\det(\\mathrm{com}(A))=\\det(A)\\)",
        "D) \\(\\mathrm{com}(A)=A^{-1}\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "On a \\(A\\,\\mathrm{com}(A)^T=\\det(A)I_n\\), d'où A. Ensuite \\(\\det(\\mathrm{com}(A))=\\det(\\mathrm{com}(A)^T)=\\det(\\det(A)A^{-1})=\\det(A)^n\\cdot\\det(A)^{-1}=\\det(A)^{n-1}\\). Contre-exemple pour C : \\(A=2I_3\\), \\(\\mathrm{com}(A)=4I_3\\), \\(\\det=64\\ne8\\).",
      "difficulty": 3,
      "tags": [
        "comatrice",
        "déterminant",
        "matrice inverse"
      ],
      "formula": true
    }
  ],
  "reduction": [
    {
      "id": "math_red_16",
      "question": "Soit \\(n\\ge2\\) et \\(A=J-I_n\\), où \\(J\\in\\mathcal{M}_n(\\mathbb{R})\\) ne contient que des \\(1\\) (coefficients diagonaux de \\(A\\) nuls, les autres égaux à \\(1\\)). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\mathrm{Sp}(A)=\\{n-1,\\,-1\\}\\)",
        "B) \\(\\det(A)=(-1)^{n-1}(n-1)\\)",
        "C) \\(A\\) n'est pas diagonalisable.",
        "D) \\(\\mathrm{tr}(A)=n\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(J\\) est de rang \\(1\\) : \\(\\ker J\\) est de dimension \\(n-1\\) (valeur propre \\(0\\)) et \\(J\\mathbf{1}=n\\mathbf{1}\\). Donc \\(A=J-I\\) a pour valeurs propres \\(n-1\\) (simple) et \\(-1\\) (de multiplicité \\(n-1\\)), d'où \\(\\det A=(n-1)(-1)^{n-1}\\). \\(A\\) est symétrique réelle donc diagonalisable. \\(\\mathrm{tr}A=0\\).",
      "difficulty": 3,
      "tags": [
        "valeurs propres",
        "rang 1",
        "déterminant"
      ],
      "formula": true
    },
    {
      "id": "math_red_17",
      "question": "Soit \\(A\\in\\mathcal{M}_n(\\mathbb{R})\\) telle que \\(A^3=I_n\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(A\\) est diagonalisable dans \\(\\mathcal{M}_n(\\mathbb{C})\\).",
        "B) \\(A\\) est diagonalisable dans \\(\\mathcal{M}_n(\\mathbb{R})\\).",
        "C) \\(\\mathrm{tr}(A)\\in\\mathbb{Z}\\).",
        "D) \\(A=I_n\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "\\(X^3-1=(X-1)(X-j)(X-j^2)\\) est annulateur scindé à racines simples sur \\(\\mathbb{C}\\) : \\(A\\) est diagonalisable dans \\(\\mathbb{C}\\). Mais la rotation d'angle \\(\\frac{2\\pi}3\\) (\\(n=2\\)) vérifie \\(A^3=I\\) sans valeur propre réelle. Comme \\(A\\) est réelle, \\(j\\) et \\(j^2\\) ont même multiplicité \\(b\\), et si \\(1\\) a la multiplicité \\(a\\) : \\(\\mathrm{tr}A=a+b(j+j^2)=a-b\\in\\mathbb{Z}\\).",
      "difficulty": 3,
      "tags": [
        "polynôme annulateur",
        "trace",
        "diagonalisation sur ℂ"
      ],
      "formula": true
    }
  ],
  "probabilites": [
    {
      "id": "math_prob_16",
      "question": "Soit \\(X\\) le nombre de points fixes d'une permutation \\(\\sigma\\) de \\(\\{1,\\dots,n\\}\\) tirée uniformément (\\(n\\ge2\\)). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(E(X)=1\\)",
        "B) \\(X\\sim\\mathcal{B}\\left(n,\\frac1n\\right)\\)",
        "C) \\(P(X=n-1)=\\frac1n\\)",
        "D) \\(P(X=n)=\\frac1{n!}\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        3
      ],
      "explanation": "\\(X=\\sum_{i=1}^n\\mathbf{1}_{\\sigma(i)=i}\\) avec \\(P(\\sigma(i)=i)=\\frac1n\\) : par linéarité \\(E(X)=1\\), sans indépendance (donc \\(X\\) n'est pas binomiale). Si \\(n-1\\) points sont fixes, le dernier l'est aussi : \\(P(X=n-1)=0\\). Seule l'identité fixe tout : \\(P(X=n)=\\frac1{n!}\\).",
      "difficulty": 3,
      "tags": [
        "linéarité de l'espérance",
        "permutations",
        "indicatrices"
      ],
      "formula": true
    },
    {
      "id": "math_prob_17",
      "question": "Soit \\(X\\sim\\mathcal{B}(n,p)\\) et \\(q=1-p\\). Que vaut \\(E\\left(\\frac{1}{X+1}\\right)\\) ?",
      "options": [
        "A) \\(\\frac{1-q^{n+1}}{(n+1)\\,p}\\)",
        "B) \\(\\frac{1}{np+1}\\)",
        "C) \\(\\frac{1}{np}\\)",
        "D) \\(\\frac{1-p^{n+1}}{(n+1)\\,q}\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0
      ],
      "explanation": "\\(\\frac{1}{k+1}\\binom nk=\\frac{1}{n+1}\\binom{n+1}{k+1}\\), donc \\(E\\left(\\frac1{X+1}\\right)=\\frac{1}{(n+1)p}\\sum_{k=0}^n\\binom{n+1}{k+1}p^{k+1}q^{n-k}=\\frac{1}{(n+1)p}\\left[(p+q)^{n+1}-q^{n+1}\\right]=\\frac{1-q^{n+1}}{(n+1)p}\\). Vérification pour \\(n=1\\) : \\(q+\\frac p2=1-\\frac p2=\\frac{1-q^2}{2p}\\).",
      "difficulty": 3,
      "tags": [
        "loi binomiale",
        "espérance",
        "binôme"
      ],
      "formula": true
    }
  ],
  "logique_ensembles": [
    {
      "id": "math_log_16",
      "question": "Soit \\(f:E\\to E\\) telle que \\(f\\circ f\\circ f=f\\). Quelles propositions sont exactes ?",
      "options": [
        "A) Si \\(f\\) est injective, alors \\(f\\circ f=\\mathrm{id}_E\\).",
        "B) Si \\(f\\) est surjective, alors \\(f\\) est bijective.",
        "C) \\(f\\) est toujours bijective.",
        "D) \\(f\\circ f=f\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Si \\(f\\) est injective : \\(f(f^2(x))=f(x)\\) donne \\(f^2(x)=x\\). Si \\(f\\) est surjective : pour \\(y=f(x)\\), \\(f^2(y)=f^3(x)=f(x)=y\\), donc \\(f^2=\\mathrm{id}\\) et \\(f\\) est bijective. C est fausse (une fonction constante convient) et D aussi (\\(f=-\\mathrm{id}\\) sur \\(\\mathbb{R}\\)).",
      "difficulty": 3,
      "tags": [
        "injectivité",
        "surjectivité",
        "composition"
      ],
      "formula": true
    },
    {
      "id": "math_log_17",
      "question": "Soit \\((u_n)\\) une suite réelle et \\(\\ell\\in\\mathbb{R}\\). Quelles propositions sont équivalentes à « \\((u_n)\\) ne converge pas vers \\(\\ell\\) » ?",
      "options": [
        "A) \\(\\exists\\varepsilon>0,\\ \\forall N,\\ \\exists n\\ge N,\\ |u_n-\\ell|\\ge\\varepsilon\\)",
        "B) \\(\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n\\ge N,\\ |u_n-\\ell|\\ge\\varepsilon\\)",
        "C) \\(\\exists\\varepsilon>0,\\ \\exists N,\\ \\forall n\\ge N,\\ |u_n-\\ell|\\ge\\varepsilon\\)",
        "D) Il existe \\(\\varepsilon>0\\) et une sous-suite \\((u_{\\varphi(n)})\\) telles que \\(|u_{\\varphi(n)}-\\ell|\\ge\\varepsilon\\) pour tout \\(n\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        3
      ],
      "explanation": "A est la négation directe de la définition de la convergence. D lui est équivalente : il existe une infinité d'indices n tels que \\(|u_n-\\ell|\\ge\\varepsilon\\), ce qui permet d'extraire une sous-suite restant à distance au moins \\(\\varepsilon\\) de \\(\\ell\\). B n'est pas équivalente à la non-convergence : elle signifie \\(|u_n-\\ell|\\to+\\infty\\), condition plus forte (par exemple, elle est vraie pour \\(u_n=\\ell+n\\)). C n'est pas non plus équivalente : elle impose que tous les termes soient finalement à distance au moins \\(\\varepsilon\\) de \\(\\ell\\), alors qu'une suite non convergente peut revenir arbitrairement près de \\(\\ell\\) ; c'est le cas de \\(u_n=(-1)^n\\) pour \\(\\ell=1\\).",
      "difficulty": 3,
      "tags": [
        "quantificateurs",
        "négation",
        "sous-suite"
      ],
      "formula": true
    }
  ],
  "calcul_trigo": [
    {
      "id": "math_calc_16",
      "question": "Que vaut \\(\\arctan2+\\arctan3\\) ?",
      "options": [
        "A) \\(\\frac\\pi4\\)",
        "B) \\(-\\frac\\pi4\\)",
        "C) \\(\\frac\\pi2\\)",
        "D) \\(\\arctan(-1)\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        4
      ],
      "explanation": "\\(\\tan(\\arctan2+\\arctan3)=\\frac{2+3}{1-6}=-1\\), mais la somme appartient à \\(]\\frac\\pi2,\\pi[\\) car chaque terme est supérieur à \\(\\arctan1=\\frac\\pi4\\). La somme vaut donc \\(\\pi-\\frac\\pi4=\\frac{3\\pi}{4}\\), qui ne figure pas parmi les propositions (piège : \\(\\arctan(-1)=-\\frac\\pi4\\) donne la bonne tangente mais pas le bon angle).",
      "difficulty": 3,
      "tags": [
        "arctan",
        "formule d'addition",
        "piège de l'intervalle"
      ],
      "formula": true
    },
    {
      "id": "math_calc_17",
      "question": "Que vaut \\(\\cos\\frac\\pi7-\\cos\\frac{2\\pi}7+\\cos\\frac{3\\pi}7\\) ?",
      "options": [
        "A) \\(\\frac12\\)",
        "B) \\(\\frac14\\)",
        "C) \\(0\\)",
        "D) \\(\\frac{\\sqrt2}{2}\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0
      ],
      "explanation": "Soit \\(S\\) cette somme. On calcule \\(2\\sin\\frac\\pi7\\cdot S\\) avec \\(2\\sin a\\cos b=\\sin(a+b)+\\sin(a-b)\\) : on obtient \\(\\sin\\frac{2\\pi}7-\\left(\\sin\\frac{3\\pi}7-\\sin\\frac\\pi7\\right)+\\left(\\sin\\frac{4\\pi}7-\\sin\\frac{2\\pi}7\\right)=\\sin\\frac\\pi7+\\left(\\sin\\frac{4\\pi}7-\\sin\\frac{3\\pi}7\\right)=\\sin\\frac\\pi7\\), car \\(\\sin\\frac{4\\pi}7=\\sin\\frac{3\\pi}7\\). Donc \\(S=\\frac12\\).",
      "difficulty": 3,
      "tags": [
        "télescopage",
        "produit en somme",
        "cos(π/7)"
      ],
      "formula": true
    }
  ],
  "polynomes": [
    {
      "id": "math_poly_16",
      "question": "Quelles propositions sont exactes à propos de \\(P=X^4+1\\) ?",
      "options": [
        "A) \\(P\\) est irréductible dans \\(\\mathbb{R}[X]\\).",
        "B) \\(P=(X^2+\\sqrt2X+1)(X^2-\\sqrt2X+1)\\).",
        "C) Les racines de \\(P\\) dans \\(\\mathbb{C}\\) sont les \\(e^{i(\\pi/4+k\\pi/2)}\\), \\(k\\in\\{0,1,2,3\\}\\).",
        "D) \\(P\\) n'a aucune racine dans \\(\\mathbb{C}\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        1,
        2
      ],
      "explanation": "\\(X^4+1=(X^2+1)^2-2X^2=(X^2+\\sqrt2X+1)(X^2-\\sqrt2X+1)\\), donc \\(P\\) est réductible sur \\(\\mathbb{R}\\) (les irréductibles de \\(\\mathbb{R}[X]\\) sont de degré \\(\\le2\\)). Les racines vérifient \\(z^4=-1=e^{i\\pi}\\), soit \\(z=e^{i(\\pi/4+k\\pi/2)}\\).",
      "difficulty": 3,
      "tags": [
        "factorisation",
        "irréductibles",
        "racines complexes"
      ],
      "formula": true
    },
    {
      "id": "math_poly_17",
      "question": "Soit \\(n\\ge2\\) et \\(P=X^n-nX+n-1\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(1\\) est racine de \\(P\\).",
        "B) \\(1\\) est racine de \\(P\\) de multiplicité exactement \\(2\\).",
        "C) \\(1\\) est racine simple de \\(P\\).",
        "D) \\(1\\) est racine de \\(P\\) de multiplicité \\(3\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(P(1)=1-n+n-1=0\\), \\(P'=nX^{n-1}-n\\) donc \\(P'(1)=0\\), et \\(P''=n(n-1)X^{n-2}\\) donc \\(P''(1)=n(n-1)\\neq0\\). La multiplicité est exactement \\(2\\).",
      "difficulty": 3,
      "tags": [
        "multiplicité",
        "dérivées successives",
        "racine double"
      ],
      "formula": true
    }
  ],
  "geometrie_euclidienne": [
    {
      "id": "math_geo_16",
      "question": "Dans \\(\\mathbb{R}^3\\) muni de sa structure euclidienne canonique, on pose \\(O(0,0,0)\\), \\(A(1,0,0)\\), \\(B(0,1,0)\\), \\(C(0,0,1)\\). Quelles propositions sont exactes ?",
      "options": [
        "A) L'aire du triangle \\(ABC\\) vaut \\(\\frac{\\sqrt3}{2}\\).",
        "B) Le volume du tétraèdre \\(OABC\\) vaut \\(\\frac16\\).",
        "C) L'aire du triangle \\(ABC\\) vaut \\(\\frac12\\).",
        "D) La distance de \\(O\\) au plan \\((ABC)\\) vaut \\(1\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(\\overrightarrow{AB}\\wedge\\overrightarrow{AC}=(-1,1,0)\\wedge(-1,0,1)=(1,1,1)\\) de norme \\(\\sqrt3\\) : aire \\(=\\frac{\\sqrt3}{2}\\). Volume \\(=\\frac16|\\det(\\overrightarrow{OA},\\overrightarrow{OB},\\overrightarrow{OC})|=\\frac16\\). Le plan \\((ABC)\\) a pour équation \\(x+y+z=1\\) : la distance de \\(O\\) vaut \\(\\frac1{\\sqrt3}\\).",
      "difficulty": 3,
      "tags": [
        "produit vectoriel",
        "aire",
        "volume",
        "distance point-plan"
      ],
      "formula": true
    },
    {
      "id": "math_geo_17",
      "question": "Soit \\(p\\) la projection orthogonale de \\(\\mathbb{R}^3\\) sur le plan \\(P:\\ x+y+z=0\\). Quelles propositions sont exactes ?",
      "options": [
        "A) La matrice de \\(p\\) dans la base canonique est \\(I_3-\\frac13J\\), où \\(J\\) ne contient que des \\(1\\).",
        "B) \\(\\mathrm{tr}(p)=2\\)",
        "C) \\(\\det(p)=1\\)",
        "D) \\(p\\) est une symétrie orthogonale.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Avec \\(\\vec n=(1,1,1)\\), \\(p(v)=v-\\frac{v\\cdot\\vec n}{\\|\\vec n\\|^2}\\vec n\\), de matrice \\(I_3-\\frac13J\\). Sa trace vaut \\(3-1=2=\\dim P\\). Son noyau est la droite dirigée par \\(\\vec n\\) : \\(\\det p=0\\). Enfin \\(p^2=p\\) : c'est un projecteur, pas une symétrie (\\(s^2=\\mathrm{id}\\)).",
      "difficulty": 3,
      "tags": [
        "projection orthogonale",
        "matrice",
        "trace"
      ],
      "formula": true
    }
  ],
  "cinematique": [
    {
      "id": "phys_cin_16",
      "question": "Un projectile est tiré à \\(t=0\\) depuis un point \\(O\\) à la vitesse \\(v_0\\) en visant directement une cible \\(C\\) située à la distance \\(D\\), qui est lâchée sans vitesse initiale au même instant. Seule la pesanteur agit et la collision a lieu avant le sol. Quelles propositions sont exactes ?",
      "options": [
        "A) Le projectile atteint la cible.",
        "B) La rencontre a lieu à l'instant \\(t=\\frac{D}{v_0}\\).",
        "C) Le projectile passe au-dessus de la cible.",
        "D) L'instant de la rencontre dépend de \\(g\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Dans le référentiel en chute libre avec la cible (translation d'accélération \\(\\vec g\\)), la pesanteur disparaît : le projectile y est en mouvement rectiligne uniforme à la vitesse \\(\\vec v_0\\) vers la cible immobile. La rencontre a donc lieu à \\(t=\\frac D{v_0}\\), indépendamment de \\(g\\) (seul le lieu de l'impact dépend de \\(g\\)).",
      "difficulty": 3,
      "tags": [
        "référentiel non galiléen",
        "chute libre",
        "balistique"
      ],
      "formula": true
    },
    {
      "id": "phys_cin_17",
      "question": "Un point \\(M\\) a pour coordonnées polaires \\(r(t)=r_0e^{-kt}\\) et \\(\\theta(t)=\\omega t\\) avec \\(k,\\omega>0\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\|\\vec v\\|=r_0e^{-kt}\\sqrt{k^2+\\omega^2}\\)",
        "B) \\(a_\\theta=2kr_0\\omega e^{-kt}\\)",
        "C) \\(a_r=(k^2+\\omega^2)\\,r\\)",
        "D) La trajectoire est une spirale logarithmique.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        3
      ],
      "explanation": "\\(\\vec v=\\dot r\\,\\vec e_r+r\\dot\\theta\\,\\vec e_\\theta=r(-k\\,\\vec e_r+\\omega\\,\\vec e_\\theta)\\), d'où la norme. \\(a_r=\\ddot r-r\\dot\\theta^2=(k^2-\\omega^2)r\\) et \\(a_\\theta=2\\dot r\\dot\\theta+r\\ddot\\theta=-2k\\omega r\\) (négatif : B et C sont fausses). En éliminant \\(t\\) : \\(r=r_0e^{-k\\theta/\\omega}\\), une spirale logarithmique.",
      "difficulty": 3,
      "tags": [
        "coordonnées polaires",
        "accélération",
        "spirale"
      ],
      "formula": true
    }
  ],
  "dynamique": [
    {
      "id": "phys_dyn_16",
      "question": "Un pendule simple de longueur \\(\\ell\\) est suspendu au plafond d'une cabine. Pour les petites oscillations, quelles propositions sont exactes ?",
      "options": [
        "A) Si la cabine accélère vers le haut avec l'accélération \\(a\\), \\(T=2\\pi\\sqrt{\\frac{\\ell}{g+a}}\\).",
        "B) Si la cabine est en chute libre, \\(T=2\\pi\\sqrt{\\frac{\\ell}{2g}}\\).",
        "C) Si la cabine est en chute libre, il n'y a plus de force de rappel : le pendule n'oscille pas.",
        "D) Si la cabine accélère vers le bas avec \\(a<g\\), \\(T=2\\pi\\sqrt{\\frac{\\ell}{g+a}}\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "Dans la cabine, le pendule subit la pesanteur effective \\(\\vec g_{\\text{eff}}=\\vec g-\\vec a_{\\text{cabine}}\\). Cabine accélérant vers le haut : \\(g_{\\text{eff}}=g+a\\). Cabine accélérant vers le bas : \\(g_{\\text{eff}}=g-a\\) (D est fausse). Chute libre : \\(g_{\\text{eff}}=0\\), plus de poids apparent donc plus de rappel (B est fausse, C est vraie).",
      "difficulty": 3,
      "tags": [
        "référentiel non galiléen",
        "pendule",
        "pesanteur effective"
      ],
      "formula": true
    },
    {
      "id": "phys_dyn_17",
      "question": "Un palet est lancé vers le haut le long d'un plan incliné d'un angle \\(\\alpha\\) avec la vitesse \\(v_0\\). Le contact présente un frottement solide de coefficient \\(\\mu\\) (statique égal au dynamique) avec \\(\\mu<\\tan\\alpha\\). Quelles propositions sont exactes ?",
      "options": [
        "A) Pendant la montée, la décélération vaut \\(g(\\sin\\alpha+\\mu\\cos\\alpha)\\).",
        "B) Après s'être arrêté, le palet redescend.",
        "C) La durée de la descente est égale à la durée de la montée.",
        "D) Le palet revient au point de départ avec la vitesse \\(v_0\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Montée : le poids et le frottement (opposé au mouvement) freinent, d'où \\(a=g(\\sin\\alpha+\\mu\\cos\\alpha)\\). À l'arrêt, le palet repart si \\(\\tan\\alpha>\\mu\\) (condition de non-équilibre) avec l'accélération \\(g(\\sin\\alpha-\\mu\\cos\\alpha)\\), plus faible : la descente est plus longue que la montée et la vitesse de retour est inférieure à \\(v_0\\) (énergie dissipée par le frottement).",
      "difficulty": 3,
      "tags": [
        "frottement solide",
        "plan incliné",
        "bilan énergétique"
      ],
      "formula": true
    }
  ],
  "forces_centrales": [
    {
      "id": "phys_fc_16",
      "question": "Un astre de masse \\(m\\) décrit une orbite elliptique de demi-grand axe \\(a\\) autour d'un astre de masse \\(M\\gg m\\). Quelles propositions sont exactes (\\(r\\) : distance au foyer) ?",
      "options": [
        "A) \\(v^2=GM\\left(\\frac2r-\\frac1a\\right)\\)",
        "B) \\(v^2=GM\\left(\\frac1r-\\frac1a\\right)\\)",
        "C) \\(v^2=GM\\left(\\frac2r+\\frac1a\\right)\\)",
        "D) \\(E_m=-\\frac{GMm}{2a}\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        3
      ],
      "explanation": "Pour une trajectoire liée, \\(E_m=-\\frac{GMm}{2a}\\) (le cercle \\(r=a\\) en est le cas particulier). L'énergie mécanique \\(\\frac12mv^2-\\frac{GMm}{r}\\) étant conservée, on obtient la relation de la vis-viva \\(v^2=GM\\left(\\frac2r-\\frac1a\\right)\\).",
      "difficulty": 3,
      "tags": [
        "vis-viva",
        "énergie mécanique",
        "ellipse"
      ],
      "formula": true
    },
    {
      "id": "phys_fc_17",
      "question": "Un satellite décrit une orbite elliptique d'excentricité \\(e\\) autour d'un astre. Quel est le rapport \\(v_p/v_a\\) de sa vitesse au périgée à sa vitesse à l'apogée ?",
      "options": [
        "A) \\(\\frac{1+e}{1-e}\\)",
        "B) \\(\\frac{1-e}{1+e}\\)",
        "C) \\(\\sqrt{\\frac{1+e}{1-e}}\\)",
        "D) \\(1+e\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0
      ],
      "explanation": "Aux apsides la vitesse est orthogonale au rayon vecteur ; la conservation du moment cinétique donne \\(r_pv_p=r_av_a\\). Avec \\(r_p=a(1-e)\\) et \\(r_a=a(1+e)\\) : \\(\\frac{v_p}{v_a}=\\frac{r_a}{r_p}=\\frac{1+e}{1-e}\\).",
      "difficulty": 3,
      "tags": [
        "moment cinétique",
        "périgée",
        "excentricité"
      ],
      "formula": true
    }
  ],
  "optique": [
    {
      "id": "phys_opt_16",
      "question": "Deux lentilles minces convergentes de même distance focale image \\(f'\\), distantes de \\(e\\), forment un doublet. Quelles propositions sont exactes ?",
      "options": [
        "A) Pour \\(e=f'\\), la vergence du doublet vaut \\(\\frac1{f'}\\).",
        "B) Pour \\(e=f'\\), la vergence du doublet vaut \\(\\frac2{f'}\\).",
        "C) Pour \\(e=2f'\\), le doublet est afocal.",
        "D) Pour \\(e=0\\), la vergence du doublet vaut \\(\\frac1{2f'}\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "La formule de Gullstrand donne \\(V=V_1+V_2-eV_1V_2=\\frac2{f'}-\\frac{e}{f'^2}\\). Pour \\(e=f'\\) : \\(V=\\frac1{f'}\\). Pour \\(e=2f'\\) : \\(V=0\\) (afocal : le foyer image de la première lentille coïncide avec le foyer objet de la seconde). Pour \\(e=0\\) : \\(V=\\frac2{f'}\\) (lentilles accolées, vergences additives).",
      "difficulty": 3,
      "tags": [
        "doublet de lentilles",
        "vergence",
        "afocal"
      ],
      "formula": true
    },
    {
      "id": "phys_opt_17",
      "question": "Un objet et un écran sont distants de \\(D=90\\) cm. On cherche les positions d'une lentille mince convergente de distance focale image \\(f'=20\\) cm qui donnent une image nette sur l'écran. Quelles propositions sont exactes ?",
      "options": [
        "A) Il existe deux positions, à \\(30\\) cm et \\(60\\) cm de l'objet.",
        "B) Il n'existe qu'une seule position.",
        "C) Pour \\(D<4f'\\), aucune position ne convient.",
        "D) Les deux positions donnent le même grandissement.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "Soit \\(x\\) la distance objet–lentille : \\(\\frac1{D-x}+\\frac1x=\\frac1{f'}\\), soit \\(x^2-Dx+Df'=0\\). Ici \\(x^2-90x+1800=0\\), \\(\\Delta=900\\), \\(x=30\\) ou \\(60\\) cm (méthode de Bessel). Le discriminant \\(D^2-4Df'\\) est positif si et seulement si \\(D\\ge4f'\\). Les grandissements valent \\(-2\\) et \\(-\\frac12\\) : différents.",
      "difficulty": 3,
      "tags": [
        "méthode de Bessel",
        "conjugaison",
        "lentille mince"
      ],
      "formula": true
    }
  ],
  "thermodynamique": [
    {
      "id": "phys_thermo_16",
      "question": "Une quantité \\(n\\) de gaz parfait double son volume (\\(V\\to2V\\)) de deux façons : \\((1)\\) détente isotherme réversible à la température \\(T\\) ; \\((2)\\) détente de Joule–Gay-Lussac (récipient rigide calorifugé, vide dans l'autre moitié). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(\\Delta S_1=\\Delta S_2=nR\\ln2\\)",
        "B) \\(S_{\\text{créée},1}=nR\\ln2\\)",
        "C) \\(S_{\\text{créée},2}=nR\\ln2\\)",
        "D) \\(Q_1=Q_2\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "\\(S\\) est une fonction d'état et les états initial et final sont les mêmes (même \\(T\\), même \\(V\\)), donc \\(\\Delta S_1=\\Delta S_2=nR\\ln2\\). En \\((1)\\), réversible : \\(S_{\\text{créée}}=0\\) et \\(S_{\\text{éch}}=\\frac{Q_1}{T}=nR\\ln2\\) avec \\(Q_1=nRT\\ln2\\). En \\((2)\\), \\(Q_2=0\\) donc toute la variation d'entropie est créée : \\(S_{\\text{créée}}=nR\\ln2\\).",
      "difficulty": 3,
      "tags": [
        "entropie créée",
        "Joule-Gay-Lussac",
        "fonctions d'état"
      ],
      "formula": true
    },
    {
      "id": "phys_thermo_17",
      "question": "Un moteur fonctionnant de façon cyclique reçoit \\(Q_c=1000\\) J d'une source chaude à \\(T_c=600\\) K et cède \\(700\\) J à une source froide à \\(T_f=300\\) K. Quelles propositions sont exactes ?",
      "options": [
        "A) Le rendement du moteur vaut \\(0{,}3\\).",
        "B) L'entropie créée par cycle vaut \\(\\frac23\\) J·K\\(^{-1}\\).",
        "C) L'entropie créée par cycle est nulle.",
        "D) Ce moteur est impossible car il viole le second principe.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Sur un cycle \\(W=-(Q_c+Q_f)=-(1000-700)=-300\\) J : le moteur fournit \\(300\\) J, donc \\(\\eta=0{,}3\\), inférieur au rendement de Carnot \\(1-\\frac{300}{600}=0{,}5\\) (le moteur est possible). \\(S_{\\text{créée}}=-\\frac{Q_c}{T_c}-\\frac{Q_f}{T_f}=-\\frac{1000}{600}+\\frac{700}{300}=\\frac73-\\frac53=\\frac23>0\\) J·K\\(^{-1}\\) : cycle irréversible, conforme au second principe.",
      "difficulty": 3,
      "tags": [
        "machine thermique",
        "entropie créée",
        "rendement de Carnot"
      ],
      "formula": true
    }
  ],
  "electrocinetique": [
    {
      "id": "phys_elec_16",
      "question": "On étudie les oscillations libres d'un circuit RLC série de pulsation propre \\(\\omega_0\\) et de facteur de qualité \\(Q\\gg1\\). Quelles propositions sont exactes ?",
      "options": [
        "A) L'amplitude des oscillations décroît en \\(e^{-t/\\tau}\\) avec \\(\\tau=\\frac{2Q}{\\omega_0}\\).",
        "B) La fraction d'énergie perdue par pseudo-période est voisine de \\(\\frac{2\\pi}{Q}\\).",
        "C) L'énergie décroît en \\(e^{-t/\\tau}\\) avec \\(\\tau=\\frac{2Q}{\\omega_0}\\).",
        "D) La pseudo-période est très différente de \\(\\frac{2\\pi}{\\omega_0}\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "L'équation \\(\\ddot u+\\frac{\\omega_0}{Q}\\dot u+\\omega_0^2u=0\\) donne \\(u\\propto e^{-\\omega_0t/(2Q)}\\cos(\\Omega t)\\) avec \\(\\Omega=\\omega_0\\sqrt{1-\\frac1{4Q^2}}\\approx\\omega_0\\) : pseudo-période voisine de \\(T_0\\). L'énergie, proportionnelle à \\(u^2\\), décroît en \\(e^{-\\omega_0t/Q}\\) (constante de temps \\(\\frac Q{\\omega_0}\\), donc C est fausse). Sur une période \\(T_0=\\frac{2\\pi}{\\omega_0}\\), la fraction perdue est \\(1-e^{-2\\pi/Q}\\approx\\frac{2\\pi}{Q}\\).",
      "difficulty": 3,
      "tags": [
        "facteur de qualité",
        "régime pseudo-périodique",
        "énergie"
      ],
      "formula": true
    },
    {
      "id": "phys_elec_17",
      "question": "Un circuit RLC série est alimenté par une tension sinusoïdale d'amplitude fixe et de pulsation \\(\\omega\\) variable. Son facteur de qualité est \\(Q\\). Quelles propositions sont exactes ?",
      "options": [
        "A) L'amplitude de l'intensité est maximale en \\(\\omega=\\omega_0\\), quel que soit \\(Q\\).",
        "B) L'amplitude de la tension aux bornes du condensateur est maximale en \\(\\omega=\\omega_0\\), quel que soit \\(Q\\).",
        "C) Si \\(Q>\\frac1{\\sqrt2}\\), la tension aux bornes du condensateur est maximale pour \\(\\omega_r=\\omega_0\\sqrt{1-\\frac1{2Q^2}}<\\omega_0\\).",
        "D) Si \\(Q<\\frac1{\\sqrt2}\\), la tension aux bornes du condensateur présente encore un pic de résonance.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "L'impédance \\(Z=R+j(L\\omega-\\frac1{C\\omega})\\) est minimale en \\(\\omega_0\\) : l'intensité résonne toujours en \\(\\omega_0\\). Pour le condensateur, \\(|H|=\\frac1{\\sqrt{(1-x^2)^2+x^2/Q^2}}\\) avec \\(x=\\frac\\omega{\\omega_0}\\) : le dénominateur est minimal en \\(x^2=1-\\frac1{2Q^2}\\), ce qui n'est possible que si \\(Q>\\frac1{\\sqrt2}\\). Sinon \\(|H|\\) décroît de façon monotone : pas de résonance.",
      "difficulty": 3,
      "tags": [
        "résonance",
        "RLC",
        "facteur de qualité"
      ],
      "formula": true
    }
  ],
  "electromagnetisme": [
    {
      "id": "phys_em_18",
      "question": "Un condensateur plan, d'armatures de surface \\(S\\) distantes de \\(d\\) (\\(d\\ll\\sqrt S\\), vide entre elles), est isolé et porte les charges \\(+Q\\) et \\(-Q\\). Quelles propositions sont exactes ?",
      "options": [
        "A) Le champ entre les armatures vaut \\(E=\\frac{Q}{\\varepsilon_0S}\\).",
        "B) La force qu'une armature exerce sur l'autre vaut \\(F=\\frac{Q^2}{\\varepsilon_0S}\\).",
        "C) La force qu'une armature exerce sur l'autre vaut \\(F=\\frac{Q^2}{2\\varepsilon_0S}\\).",
        "D) La force \\(F\\) dépend de la distance \\(d\\) à charge \\(Q\\) fixée.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "Le champ entre les armatures est \\(\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0S}\\) (somme des deux champs \\(\\frac\\sigma{2\\varepsilon_0}\\)). Mais une armature ne ressent que le champ créé par l'autre, \\(\\frac{\\sigma}{2\\varepsilon_0}\\) : \\(F=Q\\cdot\\frac{Q}{2\\varepsilon_0S}=\\frac{Q^2}{2\\varepsilon_0S}\\). Vérification énergétique : \\(U=\\frac{Q^2d}{2\\varepsilon_0S}\\), \\(F=\\frac{dU}{dd}\\), indépendante de \\(d\\).",
      "difficulty": 3,
      "tags": [
        "condensateur plan",
        "force électrostatique",
        "énergie"
      ],
      "formula": true
    },
    {
      "id": "phys_em_19",
      "question": "Une spire circulaire de rayon \\(R\\), parcourue par un courant \\(I\\), crée au centre \\(O\\) un champ \\(B_0\\). On note \\(B(z)\\) le champ sur l'axe à la distance \\(z\\) de \\(O\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(B_0=\\frac{\\mu_0I}{2R}\\)",
        "B) \\(B(R\\sqrt3)=\\frac{B_0}{8}\\)",
        "C) \\(B(R\\sqrt3)=\\frac{B_0}{4}\\)",
        "D) \\(B_0=\\frac{\\mu_0I}{4\\pi R}\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Biot-Savart sur l'axe : \\(B(z)=\\frac{\\mu_0IR^2}{2\\,(R^2+z^2)^{3/2}}\\). En \\(z=0\\) : \\(B_0=\\frac{\\mu_0I}{2R}\\). En \\(z=R\\sqrt3\\) : \\((R^2+3R^2)^{3/2}=8R^3\\), donc \\(B=\\frac{\\mu_0I}{16R}=\\frac{B_0}{8}\\).",
      "difficulty": 3,
      "tags": [
        "Biot-Savart",
        "spire",
        "champ sur l'axe"
      ],
      "formula": true
    }
  ],
  "ondes": [
    {
      "id": "phys_ondes_16",
      "question": "Un dispositif d'Young est éclairé simultanément par deux radiations de longueurs d'onde \\(\\lambda_1=500\\) nm et \\(\\lambda_2=600\\) nm. Hors de la frange centrale, la première coïncidence de deux franges brillantes a lieu pour l'ordre \\(p_1\\) de \\(\\lambda_1\\) et l'ordre \\(p_2\\) de \\(\\lambda_2\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(p_1=6\\)",
        "B) \\(p_2=5\\)",
        "C) \\(p_1=5\\)",
        "D) \\(p_2=6\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "La position de la frange brillante d'ordre \\(p\\) est \\(x=p\\,\\frac{\\lambda D}{a}\\). La coïncidence impose \\(p_1\\lambda_1=p_2\\lambda_2\\), soit \\(5p_1=6p_2\\). Les plus petits entiers non nuls sont \\(p_1=6\\) et \\(p_2=5\\).",
      "difficulty": 3,
      "tags": [
        "Young",
        "interférences",
        "coïncidence de franges"
      ],
      "formula": true
    },
    {
      "id": "phys_ondes_17",
      "question": "Dans un plasma, une onde électromagnétique vérifie la relation de dispersion \\(\\omega^2=\\omega_p^2+c^2k^2\\). Quelles propositions sont exactes ?",
      "options": [
        "A) \\(v_\\varphi\\cdot v_g=c^2\\)",
        "B) \\(v_g>c\\)",
        "C) Le milieu est non dispersif.",
        "D) \\(v_\\varphi>c\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        3
      ],
      "explanation": "\\(v_\\varphi=\\frac\\omega k=c\\sqrt{1+\\frac{\\omega_p^2}{c^2k^2}}>c\\). En dérivant \\(2\\omega\\,d\\omega=2c^2k\\,dk\\) : \\(v_g=\\frac{d\\omega}{dk}=\\frac{c^2k}{\\omega}<c\\). Le produit vaut \\(c^2\\). Pas de contradiction avec la relativité : l'énergie se propage à \\(v_g<c\\). Le milieu est dispersif (\\(v_\\varphi\\) dépend de \\(\\omega\\)).",
      "difficulty": 3,
      "tags": [
        "dispersion",
        "vitesse de phase",
        "vitesse de groupe"
      ],
      "formula": true
    }
  ],
  "fluides": [
    {
      "id": "phys_fl_16",
      "question": "Un glaçon flotte à la surface de l'eau liquide contenue dans un verre. Il fond complètement (pas d'échange de matière avec l'extérieur). Que devient le niveau de l'eau dans le verre ?",
      "options": [
        "A) Il monte.",
        "B) Il descend.",
        "C) Il monte puis redescend.",
        "D) Il dépend de la forme du glaçon.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        4
      ],
      "explanation": "À l'équilibre, la poussée d'Archimède compense le poids : le volume d'eau déplacé a la masse \\(m\\) du glaçon, soit le volume \\(\\frac m{\\rho_{\\text{eau}}}\\). L'eau de fonte, de masse \\(m\\), occupe exactement ce volume. Le niveau reste donc inchangé, réponse qui ne figure pas parmi les propositions A à D.",
      "difficulty": 3,
      "tags": [
        "Archimède",
        "flottaison",
        "conservation de la masse"
      ],
      "formula": true
    },
    {
      "id": "phys_fl_17",
      "question": "Une paroi verticale rectangulaire de largeur \\(L\\) retient une hauteur \\(H\\) d'eau (masse volumique \\(\\rho\\)). L'air est à la pression atmosphérique des deux côtés. Quelles propositions sont exactes ?",
      "options": [
        "A) La force de pression résultante vaut \\(F=\\frac12\\rho gLH^2\\).",
        "B) Cette force s'applique à \\(\\frac H3\\) du fond.",
        "C) Cette force s'applique à \\(\\frac H2\\) du fond.",
        "D) La force de pression résultante vaut \\(F=\\rho gLH^2\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "À la profondeur \\(z\\) la pression relative est \\(\\rho gz\\) : \\(F=\\int_0^H\\rho gz\\,L\\,dz=\\frac12\\rho gLH^2\\). Le moment par rapport au fond est \\(\\int_0^H\\rho gz\\,L\\,(H-z)\\,dz=\\frac16\\rho gLH^3\\), donc le bras de levier vaut \\(\\frac{H^3/6}{H^2/2}=\\frac H3\\) : la résultante passe aux deux tiers de la profondeur, c'est-à-dire à \\(\\frac H3\\) du fond.",
      "difficulty": 3,
      "tags": [
        "hydrostatique",
        "force sur une paroi",
        "centre de poussée"
      ],
      "formula": true
    }
  ],
  "quantite_mouvement": [
    {
      "id": "phys_qm_16",
      "question": "Une balle de masse \\(m\\) et de vitesse \\(v\\) se plante dans un bloc de masse \\(M\\) suspendu à un fil (choc mou très bref), puis l'ensemble s'élève d'une hauteur maximale \\(h\\). Quelles propositions sont exactes ?",
      "options": [
        "A) Juste après le choc, la vitesse vaut \\(V=\\frac{mv}{m+M}\\).",
        "B) \\(h=\\left(\\frac{m}{m+M}\\right)^2\\frac{v^2}{2g}\\)",
        "C) La fraction d'énergie cinétique perdue lors du choc vaut \\(\\frac{m}{m+M}\\).",
        "D) L'énergie mécanique se conserve pendant le choc.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Pendant le choc bref, la quantité de mouvement horizontale se conserve : \\(mv=(m+M)V\\). Ensuite l'énergie mécanique se conserve : \\(\\frac12(m+M)V^2=(m+M)gh\\), d'où \\(h=\\frac{V^2}{2g}\\). La fraction d'énergie cinétique perdue au choc vaut \\(1-\\frac{m}{m+M}=\\frac{M}{m+M}\\) (C est fausse), l'énergie mécanique n'étant pas conservée pendant le choc mou (D est fausse).",
      "difficulty": 3,
      "tags": [
        "choc mou",
        "conservation de la quantité de mouvement",
        "pendule balistique"
      ],
      "formula": true
    },
    {
      "id": "phys_qm_17",
      "question": "Une fusée, loin de tout corps, éjecte des gaz à la vitesse \\(u\\) constante par rapport à elle (équation de Tsiolkovski : \\(\\Delta v=u\\ln\\frac{m_i}{m_f}\\)). Quelles propositions sont exactes ?",
      "options": [
        "A) Pour \\(\\Delta v=2u\\), le rapport \\(\\frac{m_i}{m_f}\\) vaut \\(e^2\\).",
        "B) Pour \\(\\Delta v=2u\\), le rapport \\(\\frac{m_i}{m_f}\\) vaut \\(2\\).",
        "C) À rapport \\(\\frac{m_i}{m_f}\\) fixé, \\(\\Delta v\\) est proportionnel à \\(u\\).",
        "D) \\(\\Delta v\\) dépend du débit massique d'éjection.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "\\(m\\,dv=-u\\,dm\\) donne \\(\\Delta v=u\\ln\\frac{m_i}{m_f}\\), qui ne dépend ni du débit ni de la durée de la poussée. \\(\\Delta v=2u\\iff\\ln\\frac{m_i}{m_f}=2\\iff\\frac{m_i}{m_f}=e^2\\approx7{,}4\\), ce qui impose que plus de \\(86\\,\\%\\) de la masse initiale soit du carburant.",
      "difficulty": 3,
      "tags": [
        "Tsiolkovski",
        "fusée",
        "quantité de mouvement"
      ],
      "formula": true
    }
  ],
  "solides": [
    {
      "id": "phys_sol_16",
      "question": "Un cylindre plein homogène (masse \\(m\\), rayon \\(R\\), moment d'inertie \\(\\frac12mR^2\\)) roule sans glisser sur un plan incliné d'un angle \\(\\alpha\\) ; le coefficient de frottement est \\(\\mu\\). Quelles propositions sont exactes ?",
      "options": [
        "A) L'accélération du centre vaut \\(a=\\frac23g\\sin\\alpha\\).",
        "B) Le roulement sans glissement est possible si et seulement si \\(\\mu\\ge\\frac{\\tan\\alpha}{3}\\).",
        "C) L'accélération du centre vaut \\(a=g\\sin\\alpha\\).",
        "D) Le roulement sans glissement est possible si et seulement si \\(\\mu\\ge\\tan\\alpha\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "TRC : \\(ma=mg\\sin\\alpha-f\\). TMC en G : \\(\\frac12mR^2\\cdot\\frac aR=fR\\), soit \\(f=\\frac{ma}{2}\\). D'où \\(a=\\frac23g\\sin\\alpha\\) et \\(f=\\frac13mg\\sin\\alpha\\). La condition de non-glissement \\(f\\le\\mu N=\\mu mg\\cos\\alpha\\) donne \\(\\mu\\ge\\frac{\\tan\\alpha}{3}\\).",
      "difficulty": 3,
      "tags": [
        "roulement sans glissement",
        "TMC",
        "loi de Coulomb"
      ],
      "formula": true
    },
    {
      "id": "phys_sol_17",
      "question": "Soit un disque homogène de masse \\(m\\) et de rayon \\(R\\), dont le moment d'inertie par rapport à l'axe perpendiculaire passant par son centre vaut \\(\\frac12mR^2\\). Quelles propositions sont exactes ?",
      "options": [
        "A) Son moment d'inertie par rapport à un diamètre vaut \\(\\frac14mR^2\\).",
        "B) Son moment d'inertie par rapport à l'axe perpendiculaire au disque passant par un point du bord vaut \\(\\frac32mR^2\\).",
        "C) Son moment d'inertie par rapport à l'axe perpendiculaire au disque passant par un point du bord vaut \\(mR^2\\).",
        "D) Son moment d'inertie par rapport à un diamètre vaut \\(\\frac12mR^2\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Pour un solide plan, \\(J_z=J_x+J_y\\) (somme des moments par rapport à deux diamètres perpendiculaires). Par symétrie \\(J_x=J_y\\), donc \\(J_{\\text{diamètre}}=\\frac12J_z=\\frac14mR^2\\). Par le théorème de Huygens, pour l'axe perpendiculaire passant par le bord (distance \\(R\\) du centre) : \\(J=\\frac12mR^2+mR^2=\\frac32mR^2\\).",
      "difficulty": 3,
      "tags": [
        "moment d'inertie",
        "Huygens",
        "solide plan"
      ],
      "formula": true
    }
  ],
  "induction": [
    {
      "id": "phys_ind_16",
      "question": "Deux rails horizontaux parallèles, distants de \\(\\ell\\), sont reliés par une résistance \\(R\\) (rails et barre de résistance négligeable, auto-induction négligée) et baignent dans un champ \\(\\vec B\\) uniforme vertical. Une barre de masse \\(m\\), perpendiculaire aux rails, est lancée avec la vitesse \\(v_0\\), sans frottement mécanique. Quelles propositions sont exactes ?",
      "options": [
        "A) \\(v(t)=v_0e^{-t/\\tau}\\) avec \\(\\tau=\\frac{mR}{B^2\\ell^2}\\)",
        "B) La distance totale parcourue par la barre vaut \\(v_0\\tau\\).",
        "C) La barre s'arrête en un temps fini.",
        "D) \\(\\tau=mRB^2\\ell^2\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Force de Laplace : \\(m\\dot v=-\\frac{B^2\\ell^2}{R}v\\), donc \\(v=v_0e^{-t/\\tau}\\) avec \\(\\tau=\\frac{mR}{B^2\\ell^2}\\) : la barre ne s'arrête qu'asymptotiquement. La distance totale est \\(\\int_0^{\\infty}v_0e^{-t/\\tau}dt=v_0\\tau\\).",
      "difficulty": 3,
      "tags": [
        "rails de Laplace",
        "induction",
        "constante de temps"
      ],
      "formula": true
    },
    {
      "id": "phys_ind_17",
      "question": "Un cadre de \\(N\\) spires de surface \\(S\\) et de résistance \\(R\\) tourne à la vitesse angulaire constante \\(\\omega\\) autour d'un axe perpendiculaire à un champ \\(\\vec B\\) uniforme (auto-induction négligée). Quelles propositions sont exactes ?",
      "options": [
        "A) La force électromotrice a pour amplitude \\(NBS\\omega\\).",
        "B) La puissance mécanique moyenne à fournir vaut \\(\\frac{(NBS\\omega)^2}{2R}\\).",
        "C) La puissance mécanique moyenne à fournir vaut \\(\\frac{(NBS\\omega)^2}{R}\\).",
        "D) La force électromotrice a pour amplitude \\(NBS\\).",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "\\(\\Phi=NBS\\cos\\omega t\\) donc \\(e=NBS\\omega\\sin\\omega t\\). La puissance électrique moyenne dissipée par effet Joule vaut \\(\\langle\\frac{e^2}{R}\\rangle=\\frac{(NBS\\omega)^2}{2R}\\) (valeur moyenne de \\(\\sin^2\\) égale à \\(\\frac12\\)). Le régime étant établi, elle est fournie par l'opérateur : c'est la puissance mécanique moyenne.",
      "difficulty": 3,
      "tags": [
        "Faraday",
        "cadre tournant",
        "puissance moyenne"
      ],
      "formula": true
    }
  ],
  "thermo_bilans": [
    {
      "id": "phys_tb_16",
      "question": "Un fluide s'écoule lentement, en régime stationnaire, à travers un étranglement dans une conduite calorifugée sans pièce mobile (détente de Joule–Thomson). Quelles propositions sont exactes ?",
      "options": [
        "A) L'enthalpie massique se conserve.",
        "B) Pour un gaz parfait, la température est inchangée.",
        "C) Pour tout fluide, la température est inchangée.",
        "D) L'entropie massique se conserve.",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Le premier principe en écoulement stationnaire donne \\(\\Delta h+\\Delta e_c=w_u+q=0\\) ; avec l'énergie cinétique macroscopique négligeable, \\(h\\) se conserve. Pour un gaz parfait \\(h=h(T)\\) (seconde loi de Joule), donc \\(T\\) est inchangée. Pour un gaz réel, la température varie en général (effet Joule–Thomson). La transformation est irréversible (frottements visqueux) : \\(s\\) augmente.",
      "difficulty": 3,
      "tags": [
        "Joule-Thomson",
        "enthalpie",
        "premier principe industriel"
      ],
      "formula": true
    },
    {
      "id": "phys_tb_17",
      "question": "Deux masses égales \\(m\\) d'eau liquide (capacité thermique massique \\(c\\) constante) aux températures \\(T_1\\) et \\(T_2\\) sont mélangées dans un récipient calorifugé, sans travail. Quelles propositions sont exactes ?",
      "options": [
        "A) \\(T_f=\\frac{T_1+T_2}{2}\\)",
        "B) \\(\\Delta S=mc\\ln\\frac{T_f^2}{T_1T_2}\\ge0\\)",
        "C) \\(\\Delta S=0\\)",
        "D) \\(T_f=\\sqrt{T_1T_2}\\)",
        "E) Aucune de ces réponses"
      ],
      "correct": [
        0,
        1
      ],
      "explanation": "Premier principe (système isolé) : \\(mc(T_f-T_1)+mc(T_f-T_2)=0\\), donc \\(T_f=\\frac{T_1+T_2}2\\). L'entropie est une fonction d'état : \\(\\Delta S=mc\\ln\\frac{T_f}{T_1}+mc\\ln\\frac{T_f}{T_2}=mc\\ln\\frac{T_f^2}{T_1T_2}\\). L'inégalité arithmético-géométrique \\(\\left(\\frac{T_1+T_2}2\\right)^2\\ge T_1T_2\\) donne \\(\\Delta S\\ge0\\) avec égalité si \\(T_1=T_2\\) : \\(S_{\\text{créée}}=\\Delta S\\), mélange irréversible.",
      "difficulty": 3,
      "tags": [
        "mélange",
        "entropie créée",
        "inégalité arithmético-géométrique"
      ],
      "formula": true
    }
  ]
};
  var added = 0, skipped = 0;
  ["mathematiques", "physique"].forEach(function (subject) {
    window.SCIENCE_DATA[subject].chapters.forEach(function (chapter) {
      var extra = EXTRA[chapter.id];
      if (!extra) return;
      var known = {};
      chapter.questions.forEach(function (q) { known[q.id] = true; });
      extra.forEach(function (q) {
        if (known[q.id]) { skipped++; return; }
        chapter.questions.push(q);
        added++;
      });
    });
  });
  console.log("Extension niveau 3 : " + added + " questions ajoutées" + (skipped ? ", " + skipped + " ignorées (déjà présentes)" : "") + ".");
})();
