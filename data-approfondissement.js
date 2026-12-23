// Compléments de cours et problèmes originaux PCSI / MPSI.
(function () {
  function chapter(subject, id) {
    const result = window.SCIENCE_DATA[subject].chapters.find(c => c.id === id);
    if (!result) throw Error('Chapitre absent : ' + id);
    return result;
  }
  function course(subject, id, html) {
    chapter(subject, id).theory += '<section class="course-complement">' + html + '</section>';
  }
  function problem(subject, id, key, context, rows) {
    const target = chapter(subject, id);
    rows.forEach(([question, options, correct, explanation], i) => {
      // Mélange reproductible des propositions A à D. E reste « aucune ».
      const order = [0,1,2,3];
      let seed = [...key + i].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 17);
      for (let j = 3; j > 0; j--) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const k = Math.floor((seed / 4294967296) * (j + 1));
        [order[j], order[k]] = [order[k], order[j]];
      }
      order.push(4);
      target.questions.push({
        id: 'approfondissement_' + key + '_' + (i + 1),
        question: context + ' ' + question,
        options: order.map((old, j) => String.fromCharCode(65 + j) + ') ' + options[old]),
        correct: correct.map(old => order.indexOf(old)).sort((a,b) => a-b),
        explanation, difficulty: 3, synthesis: true,
        examGroup: 'approfondissement_' + key,
        skills: target.questions[0].skills || []
      });
    });
  }
  course('mathematiques', 'matrices',
    '<h3>Systèmes avec paramètre</h3><p>Une réduction de Gauss doit distinguer les valeurs qui annulent un pivot. Pour un système \\(AX=B\\), une ligne nulle dans la partie gauche et non nulle dans le second membre rend le système incompatible. Sinon, le nombre de paramètres libres est le nombre d’inconnues moins le rang.</p><p>Pour une matrice carrée, \\(\\det A \\neq 0\\) assure une solution unique pour tout second membre. Quand \\(\\det A = 0\\), il faut examiner la compatibilité avec \\(B\\).</p>');
  course('mathematiques', 'integration',
    '<h3>Suites définies par une intégrale</h3><p>Pour \\(I_n = \\int_0^1 \\frac{x^n}{1+x}\\,dx\\), \\(n \\ge 0\\), on a \\(I_n + I_{n-1} = \\frac{1}{n}\\) pour \\(n \\ge 1\\). L’identité \\(\\frac{1}{1+x} = \\frac{1}{2} + \\frac{1-x}{2(1+x)}\\) donne \\(0 \\le I_n - \\frac{1}{2(n+1)} \\le \\frac{1}{2(n+1)(n+2)}\\). On en déduit \\(nI_n \\to \\frac{1}{2}\\).</p><p>Cette méthode combine une identité algébrique, une intégration et un encadrement du reste.</p>');
  course('mathematiques', 'calcul_trigo',
    '<h3>Sommes à indices liés</h3><p>Dans une somme double finie, décrire les couples d’indices avant de changer l’ordre. Par exemple, \\(\\sum_{k=1}^n \\sum_{j=1}^k a_j = \\sum_{j=1}^n (n-j+1)a_j\\). Pour \\(a_j = j\\), cette somme vaut \\(\\frac{n(n+1)(n+2)}{6}\\).</p><p>Une somme télescopique \\(\\sum_{k=1}^n (b_{k+1}-b_k)\\) vaut \\(b_{n+1}-b_1\\). Vérifier les bornes après tout changement d’indice.</p>');
  course('mathematiques', 'logique_ensembles',
    '<h3>Division euclidienne et divisibilité</h3><p>Pour \\(a\\) entier et \\(b\\) entier strictement positif, il existe un unique couple \\((q,r)\\) tel que \\(a=bq+r\\) et \\(0 \\le r \\lt b\\). Un entier \\(d\\) divise \\(a\\) si \\(a=dk\\) pour un entier \\(k\\). Le PGCD de \\(a\\) et \\(b\\), non tous deux nuls, est le plus grand de leurs diviseurs communs positifs.</p><p>L’algorithme d’Euclide utilise \\(\\operatorname{pgcd}(a,b)=\\operatorname{pgcd}(b,r)\\) lorsque \\(a=bq+r\\). Le dernier reste non nul donne le PGCD. La décomposition d’un entier positif en facteurs premiers est unique à l’ordre près. Pour \\(a,b\\) positifs, \\(\\operatorname{pgcd}(a,b)\\operatorname{ppcm}(a,b)=ab\\).</p><h3>Application guidée</h3><p>\\(252=198+54\\), \\(198=3\\times 54+36\\), \\(54=36+18\\), \\(36=2\\times 18\\). Ainsi \\(\\operatorname{pgcd}(252,198)=18\\) et \\(\\operatorname{ppcm}=2772\\). En remontant les divisions, \\(18=4\\times 252-5\\times 198\\).</p>');
  course('physique', 'optique',
    '<h3>Fibre à saut d’indice</h3><p>Dans une fibre droite de cœur d’indice \\(n_1\\) et de gaine \\(n_2 \\lt n_1\\), un rayon méridien est guidé par réflexion totale si son angle d’incidence sur la paroi dépasse \\(\\arcsin(n_2/n_1)\\). Pour une entrée dans l’axe depuis un milieu d’indice \\(n_0\\), la condition limite est \\(n_0\\sin\\theta_{\\max}=\\sqrt{n_1^2-n_2^2}\\), lorsque cette racine ne dépasse pas \\(n_0\\).</p><p>Dans le modèle géométrique sans dispersion matérielle, un rayon incliné d’un angle \\(r\\) dans le cœur parcourt \\(\\frac{L}{\\cos r}\\) pour une longueur axiale \\(L\\). Les trajets différents expliquent la dispersion intermodale.</p><h3>Profondeur de champ</h3><p>Un capteur fixe est net pour une distance objet donnée. Si l’objet se déplace, le cône de rayons coupe le capteur en une tache. Fermer le diaphragme réduit cette tache dans le modèle géométrique. La diffraction limite le bénéfice d’une ouverture très petite.</p>');
  course('physique', 'circuits_avances',
    '<h3>Filtrer un signal périodique</h3><p>Pour un système linéaire invariant stable, chaque composante sinusoïdale de pulsation \\(\\omega\\) est multipliée en amplitude par \\(|H(j\\omega)|\\) et déphasée de \\(\\arg H(j\\omega)\\). La superposition donne le signal de sortie en régime établi.</p><p>Pour un passe-bas RC, \\(H=\\frac{1}{1+j\\omega RC}\\). Une entrée \\(\\cos(\\omega t)+\\cos(3\\omega t)\\) donne des amplitudes respectives \\(\\frac{1}{\\sqrt{1+x^2}}\\) et \\(\\frac{1}{\\sqrt{1+9x^2}}\\), avec \\(x=\\omega RC\\). L’apparition de fréquences absentes de l’entrée peut révéler une non-linéarité.</p>');
  course('physique', 'chimie_transformations',
    '<h3>Équilibre dans un mélange gazeux</h3><p>Pour \\(\\mathrm{A(g)}+\\mathrm{B(g)}\\rightleftharpoons\\mathrm{C(g)}\\), dans un mélange idéal, \\(a_i=\\frac{p_i}{p^\\circ}\\) et \\(Q=\\frac{a(\\mathrm{C})}{a(\\mathrm{A})a(\\mathrm{B})}\\). À température fixée, \\(Q \\lt K\\) favorise le sens direct. Pour un volume imposé, \\(p_i=\\frac{n_i RT}{V}\\). La compression d’un mélange à l’équilibre favorise ici le sens qui réduit le nombre de moles gazeuses.</p><h3>Cinétique et température</h3><p>Pour une loi d’ordre 1 en \\(\\mathrm{A}\\) à volume constant, \\(-\\frac{d[\\mathrm{A}]}{dt}=k[\\mathrm{A}]\\), donc \\([\\mathrm{A}](t)=[\\mathrm{A}]_0 e^{-kt}\\) et \\(t_{1/2}=\\frac{\\ln 2}{k}\\). Pour une loi d’Arrhenius \\(k=Ae^{-E_a/(RT)}\\), \\(\\ln\\!\\left(\\frac{k_2}{k_1}\\right)=\\frac{E_a}{R}\\left(\\frac{1}{T_1}-\\frac{1}{T_2}\\right)\\). Les températures sont en kelvins.</p>');
  course('physique', 'thermodynamique',
    '<h3>Du microscopique au macroscopique</h3><p>Pour un gaz parfait monoatomique à l’équilibre, l’énergie cinétique moyenne de translation d’une particule est \\(\\frac{3}{2}k_B T\\). Avec \\(n\\) moles, \\(U=\\frac{3}{2}nRT\\) à une constante de référence près. La vitesse quadratique moyenne est \\(\\sqrt{\\frac{3RT}{M}}\\), avec \\(M\\) en \\(\\mathrm{kg\\cdot mol^{-1}}\\).</p><p>Une grandeur extensive est proportionnelle à la quantité de matière à état intensif fixé, comme \\(U\\) ou \\(V\\). La température et la pression sont intensives. Le libre parcours moyen est la distance moyenne entre deux collisions. Le modèle continu suppose une échelle d’observation grande devant ce parcours.</p><h3>Limites du gaz parfait</h3><p>Le facteur de compressibilité \\(Z=\\frac{PV}{nRT}\\) vaut \\(1\\) pour un gaz parfait. Pour un gaz réel, comparer \\(Z\\) à \\(1\\) à température fixée permet de repérer les écarts. Aux faibles densités, le modèle idéal devient généralement pertinent.</p>');
  course('physique', 'chimie_aqueuse',
    '<h3>Électrons de valence et géométrie</h3><p>Pour les éléments des blocs s et p, la colonne du tableau périodique permet de déterminer les électrons de valence. Dans un schéma de Lewis, compter les électrons de valence, ajouter un électron par charge négative et en retirer par charge positive. Vérifier les charges formelles et le duet de \\(\\mathrm{H}\\) ou l’octet usuel.</p><p>Dans le modèle de répulsion des domaines électroniques, une liaison multiple compte comme un domaine. \\(\\mathrm{NH_3}\\) possède trois liaisons et un doublet non liant autour de \\(\\mathrm{N}\\), d’où une géométrie pyramidale. \\(\\mathrm{BF_3}\\) est un exemple de déficit à l’octet autour de \\(\\mathrm{B}\\). La polarité globale dépend de la somme vectorielle des moments de liaison.</p>');
  course('physique', 'ondes',
    '<h3>Retard et déphasage</h3><p>Pour une onde non dispersive se propageant vers \\(+x\\) à célérité \\(c\\), \\(s(x,t)=s\\!\\left(0,t-\\frac{x}{c}\\right)\\). Une sinusoïde de pulsation \\(\\omega\\) subit entre \\(x_1\\) et \\(x_2\\) un retard \\(\\frac{x_2-x_1}{c}\\) et un déphasage \\(-\\frac{\\omega(x_2-x_1)}{c}\\) à temps fixé, modulo \\(2\\pi\\).</p><p>Pour deux sources cohérentes initialement en phase, la différence de phase au point d’observation est \\(\\frac{2\\pi\\delta}{\\lambda}\\) modulo \\(2\\pi\\), au signe près selon la convention. En cas de dispersion, la vitesse de phase dépend de la fréquence.</p>');
  problem('mathematiques', 'matrices', 'parametre',
    'On considère la matrice réelle A(t) de taille 3 dont les termes diagonaux valent 1 et les autres t. On note b=(1,1,1)ᵀ.', [
    ['Quelle expression donne det A(t) ?', ['(1−t)²(1+2t)','(1−t)(1+2t)²','1−t³','(1+t)³','Aucune de ces réponses'], [0], 'A agit par 1+2t sur b et par 1−t sur le plan de somme nulle.'],
    ['Pour t=1, quelles affirmations sont exactes ?', ['Le rang vaut 1','Le noyau est le plan de somme nulle','Le rang vaut 2','A est inversible','Aucune de ces réponses'], [0,1], 'A est la matrice dont tous les coefficients valent 1.'],
    ['Pour t=−1/2, le système AX=b est', ['compatible avec une unique solution','incompatible','compatible avec deux solutions','compatible avec une infinité de solutions','Aucune de ces réponses'], [1], 'L’image est le plan de somme nulle, qui ne contient pas b.'],
    ['Pour t>0 différent de 1, quelle est la solution de AX=b ?', ['b/(1−t)','b/(1+2t)','(1+2t)b','b/(1+t)','Aucune de ces réponses'], [1], 'Ab=(1+2t)b et A est inversible.']
  ]);
  problem('mathematiques', 'integration', 'integrale_parametre',
    'Pour n ≥ 0, on pose Iₙ=∫₀¹ xⁿ/(1+x) dx.', [
    ['Pour n ≥ 1, quelle relation est exacte ?', ['Iₙ+Iₙ₋₁=1/n','Iₙ−Iₙ₋₁=1/n','Iₙ+Iₙ₋₁=1/(n+1)','Iₙ=Iₙ₋₁/n','Aucune de ces réponses'], [0], 'Les intégrandes s’additionnent en xⁿ⁻¹.'],
    ['Quelle borne est valable pour tout n ≥ 0 ?', ['Iₙ ≤ 1/[2(n+1)]','0 ≤ Iₙ−1/[2(n+1)] ≤ 1/[2(n+1)(n+2)]','Iₙ ≥ 1/(n+1)','Iₙ ≤ 0','Aucune de ces réponses'], [1], 'La différence des intégrandes vaut xⁿ(1−x)/(2(1+x)), comprise entre 0 et xⁿ(1−x)/2.'],
    ['Quelle est la limite de nIₙ ?', ['0','1/2','1','+∞','Aucune de ces réponses'], [1], 'Multiplier les deux bornes précédentes par n puis appliquer le théorème des gendarmes.'],
    ['Quelle est la limite de n²(Iₙ−1/[2(n+1)]) ?', ['1/4','1/2','1','+∞','Aucune de ces réponses'], [0], 'La limite vaut 1/4. En effet, remplacer 1/(1+x) par 1/2 dans le reste introduit une erreur majorée par ∫₀¹ xⁿ(1−x)²/4 dx, d’ordre n⁻³.']
  ]);
  problem('physique', 'optique', 'fibre',
    'Une fibre droite à saut d’indice a un cœur n₁=3/2 et une gaine n₂=√2. Elle est éclairée depuis l’air d’indice 1. On considère les rayons méridiens et on néglige la dispersion matérielle.', [
    ['Quel est le sinus de l’angle d’acceptance maximal dans l’air ?', ['1/2','1/3','√2/3','√5/2','Aucune de ces réponses'], [0], 'La condition limite donne sin θmax=√(n₁²−n₂²)=1/2.'],
    ['Pour une entrée sous 30°, quel est le sinus de l’angle r avec l’axe dans le cœur ?', ['1/2','1/3','2/3','√3/2','Aucune de ces réponses'], [1], 'Snell-Descartes à l’entrée donne sin 30°=n₁ sin r.'],
    ['Pour une longueur axiale L, quel est le temps de parcours de ce rayon dans le cœur ?', ['n₁L/c','(3/2)L/(c√2)','(9/4)L/(c√2)','L/c','Aucune de ces réponses'], [2], 'cos r=2√2/3, donc t=n₁L/(c cos r)=9L/(4√2c).'],
    ['Quelle est la différence de temps avec le rayon axial ?', ['(9/(4√2)−3/2)L/c','(3/2−9/(4√2))L/c','L/(2c)','0','Aucune de ces réponses'], [0], 'Le rayon incliné parcourt une distance supérieure à L. Le temps axial vaut 3L/(2c).']
  ]);
  problem('physique', 'chimie_transformations', 'equilibre_gaz',
    'À température constante, A(g)+B(g) ⇌ C(g) est un équilibre de gaz parfaits de constante K=2. Initialement n(A)=n(B)=1 mol, n(C)=0 et Vc°=1 mol, où c°=p°/(RT).', [
    ['En notant x=ξ/(1 mol), quelle expression donne Q ?', ['x/(1−x)²','(1−x)²/x','x²/(1−x)','x/(1−x)','Aucune de ces réponses'], [0], 'Les activités sont nᵢ/(Vc°), d’où Q=x/(1−x)².'],
    ['Quelle valeur de x correspond à l’équilibre ?', ['1/4','1/2','2/3','1','Aucune de ces réponses'], [1], 'Résoudre x/(1−x)²=2 donne x=1/2 ou x=2. Seule la première valeur est admissible.'],
    ['On divise le volume par deux à partir de cet équilibre. Juste après, avant réaction, Q vaut', ['1','2','4','8','Aucune de ces réponses'], [0], 'À quantités fixées, les activités doublent. Le quotient est divisé par deux.'],
    ['Au nouvel équilibre, quelle est la valeur de x ?', ['(9−√17)/8','(9+√17)/8','1/2','3/4','Aucune de ces réponses'], [0], 'Avec Vc°=0,5 mol, Q=0,5x/(1−x)². Q=2 donne 4x²−9x+4=0. La racine supérieure à 1 est exclue.']
  ]);
  problem('physique', 'chimie_transformations', 'arrhenius',
    'Une réaction d’ordre 1 suit la loi d’Arrhenius. À 300 K, son temps de demi-réaction est 10 s. À 320 K, sa constante cinétique est deux fois plus grande. On suppose le facteur préexponentiel constant.', [
    ['Quelle est la constante cinétique à 300 K ?', ['ln 2/10 s⁻¹','10 ln 2 s⁻¹','1/10 s⁻¹','2/10 s⁻¹','Aucune de ces réponses'], [0], 'Pour un ordre 1, t½=ln 2/k.'],
    ['Quelle est la fraction de réactif restant après 20 s à 320 K ?', ['1/2','1/4','1/8','1/16','Aucune de ces réponses'], [3], 'Le temps de demi-réaction vaut 5 s. Quatre demi-temps donnent (1/2)⁴=1/16.'],
    ['Quelle expression donne Eₐ/R en kelvins ?', ['4800 ln 2','620 ln 2','ln 2/20','4800/ln 2','Aucune de ces réponses'], [0], 'Eₐ/R=ln 2/(1/300−1/320)=4800 ln 2 K.'],
    ['Si la température augmente encore, avec Eₐ positif, le temps de demi-réaction', ['augmente','diminue','reste constant','devient négatif','Aucune de ces réponses'], [1], 'k augmente avec T et t½=ln 2/k diminue.']
  ]);
  problem('mathematiques', 'suites', 'homographie',
    'On pose u₀=2 et uₙ₊₁=(3uₙ+2)/(uₙ+3). On cherche la limite et la vitesse de convergence.', [
    ['Quelle propriété est vraie pour tout n ?', ['uₙ>√2','uₙ<−√2','uₙ₊₁>uₙ','uₙ=2+n','Aucune de ces réponses'], [0], 'Si u>√2, alors (3u+2)/(u+3)−√2=(3−√2)(u−√2)/(u+3)>0.'],
    ['Pour vₙ=(uₙ−√2)/(uₙ+√2), quelle relation est exacte ?', ['vₙ₊₁=vₙ/2','vₙ₊₁=[(3−√2)/(3+√2)]vₙ','vₙ₊₁=[(3+√2)/(3−√2)]vₙ','vₙ₊₁=vₙ²','Aucune de ces réponses'], [1], 'Soustraire et additionner √2 à la relation donne le quotient annoncé.'],
    ['En notant q=(3−√2)/(3+√2), quelle est la limite de uₙ ?', ['−√2','0','√2','3','Aucune de ces réponses'], [2], 'vₙ=qⁿv₀ tend vers 0. Résoudre v=(u−√2)/(u+√2) donne u=√2(1+v)/(1−v).'],
    ['Quelle est la limite de (uₙ−√2)^(1/n) ?', ['0','q','1','1/q','Aucune de ces réponses'], [1], 'uₙ−√2=2√2 qⁿv₀/(1−qⁿv₀). La racine n-ième du facteur positif restant tend vers 1.']
  ]);
  problem('physique', 'thermo_bilans', 'compression',
    'Une mole de gaz parfait monoatomique, initialement à P₁,V₁,T₁, subit une compression adiabatique irréversible sous une pression extérieure constante 2P₁. L’état final est à l’équilibre mécanique. Seul le travail de pression intervient. On compte positivement les échanges reçus.', [
    ['Quelle relation exprime le premier principe ?', ['ΔU=−2P₁(V₂−V₁)','ΔU=−P₁(V₂−V₁)','ΔU=0','ΔU=nRT₁ ln(V₂/V₁)','Aucune de ces réponses'], [0], 'Q=0 et W=−Pext(V₂−V₁).'],
    ['Quel est le rapport T₂/T₁ ?', ['2^(2/5)','7/5','2','5/7','Aucune de ces réponses'], [1], 'Avec Cᵥ,ₘ=3R/2 et P₂V₂=RT₂, le bilan donne (3/2)(T₂−T₁)=2T₁−T₂.'],
    ['Quel est le rapport V₂/V₁ ?', ['1/2','7/10','5/7','2^(−3/5)','Aucune de ces réponses'], [1], 'P₂=2P₁, donc V₂/V₁=(T₂/T₁)/2.'],
    ['Quelle expression donne l’entropie créée ?', ['0','R[(3/2)ln(7/5)+ln(7/10)]','R ln 2','−R ln(7/10)','Aucune de ces réponses'], [1], 'La transformation est adiabatique. L’entropie créée vaut ΔS=R[(3/2)ln(T₂/T₁)+ln(V₂/V₁)] > 0.']
  ]);
  problem('physique', 'circuits_avances', 'spectre',
    'Un passe-bas RC idéal de gain statique 1 a pour sortie la tension du condensateur. En régime établi, l’entrée est e(t)=E cos(ωt)+E cos(3ωt), avec ωRC=1 et E>0.', [
    ['Quelle est l’amplitude de la composante de sortie à ω ?', ['E/√2','E/2','E/√10','E','Aucune de ces réponses'], [0], 'Le module de H(jω) vaut 1/√(1+(ωRC)²).'],
    ['Quelle est la phase de la composante à 3ω par rapport à son entrée ?', ['arctan 3','−arctan 3','−π/4','−3π/4','Aucune de ces réponses'], [1], 'L’argument de 1/(1+3j) vaut −arctan 3.'],
    ['Quel est le rapport de l’amplitude à 3ω sur celle à ω ?', ['1/√5','1/5','√5','1/3','Aucune de ces réponses'], [0], 'Le rapport vaut (E/√10)/(E/√2)=1/√5.'],
    ['Quelle est la valeur du rapport des valeurs efficaces sortie/entrée ?', ['√(3/10)','3/10','1/√2','1/√5','Aucune de ces réponses'], [0], 'Les composantes sont orthogonales sur une période. Les moyennes des carrés valent E² en entrée et (E²/2)(1/2+1/10)=3E²/10 en sortie.']
  ]);
  problem('physique', 'solides', 'tige_ressort',
    'Une tige homogène de masse m et de longueur L pivote sans frottement autour de son extrémité supérieure, dans un plan vertical. Un ressort horizontal de raideur k, fixé à la partie basse, est détendu lorsque la tige est verticale. Son autre extrémité est guidée horizontalement et son allongement vaut L sin θ, où θ est l’angle à la verticale descendante. On étudie les petites oscillations autour de θ=0.', [
    ['Quel est le moment d’inertie autour du pivot ?', ['mL²/2','mL²/3','mL²/12','mL²','Aucune de ces réponses'], [1], 'Le théorème de Huygens donne mL²/12+m(L/2)²=mL²/3.'],
    ['Au second ordre, quelle est l’énergie potentielle relative à θ=0 ?', ['(mgL/4+kL²/2)θ²','(mgL/2+kL²/2)θ²','(mgL/4+kL²)θ²','(mgL/2+kL²)θ²','Aucune de ces réponses'], [0], 'L’énergie vaut mg(L/2)(1−cos θ)+kL²sin²θ/2. Développer à l’ordre 2.'],
    ['Quelle est la pulsation propre non amortie ?', ['√(g/L+k/m)','√(3g/(2L)+3k/m)','√(3g/L+3k/m)','√(2g/L+k/m)','Aucune de ces réponses'], [1], 'L’équation linéarisée est (mL²/3)θ″+(mgL/2+kL²)θ=0.'],
    ['La tige est lâchée sans vitesse à θ₀. À θ=θ₀/2, quelle fraction de l’énergie totale est cinétique dans le modèle linéarisé ?', ['1/4','1/2','3/4','1','Aucune de ces réponses'], [2], 'L’énergie potentielle est proportionnelle à θ², donc vaut un quart de l’énergie initiale.'],
    ['Quelle est la norme de la vitesse maximale de l’extrémité basse ?', ['Lω₀|θ₀|','Lω₀θ₀²','L|θ₀|/ω₀','Lω₀/|θ₀|','Aucune de ces réponses'], [0], 'Le mouvement est θ=θ₀ cos(ω₀t), et la vitesse de l’extrémité a pour norme L|θ′|.'],
    ['On ajoute un couple visqueux −bθ′. Quelle valeur de b correspond au régime critique ?', ['2√((mL²/3)(mgL/2+kL²))','√((mL²/3)(mgL/2+kL²))','2(mL²/3)ω₀²','(mL²/3)ω₀','Aucune de ces réponses'], [0], 'Pour Jθ″+bθ′+Kθ=0, le discriminant s’annule si b=2√(JK).']
  ]);
  problem('physique', 'circuits_avances', 'rlc_force',
    'Un circuit RLC série idéal de résistance R>0, inductance L et capacité C reçoit u(t)=U cos(ωt), avec U>0. On étudie le régime sinusoïdal établi avec ω>0 et Q>1. On note ω₀=1/√(LC), Q=Lω₀/R et x=ω/ω₀.', [
    ['Quelle expression donne l’impédance du circuit ?', ['R+j(Lω−1/(Cω))','R+j(Lω+1/(Cω))','R−jLω','R+1/(Cω)','Aucune de ces réponses'], [0], 'Les impédances en série s’additionnent.'],
    ['Quelle expression donne l’amplitude du courant ?', ['(U/R)/√(1+Q²(x−1/x)²)','(U/R)/√(1+(x−1/x)²/Q²)','(U/R)Qx','(U/R)/(1+Qx)','Aucune de ces réponses'], [0], 'La réactance vaut Lω₀(x−1/x)=RQ(x−1/x).'],
    ['À ω=ω₀, quelle est l’amplitude de la tension du condensateur ?', ['U/Q','QU','U','Q²U','Aucune de ces réponses'], [1], 'Le courant a pour amplitude U/R et |ZC|=1/(Cω₀)=RQ.'],
    ['Si x=2 et Q=2, quelle est l’amplitude du courant rapportée à U/R ?', ['1/√10','1/√5','1/2','2/√10','Aucune de ces réponses'], [0], 'Q(x−1/x)=2(2−1/2)=3, d’où 1/√(1+9).'],
    ['À cette même pulsation, le courant est', ['en avance sur la tension','en retard sur la tension','en phase avec la tension','en opposition de phase','Aucune de ces réponses'], [1], 'La réactance est positive pour x>1. Le circuit est inductif.'],
    ['À cette même pulsation, la puissance moyenne dissipée dans R vaut', ['U²/(20R)','U²/(10R)','U²/(2R)','U²/(5R)','Aucune de ces réponses'], [0], 'L’amplitude est U/(R√10), donc P=R Imax²/2=U²/(20R).']
  ]);
  problem('physique', 'optique', 'lunette',
    'Une lunette de Galilée comporte une lentille convergente L₁ de focale image 20 cm et une lentille divergente L₂ de focale image −10 cm. Les lentilles sont minces, dans l’air et en conditions de Gauss. Un objet est à l’infini, dans une direction voisine de l’axe.', [
    ['Quelle séparation donne une lunette afocale ?', ['10 cm','20 cm','30 cm','−10 cm','Aucune de ces réponses'], [0], 'Le foyer image de L₁ doit coïncider avec le foyer objet de L₂. La séparation vaut f₁′+f₂′=10 cm.'],
    ['À ce réglage, où se forme l’image intermédiaire par L₁ ?', ['Au centre de L₂','10 cm après L₂','20 cm après L₂','À l’infini','Aucune de ces réponses'], [1], 'L’image intermédiaire se situe à 20 cm de L₁, donc à 10 cm après L₂.'],
    ['Pour un objet très éloigné vu sous un petit angle, quel est le grossissement angulaire algébrique ?', ['−2','+2','+1/2','−1/2','Aucune de ces réponses'], [1], 'Pour une lunette afocale, G=−f₁′/f₂′=+2.'],
    ['On porte la séparation à 12 cm. Quelle est la distance algébrique O₂A′ de l’image finale axiale ?', ['−40 cm','+40 cm','+8 cm','−8 cm','Aucune de ces réponses'], [1], 'L’objet pour L₂ est virtuel à +8 cm. Ainsi 1/O₂A′=1/f₂′+1/O₂A=−1/10+1/8=1/40 cm⁻¹.'],
    ['À cette nouvelle séparation, l’image finale axiale est', ['réelle à droite de L₂','virtuelle à gauche de L₂','à l’infini','virtuelle à droite de L₂','Aucune de ces réponses'], [0], 'Une distance image positive correspond ici à une image réelle après L₂.'],
    ['Quel déplacement de L₂ depuis le réglage à 12 cm rétablit l’afocalité ?', ['+2 cm','−2 cm','−10 cm','+10 cm','Aucune de ces réponses'], [1], 'La séparation doit revenir à 10 cm.']
  ]);
  problem('mathematiques', 'polynomes', 'reste_complexe',
    'Pour n ≥ 1, on divise Pₙ(X)=(1+X)ⁿ par X²+1 dans R[X]. Le reste s’écrit Rₙ(X)=aₙX+bₙ.', [
    ['Quelle égalité est valable pour tout n et permet de déterminer aₙ et bₙ ?', ['bₙ+iaₙ=(1+i)ⁿ','aₙ+ibₙ=(1+i)ⁿ','aₙ+bₙ=2ⁿ','bₙ−aₙ=0 pour tout n','Aucune de ces réponses'], [0], 'Évaluer Pₙ=(X²+1)Qₙ+Rₙ en i donne Rₙ(i)=Pₙ(i).'],
    ['Quelle expression donne aₙ ?', ['2^(n/2) sin(nπ/4)','2^(n/2) cos(nπ/4)','n sin(π/4)','2ⁿ sin(nπ/2)','Aucune de ces réponses'], [0], '1+i=√2 exp(iπ/4), et aₙ est la partie imaginaire.'],
    ['Pour n=6, le reste vaut', ['−8X','8X','−8','8','Aucune de ces réponses'], [0], '(1+i)⁶=8 exp(3iπ/2)=−8i.'],
    ['Pour n multiple de 4, quelles affirmations sont exactes ?', ['aₙ=0','Rₙ est constant','bₙ=0','Pₙ est divisible par X²+1','Aucune de ces réponses'], [0,1], 'sin(nπ/4)=0. Le reste est non nul car (1+i)ⁿ≠0.'],
    ['Pour n ≡ 2 modulo 4, quelle propriété est exacte ?', ['bₙ=0','aₙ=0','Rₙ=1','Pₙ est divisible par X²+1','Aucune de ces réponses'], [0], 'cos(nπ/4)=0 dans ce cas.'],
    ['Quelle relation vérifie Rₙ₊₁ ?', ['Rₙ₊₁=(aₙ+bₙ)X+(bₙ−aₙ)','Rₙ₊₁=(aₙ−bₙ)X+(aₙ+bₙ)','Rₙ₊₁=(aₙ+bₙ)X²','Rₙ₊₁=Rₙ+1','Aucune de ces réponses'], [0], 'Multiplier aₙX+bₙ par 1+X et remplacer X² par −1 modulo X²+1.']
  ]);
  problem('mathematiques', 'integration', 'integrale_exponentielle',
    'Pour n ≥ 0, on pose Jₙ=∫₀¹ xⁿ e^(−x) dx. On étudie la relation de récurrence et le comportement asymptotique.', [
    ['Quelle est la valeur de J₀ ?', ['1−1/e','1/e','e−1','1','Aucune de ces réponses'], [0], 'Une primitive de e^(−x) est −e^(−x).'],
    ['Pour n≥1, quelle relation est exacte ?', ['Jₙ=nJₙ₋₁−1/e','Jₙ=nJₙ₋₁+1/e','Jₙ=Jₙ₋₁/n','Jₙ=1/e−nJₙ₋₁','Aucune de ces réponses'], [0], 'Une intégration par parties donne le terme de bord −1/e.'],
    ['Quelle est la valeur de J₂ ?', ['2−5/e','2−3/e','1−2/e','2/e','Aucune de ces réponses'], [0], 'J₁=1−2/e et J₂=2J₁−1/e=2−5/e.'],
    ['Quel encadrement est valable pour tout n ?', ['1/[e(n+1)] ≤ Jₙ ≤ 1/(n+1)','Jₙ ≤ 1/[e(n+1)]','Jₙ ≥ 1/(n+1)','Jₙ ≤ 0','Aucune de ces réponses'], [0], 'Sur [0,1], 1/e ≤ e^(−x) ≤ 1.'],
    ['Quelle est la limite de nJₙ ?', ['0','1/e','1','e','Aucune de ces réponses'], [1], 'Écrire e^(−x)=1/e+O(1−x) sur [0,1]. Le reste intégré est O(n⁻²), car ∫₀¹ xⁿ(1−x) dx=1/[(n+1)(n+2)].'],
    ['Quelle est la limite de n²[Jₙ−1/(e(n+1))] ?', ['0','1/e','2/e','1','Aucune de ces réponses'], [1], 'Au voisinage de 1, e^(−x)=e⁻¹[1+(1−x)]+O((1−x)²). Le terme linéaire contribue 1/[e(n+1)(n+2)] et le reste est O(n⁻³).']
  ]);
  problem('mathematiques', 'logique_ensembles', 'euclide',
    'On considère les entiers 252 et 198. On utilise les divisions euclidiennes et la divisibilité.', [
    ['Quel est leur PGCD ?', ['6','9','18','36','Aucune de ces réponses'], [2], 'Les restes successifs sont 54, 36, 18 puis 0.'],
    ['Quel est leur PPCM ?', ['450','1386','2772','49896','Aucune de ces réponses'], [2], 'Le PPCM vaut 252×198/18=2772.'],
    ['Quelle identité est exacte ?', ['18=4×252−5×198','18=5×252−4×198','18=252−198','18=2×198−252','Aucune de ces réponses'], [0], 'Remonter les divisions donne 18=54−36=4×54−198=4×252−5×198.'],
    ['Pour l’équation 252x+198y=90, quel couple entier est solution ?', ['(20,−25)','(−20,25)','(5,−5)','(1,1)','Aucune de ces réponses'], [0], 'Multiplier l’identité précédente par 5 donne 90=20×252−25×198.'],
    ['Toutes les solutions entières de 252x+198y=90 sont, pour k entier', ['(20+11k,−25−14k)','(20+14k,−25−11k)','(20+18k,−25−18k)','(20+k,−25−k)','Aucune de ces réponses'], [0], 'Après division par 18, l’équation est 14x+11y=5. Les solutions homogènes sont (11k,−14k).'],
    ['Combien de solutions en entiers x,y ≥ 0 l’équation 252x+198y=2772 admet-elle ?', ['0','1','2','3','Aucune de ces réponses'], [2], 'L’équation devient 14x+11y=154. Modulo 11, x est multiple de 11. Les seules possibilités sont (0,14) et (11,0).']
  ]);
  course('physique', 'chimie_aqueuse',
    '<h3>Potentiel d’électrode et diagrammes potentiel-pH</h3><p>La relation de Nernst donne, pour \\(\\mathrm{Ox} + m\\,\\mathrm{H^+} + n\\,\\mathrm{e^-} \\rightleftharpoons \\mathrm{Red}\\), avec les activités des autres espèces fixées, \\(E = E^\\circ + \\frac{RT}{nF}\\ln\\!\\left(\\frac{a_{\\mathrm{Ox}}}{a_{\\mathrm{Red}}}\\right) - \\frac{2{,}303\\,RT}{F}\\frac{m}{n}\\,\\mathrm{pH}\\). À \\(298\\,\\mathrm{K}\\), \\(\\frac{2{,}303\\,RT}{F} \\simeq 0{,}059\\,\\mathrm{V}\\). Une frontière redox a donc une pente \\(-0{,}059\\,\\frac{m}{n}\\,\\mathrm{V}\\) par unité de pH dans ces conditions. Une frontière acide-base sans échange d’électron est verticale dans le diagramme \\(E\\)-pH.</p><p>Pour comparer deux couples, comparer leurs potentiels de réduction aux conditions considérées. Une espèce intermédiaire peut se dismuter si l’oxydant du couple de potentiel le plus élevé et le réducteur du couple de potentiel le plus faible sont tous deux cette espèce. La prévision thermodynamique ne fixe pas la vitesse de réaction.</p>');
  course('physique', 'induction',
    '<h3>Deux bobines couplées</h3><p>Avec des orientations cohérentes et une inductance mutuelle \\(M\\) positive, les équations complexes de deux circuits série couplés sont \\(U_1=(R_1+j\\omega L_1)I_1+j\\omega MI_2\\) et \\(0=j\\omega MI_1+(R_2+j\\omega L_2)I_2\\) pour un secondaire fermé sans source. On obtient \\(Z_{\\text{entrée}}=R_1+j\\omega L_1+\\frac{\\omega^2 M^2}{R_2+j\\omega L_2}\\). La partie réelle supplémentaire est positive si \\(R_2>0\\) et représente la puissance dissipée au secondaire rapportée au courant primaire.</p><p>La cohérence énergétique impose \\(M^2 \\le L_1 L_2\\). Les signes des termes mutuels changent si l’on inverse une orientation, avec une convention cohérente dans les deux équations.</p>');
  problem('physique', 'chimie_aqueuse', 'potentiel_ph',
    'À 298 K, on considère deux couples dont les potentiels de réduction, en volts, sont E₁=0,80−0,118 pH et E₂=0,20−0,059 pH. Les activités hors H⁺ sont fixées à leurs valeurs de référence. Les deux demi-équations échangent chacune un électron. Le premier couple est Ox/Int et le second Int/Red.', [
    ['Quelle est la pente de E₁ en fonction du pH ?', ['−0,118 V par unité de pH','−0,059 V par unité de pH','+0,118 V par unité de pH','0 V par unité de pH','Aucune de ces réponses'], [0], 'La pente se lit dans l’expression de Nernst donnée.'],
    ['À quel pH les deux potentiels sont-ils égaux ?', ['5,08 environ','10,2 environ','0,60','−10,2 environ','Aucune de ces réponses'], [1], '0,60=0,059 pH, soit pH≈10,17.'],
    ['À pH=4, quelle différence E₁−E₂ obtient-on ?', ['0,364 V','0,600 V','−0,364 V','0,836 V','Aucune de ces réponses'], [0], 'E₁−E₂=0,60−0,059×4=0,364 V.'],
    ['À pH=4, quelle transformation est favorisée dans les conditions indiquées ?', ['La dismutation de Int','La médiamutation de Ox et Red en Int','La réduction simultanée de Ox et de Int sans donneur','Aucun échange électronique entre ces espèces','Aucune de ces réponses'], [1], 'Le couple 1 est le plus oxydant. Ox accepte un électron de Red pour former deux espèces Int.'],
    ['Si une réaction prévue ne se produit pas rapidement, quelle explication reste possible ?', ['Un blocage cinétique','Une contradiction nécessaire de la loi de Nernst','Une vitesse imposée par la seule différence des potentiels','Une disparition nécessaire des espèces','Aucune de ces réponses'], [0], 'Le potentiel renseigne sur la thermodynamique. La vitesse dépend notamment des barrières cinétiques.']
  ]);
  problem('physique', 'induction', 'bobines_couplees',
    'Deux circuits couplés ont R₁=2 Ω, L₁=0,10 H, R₂=10 Ω, L₂=0,10 H et M=0,050 H. Le secondaire est fermé sans source. En régime sinusoïdal à ω=100 rad·s⁻¹, les orientations donnent des termes mutuels +jωM. Les amplitudes complexes suivent la même convention.', [
    ['Quel rapport donne I₂/I₁ ?', ['−0,25−0,25j','+0,25+0,25j','−0,50j','+0,25−0,25j','Aucune de ces réponses'], [0], 'I₂/I₁=−jωM/(R₂+jωL₂)=−5j/(10+10j).'],
    ['Quelle est l’impédance d’entrée ?', ['3,25+8,75j Ω','0,75+11,25j Ω','3,25+11,25j Ω','2+10j Ω','Aucune de ces réponses'], [0], 'Le terme réfléchi vaut 25/(10+10j)=1,25−1,25j Ω.'],
    ['Pour un courant primaire efficace de 2 A, quelle puissance moyenne est dissipée au secondaire ?', ['5 W','10 W','40 W','1,25 W','Aucune de ces réponses'], [0], 'Le courant secondaire efficace a pour carré 4×(0,25²+0,25²)=0,5 A². La puissance vaut 5 W.'],
    ['Pour ce même courant, quelle puissance moyenne est fournie à l’entrée ?', ['8 W','13 W','5 W','18 W','Aucune de ces réponses'], [1], 'La puissance vaut Re(Zentrée)×I₁,eff²=3,25×4=13 W, dont 8 W dans R₁.'],
    ['Si M est remplacé par −M avec les mêmes conventions, quelles affirmations sont exactes ?', ['Zentrée reste inchangée','I₂/I₁ change de signe','La puissance dissipée dans R₂ change de signe','La puissance moyenne d’entrée devient négative','Aucune de ces réponses'], [0,1], 'L’impédance dépend de M². Le rapport I₂/I₁ est proportionnel à M.'],
    ['Quelle borne sur |M| est imposée par l’énergie magnétique positive ou nulle ?', ['0,10 H','0,20 H','0,050 H','0,010 H','Aucune de ces réponses'], [0], 'La condition M²≤L₁L₂ donne |M|≤0,10 H.']
  ]);
  course('physique', 'circuits_avances',
    '<h3>Simulation par la méthode d’Euler explicite</h3><p>Pour une équation \\(y\'=f(t,y)\\), on avance de \\(h\\) en posant \\(y_{k+1}=y_k+h\\,f(t_k,y_k)\\). Dans un circuit RC soumis à un échelon \\(E\\), avec \\(x=\\frac{u_C}{E}\\) et \\(\\tau=RC\\), on obtient \\(x_{k+1}=x_k+\\frac{h}{\\tau}(1-x_k)\\). L’écart à l’état final est multiplié par \\(1-\\frac{h}{\\tau}\\) à chaque pas.</p><p>Pour \\(h>0\\), la convergence vers \\(1\\) exige \\(|1-h/\\tau| \\lt 1\\), soit \\(h \\lt 2\\tau\\). Pour \\(0 \\lt h \\le \\tau\\) et \\(x_0 \\le 1\\), l’approche est monotone. Pour \\(\\tau \\lt h \\lt 2\\tau\\), elle oscille autour de \\(1\\). Comparer les résultats pour plusieurs pas et à la solution exacte \\(x(t)=1-(1-x_0)e^{-t/\\tau}\\).</p>');
  problem('physique', 'circuits_avances', 'euler_rc',
    'Un circuit RC reçoit un échelon constant E>0. On pose x=uC/E, τ=RC et x₀=0. On simule x′=(1−x)/τ par Euler explicite avec un pas h constant.', [
    ['Quelle relation donne xₖ₊₁ ?', ['xₖ+(h/τ)(1−xₖ)','xₖ+(τ/h)(1−xₖ)','xₖ−(h/τ)(1−xₖ)','(1−h/τ)xₖ','Aucune de ces réponses'], [0], 'On applique yₖ₊₁=yₖ+h f(tₖ,yₖ).'],
    ['Pour h=τ/2, quelle valeur obtient-on après deux pas ?', ['1/2','3/4','1−e⁻¹','1','Aucune de ces réponses'], [1], 'x₁=1/2, puis x₂=1/2+(1/2)(1−1/2)=3/4.'],
    ['Pour h=3τ/2, quelles affirmations sont exactes ?', ['La suite converge vers 1','Les écarts à 1 changent de signe à chaque pas','La suite est croissante','La suite diverge','Aucune de ces réponses'], [0,1], 'Le facteur d’évolution des écarts vaut −1/2.'],
    ['Pour h=2τ, que vaut x₂ ?', ['0','1','2','−2','Aucune de ces réponses'], [0], 'Le facteur vaut −1, donc x₁=2 puis x₂=0.'],
    ['Pour quels pas strictement positifs la suite converge-t-elle vers 1 ?', ['0 &lt; h &lt; τ seulement','0 &lt; h &lt; 2τ','h≥2τ','Tout h>0','Aucune de ces réponses'], [1], 'La condition |1−h/τ| &lt; 1 équivaut à 0 &lt; h &lt; 2τ.']
  ]);
  course('mathematiques', 'fonctions_deux_variables',
    '<h3>Points critiques et extrema</h3><p>Sur un ouvert, un extremum local d’une fonction de classe \\(C^1\\) est un point critique, où les deux dérivées partielles s’annulent. La réciproque est fausse. Étudier le signe de \\(f(x,y)-f(x_0,y_0)\\) ou des chemins passant par le point permet de conclure dans des exemples.</p><p>Pour \\(f(x,y)=x^2+2axy+y^2\\), le gradient s’annule en résolvant \\(x+ay=0\\) et \\(ax+y=0\\). Si \\(|a| \\lt 1\\), écrire \\(f=(x+ay)^2+(1-a^2)y^2\\) montre un minimum strict à l’origine. Si \\(|a|>1\\), la fonction prend des valeurs positives et négatives près de l’origine. Pour \\(|a|=1\\), les points de la droite \\(x+ay=0\\) réalisent le minimum nul.</p>');
  problem('mathematiques', 'fonctions_deux_variables', 'points_critiques',
    'Pour a réel, on étudie fₐ(x,y)=x²+2axy+y² sur R².', [
    ['Quelle expression donne le gradient ?', ['(2x+2ay,2ax+2y)','(2x+ay,ax+2y)','(x²+2axy,y²)','(2x−2ay,2y−2ax)','Aucune de ces réponses'], [0], 'On dérive chaque variable en maintenant l’autre fixe.'],
    ['Pour |a| &lt; 1, quel est le seul point critique ?', ['(0,0)','(1,0)','(0,1)','Toute la droite x=−ay','Aucune de ces réponses'], [0], 'Le système x+ay=ax+y=0 a un déterminant 1−a² non nul.'],
    ['Pour |a| &lt; 1, l’origine est', ['un minimum strict','un maximum strict','un point où f change de signe','un point non critique','Aucune de ces réponses'], [0], 'La forme (x+ay)²+(1−a²)y² est strictement positive hors de l’origine.'],
    ['Pour a=1, quelles affirmations sont exactes ?', ['Les points critiques forment la droite x=−y','Le minimum global vaut 0','L’origine est un maximum strict','Le seul point critique est (0,0)','Aucune de ces réponses'], [0,1], 'Dans ce cas f₁=(x+y)².'],
    ['Pour |a|>1, pourquoi l’origine n’est-elle pas un extremum local ?', ['Le gradient y est non nul','La fonction prend des signes opposés arbitrairement près de l’origine','La fonction est constante près de l’origine','La fonction est strictement positive hors de l’origine','Aucune de ces réponses'], [1], 'Sur x=−ay, f=(1−a²)y² &lt; 0, et sur y=0, f=x²>0.']
  ]);
})();
