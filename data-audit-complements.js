// Compléments issus de la comparaison avec les programmes PCSI/MPSI de 2021.
(function () {
  const maths = window.SCIENCE_DATA.mathematiques.chapters;
  const physics = window.SCIENCE_DATA.physique.chapters;
  const add = (chapters, id, html) => {
    const chapter = chapters.find(c => c.id === id);
    if (!chapter) throw Error('Chapitre absent : ' + id);
    chapter.theory += '<section class="course-complement">' + html + '</section>';
  };
  const questions = (chapter, rows, skill) => rows.map(([question, options, correct, explanation], i) => ({
    id:'audit_' + chapter + '_' + (i+1), question,
    options:options.map((s, j) => String.fromCharCode(65+j) + ') ' + s),
    correct:[correct], explanation, difficulty:2, skills:[skill]
  }));
  const twoVariables = {
    id:'fonctions_deux_variables', name:'Fonctions de deux variables', icon:'📘',
    theory:`<h2>Fonctions de deux variables</h2>
      <p>Pour \\(f\\) définie sur un ouvert de \\(\\mathbb{R}^2\\), une dérivée partielle en \\(x\\) se calcule en fixant \\(y\\). Une fonction de classe \\(C^1\\) possède des dérivées partielles continues. L’existence des seules dérivées partielles ne garantit pas la continuité.</p>
      <h3>Approximation au premier ordre</h3>
      <p>Pour \\(f\\) de classe \\(C^1\\) près de \\((a,b)\\), \\(f(a+h,b+k) = f(a,b) + \\partial_x f(a,b)h + \\partial_y f(a,b)k + o\\!\\left(\\sqrt{h^2+k^2}\\right)\\). Le plan tangent à \\(z=f(x,y)\\) s’obtient en supprimant le reste.</p>
      <h3>Gradient et règle de la chaîne</h3>
      <p>Le gradient est le vecteur \\((\\partial_x f,\\partial_y f)\\). Pour une courbe différentiable \\(t \\mapsto (x(t),y(t))\\), la dérivée de \\(f(x(t),y(t))\\) vaut \\(\\partial_x f\\,x'+\\partial_y f\\,y'\\). En un point où il est non nul, le gradient est normal à la courbe de niveau et indique la direction de plus forte croissance.</p>
      <h3>Compétence à travailler</h3>
      <p>Calculer un gradient, une dérivée composée et une équation de plan tangent.</p>
      <p><strong>Application guidée</strong> — Pour \\(f(x,y)=x^2+2y^2\\), le gradient en \\((1,1)\\) vaut \\((2,4)\\). Le plan tangent est \\(z=3+2(x-1)+4(y-1)\\).</p>`,
    questions:questions('deux_variables', [
      ['Pour f(x,y)=x²y, quelle est ∂ₓf(1,2) ?', ['2','4','1','8','0'],1,'∂ₓf=2xy, donc la valeur est 4.'],
      ['Pour f(x,y)=x²+y² et x(t)=t, y(t)=2t, quelle est la dérivée de f(x(t),y(t)) ?', ['2t','4t','5t','10t','0'],3,'La composée vaut 5t², de dérivée 10t.'],
      ['Pour f(x,y)=x²+y², le plan tangent en (1,0) est', ['z=2x−1','z=2y−1','z=1','z=x+y','z=x²+y²'],0,'f(1,0)=1 et le gradient vaut (2,0), donc z=1+2(x−1).'],
      ['Si f est de classe C¹ et son gradient est non nul en un point, il est', ['tangent à la courbe de niveau','normal à la courbe de niveau','toujours nul','parallèle à l’axe x','de norme 1'],1,'La dérivée dans une direction tangente au niveau est nulle.']
    ], 'math-two-variables')
  };
  maths.push(twoVariables);
  window.ENAC_SYLLABUS.subjects.find(s => s.key === 'mathematiques').sections.push({
    id:'math-two-variables', title:'Fonctions de deux variables',
    chapters:[twoVariables.id], items:['Dérivées partielles et règle de la chaîne','Gradient, approximation au premier ordre et plan tangent']
  });
  add(maths,'fonctions',`<h3>Convexité</h3><p>Une fonction convexe sur un intervalle reste sous ses cordes. Si elle est dérivable, elle reste au-dessus de ses tangentes. Sur un intervalle ouvert, une fonction deux fois dérivable est convexe si et seulement si \\(f'' \\ge 0\\). Par exemple, \\(e^x \\ge 1+x\\) par la tangente en \\(0\\).</p>`);
  add(maths,'integration',`<h3>Sommes de Riemann</h3><p>Si \\(f\\) est continue sur \\([a,b]\\), \\(\\frac{b-a}{n}\\sum_{k=0}^{n-1} f\\!\\left(a+\\frac{k(b-a)}{n}\\right)\\) tend vers \\(\\int_a^b f(x)\\,dx\\). Ainsi la moyenne de \\((k/n)^2\\) pour \\(k=0,\\ldots,n-1\\) tend vers \\(\\frac{1}{3}\\).</p>`);
  add(maths,'probabilites',`<h3>Covariance et lois conjointes</h3><p>Pour des variables réelles sur un univers fini, \\(\\operatorname{Cov}(X,Y)=\\mathbb{E}(XY)-\\mathbb{E}(X)\\mathbb{E}(Y)\\). \\(\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)+2\\operatorname{Cov}(X,Y)\\). L’indépendance implique une covariance nulle, la réciproque est fausse en général. Pour calculer \\(\\mathbb{E}(g(X,Y))\\), sommer \\(g(x,y)P(X=x,Y=y)\\) sur les couples possibles.</p>
    <h3>Inégalité de Markov</h3><p>Si \\(X \\ge 0\\) et \\(a>0\\), \\(P(X \\ge a) \\le \\frac{\\mathbb{E}(X)}{a}\\). Appliquée à \\((X-\\mathbb{E}(X))^2\\), elle donne l’inégalité de Bienaymé–Tchebychev.</p>`);
  add(physics,'quantique',`<h3>Expériences et interprétation</h3><p>L’effet photoélectrique met en évidence le transfert d’énergie par quanta \\(h\\nu\\). La diffraction d’électrons manifeste leur comportement ondulatoire. Pour un photon dans le vide, \\(p=\\frac{h}{\\lambda}\\). La densité de probabilité de position est \\(|\\psi(x)|^2\\) pour une fonction d’onde normalisée. L’incertitude spatiale et celle de la quantité de mouvement vérifient \\(\\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2}\\) lorsque ces incertitudes sont les écarts types.</p>
    <p>Le modèle de Bohr quantifie le moment cinétique orbital de l’hydrogène. Il conduit à \\(E_n \\simeq -\\frac{13{,}6\\,\\mathrm{eV}}{n^2}\\). Une transition émet ou absorbe un photon d’énergie \\(|E_n-E_m|\\). Ce modèle a des limites et ne décrit pas les orbitales quantiques modernes.</p>`);
  add(physics,'chimie_aqueuse',`<h3>Structure des entités et solides</h3><p>Un schéma de Lewis répartit les électrons de valence en doublets et liaisons. La géométrie dépend de la répulsion des domaines électroniques. Les moments de liaison se combinent vectoriellement : \\(\\mathrm{CO_2}\\) linéaire est apolaire, \\(\\mathrm{H_2O}\\) coudée est polaire.</p>
    <p>Les interactions de van der Waals et les liaisons hydrogène influencent les températures de changement d’état et la solubilité. Dans un solide, distinguer cohésion métallique, ionique, covalente ou moléculaire.</p>
    <h3>Maille cubique à faces centrées</h3><p>Une maille CFC contient \\(8\\times\\frac{1}{8}+6\\times\\frac{1}{2}=4\\) atomes. Pour des sphères identiques tangentes, \\(a\\sqrt{2}=4r\\) et la compacité vaut \\(\\frac{\\pi}{3\\sqrt{2}} \\simeq 0{,}74\\). Elle contient \\(4\\) sites octaédriques et \\(8\\) sites tétraédriques par maille. Les rayons admissibles sont respectivement \\((\\sqrt{2}-1)r\\) et \\(\\left(\\sqrt{\\frac{3}{2}}-1\\right)r\\) dans ce modèle.</p>`);
  add(physics,'mesures',`<h3>Comparer deux résultats</h3><p>Pour deux valeurs indépendantes \\(x\\) et \\(x_0\\) d’incertitudes-types \\(u\\) et \\(u_0\\), l’écart normalisé est \\(\\frac{|x-x_0|}{\\sqrt{u^2+u_0^2}}\\), si le dénominateur est non nul. Il aide à juger la compatibilité dans le cadre du modèle d’incertitude. Des corrélations imposent de tenir compte des covariances.</p>`);
  add(physics,'ondes',`<h3>Superposition et battements</h3><p>Deux signaux sinusoïdaux de fréquences voisines \\(f_1\\) et \\(f_2\\) produisent une modulation d’amplitude. La fréquence des battements est \\(|f_1-f_2|\\). Pour deux ondes cohérentes de même fréquence, la phase relative détermine les interférences constructives ou destructives.</p>`);
  add(physics,'thermodynamique',`<h3>Hypothèses des lois du gaz parfait</h3><p>Pour une quantité fixe de gaz parfait, \\(U\\) et \\(H\\) ne dépendent que de \\(T\\). Les écritures \\(U=nC_{V,m}T\\) et \\(H=nC_{P,m}T\\) supposent des capacités molaires constantes et un choix compatible des références d’énergie. Plus généralement \\(\\Delta U=n\\int C_{V,m}(T)\\,dT\\). Les lois de Laplace usuelles supposent une transformation adiabatique réversible et \\(\\gamma\\) constant.</p>`);
  add(physics,'chimie_aqueuse',`<h3>Équilibres en solution</h3>
    <p>Pour un couple acide-base \\(\\mathrm{HA/A^-}\\), \\(\\mathrm{pH}=\\mathrm{p}K_a+\\log_{10}\\!\\left(\\frac{a(\\mathrm{A^-})}{a(\\mathrm{HA})}\\right)\\), où \\(a\\) désigne l’activité. En solution diluée, on peut approcher le rapport des activités par celui des concentrations. À \\(\\mathrm{pH}=\\mathrm{p}K_a\\), les activités sont égales.</p>
    <p>Lors d’un titrage, l’équivalence correspond aux proportions stœchiométriques. Pour \\(\\mathrm{HA}\\) titré par \\(\\mathrm{OH^-}\\) selon \\(\\mathrm{HA}+\\mathrm{OH^-}\\to\\mathrm{A^-}+\\mathrm{H_2O}\\), \\(n(\\mathrm{HA})_0 = C_B V_E\\) à l’équivalence si la réaction est quantitative.</p>
    <h3>Potentiel d’une électrode</h3><p>Pour \\(\\mathrm{Ox}+n\\,\\mathrm{e^-}\\rightleftharpoons\\mathrm{Red}\\), \\(E=E^\\circ+\\frac{RT}{nF}\\ln\\!\\left(\\frac{a(\\mathrm{Ox})}{a(\\mathrm{Red})}\\right)\\). Les activités sont sans dimension. Pour une demi-équation avec des protons, leur activité intervient aussi dans le quotient. Une pile réversible à vide présente une tension égale à la différence des potentiels des électrodes, selon le branchement.</p>
    <p>À température fixée, comparer le quotient réactionnel \\(Q\\) à \\(K\\) donne le sens thermodynamiquement favorisé. La cinétique peut empêcher une évolution observable.</p>`);
  const append = (id, rows, skill) => physics.find(c => c.id === id).questions.push(...questions(id, rows, skill));
  append('quantique',[
    ['Quelle expérience met en évidence le caractère ondulatoire des électrons ?', ['Diffraction d’électrons','Mesure de leur charge seule','Chauffage d’un fil','Compression d’un gaz','Mesure d’une résistance'],0,'La diffraction produit des distributions présentant des interférences.'],
    ['Dans le modèle de Bohr, quelle est l’énergie du niveau n=2 de l’hydrogène ?', ['−13,6 eV','−6,8 eV','−3,4 eV','0 eV','+3,4 eV'],2,'E₂=−13,6/4 eV.']
  ],'phys-quantum');
  append('chimie_aqueuse',[
    ['Combien d’atomes contient une maille CFC conventionnelle ?', ['1','2','4','6','8'],2,'Les sommets contribuent pour 1 et les faces pour 3.'],
    ['Pourquoi CO₂ est-il apolaire ?', ['Ses liaisons sont non polaires','Les moments de liaison se compensent par symétrie','Il est coudé','Il ne contient aucun électron','Il est ionique'],1,'Les deux moments de liaison opposés se compensent dans la géométrie linéaire.'],
    ['Pour un couple HA/A⁻ dilué, si pH=pKₐ+1, le rapport [A⁻]/[HA] vaut environ', ['0,1','1','10','100','0'],2,'Le rapport vaut 10^(pH−pKₐ)=10.'],
    ['On titre 20,0 mL de HA par une base à 0,10 mol/L. L’équivalence survient à 10,0 mL. La concentration initiale de HA vaut', ['0,050 mol/L','0,10 mol/L','0,20 mol/L','0,010 mol/L','0,005 mol/L'],0,'Pour une stœchiométrie 1:1, Cₐ=CᵦVₑ/Vₐ=0,050 mol/L.'],
    ['Pour Ox+ne⁻ ⇌ Red, si a(Ox)/a(Red) augmente à température fixée, E', ['augmente','diminue','reste constant','devient toujours nul','double nécessairement'],0,'Le terme logarithmique augmente.']
  ],'phys-matter');
  append('ondes',[
    ['Deux sons de 440 Hz et 444 Hz donnent une fréquence de battements de', ['2 Hz','4 Hz','442 Hz','884 Hz','0 Hz'],1,'La fréquence de battements vaut |444−440|=4 Hz.']
  ],'phys-propagation');
  // Situation commune inspirée du type de raisonnement de l’annale 2023.
  const context = 'Deux condensateurs C₁ et C₂, initialement aux tensions U₁ et U₂ de même convention, sont reliés en parallèle par une résistance R. Le circuit est isolé de toute source.';
  append('circuits_avances',[
    [context+' Quelle est la tension finale ?', ['(U₁+U₂)/2 dans tous les cas','(C₁U₁+C₂U₂)/(C₁+C₂)','U₁−U₂','0 dans tous les cas','C₁U₁/C₂'],1,'La charge totale C₁U₁+C₂U₂ se conserve.'],
    [context+' La constante de temps de la différence de tension vaut', ['R(C₁+C₂)','R/C₁','RC₁C₂/(C₁+C₂)','R(C₁−C₂)','C₁C₂/R'],2,'La différence de tension décroît avec τ=R C₁C₂/(C₁+C₂).'],
    [context+' Pour C₁=C₂=C, U₁=U et U₂=0, l’énergie dissipée vaut', ['CU²','CU²/2','CU²/4','CU²/8','0'],2,'L’énergie initiale vaut CU²/2 et la finale CU²/4.']
  ],'phys-first-order');
  const riemann = maths.find(c => c.id === 'integration');
  riemann.questions.push(...questions('riemann',[
    ['Quelle est la limite de (1/n) Σ de k=1 à n de sin(πk/n) ?', ['0','1','2/π','π/2','π'],2,'La somme est une somme de Riemann de ∫₀¹ sin(πx) dx=2/π.']
  ],'math-integration'));
})();
