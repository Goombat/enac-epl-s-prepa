// Cartes de mémorisation complémentaires, alignées sur les chapitres du programme EPL/S.
// Les QCM restent séparés : ces paires servent au rappel actif des définitions et résultats.
window.ENAC_EXTRA_REVIEW_CARDS = {
  mathematiques: {
    complexes: [
      {id:'conjugate',front:'Comment le conjugué agit-il sur une somme et un produit ?',back:'conj(z+w)=conj(z)+conj(w) et conj(zw)=conj(z)conj(w). Si z≠0, 1/z=conj(z)/|z|².'},
      {id:'polar',front:'Comment lire le module et l’argument d’un complexe sous forme exponentielle ?',back:'Si z = re^(iθ) avec r>0, alors |z|=r et arg(z)=θ modulo 2π.'},
      {id:'demoivre',front:'Que donne la formule de Moivre ?',back:'Pour tout entier n : (cos θ+i sin θ)^n = cos(nθ)+i sin(nθ).'},
      {id:'roots-unity',front:'Quelles sont les racines n-ièmes de l’unité ?',back:'ω_k=e^(2ikπ/n), k=0,…,n−1. Leur somme vaut 0 si n≥2.'}
    ],
    suites: [
      {id:'monotone-bounded',front:'Quel théorème permet de conclure à la convergence d’une suite monotone ?',back:'Toute suite réelle croissante et majorée converge ; toute suite décroissante et minorée converge.'},
      {id:'geometric',front:'Quelle est la somme des termes d’une suite géométrique ?',back:'Pour q≠1 : Σ(k=0 à n) aq^k = a(1−q^(n+1))/(1−q). Si |q|<1, Σ(k=0 à ∞) aq^k=a/(1−q).'},
      {id:'squeeze',front:'Que dit le théorème d’encadrement pour les suites ?',back:'Si u_n≤v_n≤w_n à partir d’un certain rang et si u_n,w_n tendent vers la même limite ℓ, alors v_n tend vers ℓ.'},
      {id:'fixed-point',front:'Que peut-on déduire d’une suite convergente vérifiant u_(n+1)=f(u_n) ?',back:'Si f est continue au voisinage de sa limite ℓ, le passage à la limite donne ℓ=f(ℓ). Cela fournit une condition nécessaire, pas toujours suffisante, de convergence.'}
    ],
    fonctions: [
      {id:'chain-rule',front:'Quelle est la dérivée d’une composée f∘g ?',back:'(f∘g)′(x)=f′(g(x))g′(x), lorsque les fonctions sont dérivables et la composée définie.'},
      {id:'rolle-mvt',front:'Que garantissent les théorèmes de Rolle et des accroissements finis ?',back:'Pour f réelle continue sur [a,b] et dérivable sur ]a,b[, il existe c∈]a,b[ tel que f(b)−f(a)=f′(c)(b−a). Si f(a)=f(b), on obtient f′(c)=0.'},
      {id:'inverse-derivative',front:'Quelle est la dérivée de la fonction réciproque ?',back:'Si f est continue et strictement monotone sur un intervalle, dérivable en x₀ intérieur avec f′(x₀)≠0, alors (f⁻¹)′(f(x₀))=1/f′(x₀).'},
      {id:'convexity',front:'Comment le signe de f″ caractérise-t-il la convexité ?',back:'Sur un intervalle, f″≥0 implique que f est convexe ; f″≤0 implique que f est concave.'}
    ],
    dl: [
      {id:'exp-dl',front:'Quels sont les développements limités usuels de exp(x) et ln(1+x) en 0 ?',back:'exp(x)=Σ(k=0 à n)x^k/k! + o(x^n). ln(1+x)=Σ(k=1 à n)(−1)^(k+1)x^k/k + o(x^n), pour x→0.'},
      {id:'sin-cos-dl',front:'Quels sont les premiers termes des développements limités de sin(x) et cos(x) en 0 ?',back:'sin(x)=x−x³/3!+x⁵/5!+… ; cos(x)=1−x²/2!+x⁴/4!+…'},
      {id:'equivalent',front:'Que signifie f(x)∼g(x) au voisinage de a ?',back:'Le quotient f(x)/g(x) tend vers 1 lorsque x tend vers a (avec g non nul au voisinage considéré).'},
      {id:'dl-operations',front:'Comment obtenir le développement limité d’un produit ou d’un quotient ?',back:'Multiplier ou diviser les développements en conservant les termes jusqu’à l’ordre recherché ; pour un quotient, le terme constant du dénominateur doit être non nul.'}
    ],
    integration: [
      {id:'primitive',front:'Quelle relation définit une primitive F de f ?',back:'F′=f sur l’intervalle. Deux primitives d’une même fonction sur un intervalle diffèrent d’une constante.'},
      {id:'fundamental',front:'Que dit le théorème fondamental de l’analyse ?',back:'Si f est continue et F une primitive, ∫ₐᵇ f(x)dx=F(b)−F(a).'},
      {id:'substitution',front:'Quelle formule utiliser pour un changement de variable u=φ(x) ?',back:'∫ₐᵇ f(φ(x))φ′(x)dx = ∫φ(a)^φ(b) f(u)du.'},
      {id:'integral-properties',front:'Quelles propriétés de base vérifier pour une intégrale définie ?',back:'Linéarité, additivité des intervalles et positivité : si f≥0, alors ∫ₐᵇf≥0 pour a≤b.'}
    ],
    equadiff: [
      {id:'linear-first-order',front:'Comment résoudre y′+a y=b avec a,b constants et a≠0 ?',back:'Solution générale : y(x)=b/a + C e^(−ax). La solution particulière constante vaut b/a.'},
      {id:'integrating-factor',front:'Quel facteur intégrant résout y′+a(x)y=b(x) ?',back:'μ(x)=exp(∫a(x)dx). Alors (μy)′=μb, puis on intègre.'},
      {id:'second-order-char',front:'Comment résoudre une équation différentielle linéaire homogène à coefficients constants ?',back:'On cherche les racines de l’équation caractéristique associée ; les solutions dépendent de leur nature et de leur multiplicité.'},
      {id:'initial-condition',front:'À quoi sert une condition initiale dans une équation différentielle ?',back:'Elle détermine les constantes de la solution générale afin d’obtenir la solution correspondant à la valeur imposée.'}
    ],
    series: [
      {id:'geometric-series',front:'Quand la série géométrique Σq^n converge-t-elle et quelle est sa somme ?',back:'Elle converge si |q|<1 et sa somme vaut 1/(1−q). Elle diverge si |q|≥1.'},
      {id:'harmonic-p',front:'Pour quelles valeurs de p la série Σ1/n^p converge-t-elle ?',back:'Elle converge si p>1 et diverge si p≤1.'},
      {id:'absolute-convergence',front:'Que permet la convergence absolue d’une série réelle ?',back:'Si Σ|u_n| converge, alors Σu_n converge.'},
      {id:'series-comparison',front:'Quel sens donner au critère de comparaison des séries positives ?',back:'Si 0≤u_n≤v_n à partir d’un certain rang, la convergence de Σv_n entraîne celle de Σu_n ; la divergence de Σu_n entraîne celle de Σv_n.'}
    ],
    algebre_lineaire: [
      {id:'subspace',front:'Quels critères caractérisent un sous-espace vectoriel ?',back:'Il contient le vecteur nul et est stable par addition et multiplication par un scalaire.'},
      {id:'basis',front:'Qu’est-ce qu’une base d’un espace vectoriel ?',back:'Une famille à la fois libre et génératrice. En dimension finie, tout vecteur s’y écrit de façon unique.'},
      {id:'dimension-sum',front:'Quelle formule donne la dimension d’une somme de deux sous-espaces ?',back:'dim(F+G)=dim(F)+dim(G)−dim(F∩G). Si la somme est directe, dim(F⊕G)=dim(F)+dim(G).'},
      {id:'kernel-image',front:'Que sont le noyau et l’image d’une application linéaire ?',back:'Ker(f)={x:f(x)=0} et Im(f)={f(x):x dans E}. Ce sont des sous-espaces de l’espace de départ et d’arrivée respectivement.'}
    ],
    matrices: [
      {id:'matrix-product',front:'Le produit matriciel est-il commutatif ?',back:'En général, non : AB≠BA. Il est associatif et distributif ; l’ordre des facteurs doit être conservé.'},
      {id:'two-by-two-det',front:'Quel est le déterminant de la matrice [[a,b],[c,d]] ?',back:'det(A)=ad−bc. La matrice est inversible si et seulement si ce déterminant est non nul.'},
      {id:'inverse-formula',front:'Quelle formule donne l’inverse d’une matrice 2×2 inversible ?',back:'A⁻¹=(1/(ad−bc))[[d,−b],[−c,a]].'},
      {id:'det-transpose',front:'Quelles propriétés du déterminant sont utiles pour les matrices ?',back:'det(AB)=det(A)det(B), det(Aᵀ)=det(A), et det(A)≠0 équivaut à l’inversibilité.'}
    ],
    reduction: [
      {id:'characteristic-poly',front:'Comment caractériser les valeurs propres d’une matrice carrée A ?',back:'Ce sont les racines de det(A−λI)=0, le polynôme caractéristique.'},
      {id:'eigenvectors',front:'Qu’est-ce qu’un vecteur propre associé à λ ?',back:'Un vecteur non nul x tel que Ax=λx. Les vecteurs propres associés à λ, avec le vecteur nul, forment le sous-espace propre.'},
      {id:'distinct-eigenvalues',front:'Que sait-on des vecteurs propres associés à des valeurs propres distinctes ?',back:'Ils sont linéairement indépendants. Une matrice n×n ayant n valeurs propres distinctes est diagonalisable.'},
      {id:'diagonalization',front:'Que signifie diagonaliser une matrice A ?',back:'Trouver une matrice inversible P et une matrice diagonale D telles que A=PDP⁻¹. Alors A^n=PD^nP⁻¹.'}
    ],
    probabilites: [
      {id:'bayes',front:'Quelle est la formule de Bayes ?',back:'Si P(B)>0 : P(A|B)=P(B|A)P(A)/P(B).'},
      {id:'conditional-product',front:'Quelle relation lie probabilité conditionnelle et intersection ?',back:'P(A∩B)=P(A|B)P(B)=P(B|A)P(A), lorsque les probabilités conditionnelles sont définies.'},
      {id:'expectation-variance',front:'Comment calculer espérance et variance d’une variable aléatoire finie ?',back:'E(X)=ΣxP(X=x) et Var(X)=E(X²)−E(X)².'},
      {id:'binomial-law',front:'Quelle est la loi d’une variable binomiale B(n,p) ?',back:'P(X=k)=C(n,k)p^k(1−p)^(n−k), pour k=0,…,n ; E(X)=np et Var(X)=np(1−p).'}
    ],
    logique_ensembles: [
      {id:'contrapositive',front:'Quelle est la contraposée de P⇒Q ?',back:'¬Q⇒¬P. Une implication et sa contraposée sont logiquement équivalentes.'},
      {id:'equivalence',front:'Que signifie P⇔Q ?',back:'P⇒Q et Q⇒P ; les deux propositions ont la même valeur de vérité.'},
      {id:'de-morgan',front:'Quelles sont les lois de De Morgan pour deux ensembles ?',back:'Complémentaire de A∩B = Aᶜ∪Bᶜ ; complémentaire de A∪B = Aᶜ∩Bᶜ.'},
      {id:'injections-surjections',front:'Comment distinguer injection, surjection et bijection ?',back:'Injection : deux antécédents ayant la même image sont égaux. Surjection : tout élément d’arrivée a un antécédent. Bijection : injection et surjection.'}
    ],
    calcul_trigo: [
      {id:'pythagorean',front:'Quelle identité trigonométrique relie sinus et cosinus ?',back:'cos²x+sin²x=1.'},
      {id:'addition-formulas',front:'Quelles sont les formules d’addition du cosinus et du sinus ?',back:'cos(a±b)=cos a cos b∓sin a sin b ; sin(a±b)=sin a cos b±cos a sin b.'},
      {id:'double-angle',front:'Quelles formules donnent sin(2x) et cos(2x) ?',back:'sin(2x)=2sin x cos x ; cos(2x)=cos²x−sin²x=1−2sin²x=2cos²x−1.'},
      {id:'derivatives-trig',front:'Quelles sont les dérivées de sin(u), cos(u) et tan(u) ?',back:'(sin u)′=u′cos u ; (cos u)′=−u′sin u ; (tan u)′=u′/cos²u lorsque cos u≠0.'}
    ],
    polynomes: [
      {id:'division-euclidean',front:'Que garantit la division euclidienne de polynômes ?',back:'Pour A et B≠0, il existe un unique couple (Q,R) tel que A=BQ+R avec R=0 ou deg(R)<deg(B).'},
      {id:'factor-theorem',front:'Quel lien existe entre racine et facteur d’un polynôme ?',back:'α est racine de P si et seulement si X−α divise P.'},
      {id:'root-bound',front:'Combien de racines distinctes un polynôme non nul de degré n peut-il avoir ?',back:'Au plus n racines.'},
      {id:'rational-domain',front:'Quel est le domaine de définition d’une fraction rationnelle P/Q ?',back:'Les réels ou complexes où Q ne s’annule pas, selon le cadre étudié.'}
    ],
    geometrie_euclidienne: [
      {id:'cauchy-schwarz',front:'Que dit l’inégalité de Cauchy-Schwarz ?',back:'|u·v|≤||u|| ||v||, avec égalité si et seulement si u et v sont colinéaires.'},
      {id:'norm-dot',front:'Comment exprimer une norme à partir du produit scalaire ?',back:'||u||²=u·u et ||u−v||²=||u||²+||v||²−2u·v.'},
      {id:'projection',front:'Comment décomposer un vecteur selon une droite dirigée par un vecteur unitaire e ?',back:'Projection sur la droite : (u·e)e. La composante orthogonale est u−(u·e)e.'},
      {id:'parallelogram',front:'Quelle est l’identité du parallélogramme ?',back:'||u+v||²+||u−v||²=2||u||²+2||v||².'}
    ]
  },
  physique: {
    cinematique: [
      {id:'position-velocity',front:'Comment obtenir vitesse et accélération à partir du vecteur position ?',back:'v=dr/dt et a=dv/dt=d²r/dt².'},
      {id:'uniform-acceleration',front:'Quelles relations s’appliquent à un mouvement rectiligne d’accélération constante ?',back:'v(t)=v₀+at et x(t)=x₀+v₀t+(1/2)at².'},
      {id:'polar-velocity',front:'Quelle est la vitesse en coordonnées polaires planes ?',back:'v=ṙ e_r+r θ̇ e_θ.'},
      {id:'polar-acceleration',front:'Quelle est l’accélération en coordonnées polaires planes ?',back:'a=(r̈−rθ̇²)e_r+(rθ̈+2ṙθ̇)e_θ.'}
    ],
    dynamique: [
      {id:'newton-frame',front:'Dans quel référentiel applique-t-on directement la deuxième loi de Newton ?',back:'Dans un référentiel galiléen : ΣF_ext=dp/dt, et pour une masse constante ΣF_ext=ma.'},
      {id:'action-reaction',front:'Que dit le principe des actions réciproques ?',back:'Si A exerce une force sur B, B exerce simultanément sur A une force opposée, de même direction et même intensité.'},
      {id:'weight',front:'Quelle est l’expression du poids près de la surface terrestre ?',back:'P=mg, dirigé verticalement vers le bas dans le référentiel terrestre usuel.'},
      {id:'work-energy',front:'Que dit le théorème de l’énergie cinétique pour un point matériel ?',back:'La variation d’énergie cinétique entre deux positions est égale à la somme des travaux des forces appliquées.'}
    ],
    forces_centrales: [
      {id:'central-angular',front:'Quelle grandeur se conserve pour un mouvement soumis à une force centrale ?',back:'Le moment cinétique par rapport au centre de force, car le moment de la force est nul.'},
      {id:'gravity-law',front:'Quelle est la loi de gravitation universelle ?',back:'Deux masses m₁,m₂ séparées de r s’attirent avec une force de norme Gm₁m₂/r², portée par leur droite.'},
      {id:'gravity-potential',front:'Quel potentiel gravitationnel associer à une masse M, en prenant zéro à l’infini ?',back:'Énergie potentielle U(r)=−GMm/r et potentiel par unité de masse Φ(r)=−GM/r.'},
      {id:'circular-orbit',front:'Quelle relation relie vitesse orbitale et rayon pour une orbite circulaire gravitationnelle ?',back:'v²/r=GM/r², donc v=√(GM/r).'}
    ],
    optique: [
      {id:'snell-descartes',front:'Que dit la loi de Snell-Descartes pour la réfraction ?',back:'n₁ sin(i₁)=n₂ sin(i₂), les angles étant mesurés par rapport à la normale.'},
      {id:'lens-conjugation',front:'Quelle relation de conjugaison utilise une lentille mince avec distances orientées ?',back:'1/OA′−1/OA=1/f′.'},
      {id:'lens-magnification',front:'Quelle est l’expression du grandissement transversal d’une lentille mince ?',back:'γ=A′B′/AB=OA′/OA.'},
      {id:'total-reflection',front:'Quand observe-t-on une réflexion totale ?',back:'Lors d’un passage d’un milieu plus réfringent vers un milieu moins réfringent, si l’angle d’incidence dépasse l’angle critique sin(i_c)=n₂/n₁.'}
    ],
    thermodynamique: [
      {id:'ideal-gas',front:'Quelle est l’équation d’état d’un gaz parfait ?',back:'PV=nRT, avec T en kelvins.'},
      {id:'first-principle',front:'Quelle écriture du premier principe est utilisée pour un système fermé ?',back:'ΔU=W+Q si W et Q désignent les transferts reçus par le système.'},
      {id:'calorimetry',front:'Comment relier variation de température et chaleur reçue à capacité thermique constante ?',back:'Pour un système sans changement d’état, à capacité thermique pertinente constante et sans autre transfert énergétique, Q=CΔT. Pour un gaz, préciser le chemin, par exemple C=Cp à pression constante avec seul travail de pression.'},
      {id:'ideal-gas-capacities',front:'Quelle relation relie les capacités thermiques molaires d’un gaz parfait ?',back:'C_p−C_v=R (relation de Mayer). Pour un gaz parfait, U et H ne dépendent que de la température.'}
    ],
    electrocinetique: [
      {id:'ohm-law',front:'Quelle est la loi d’Ohm pour une résistance ?',back:'U=RI avec la convention récepteur.'},
      {id:'kirchhoff',front:'Que disent les lois des nœuds et des mailles ?',back:'Loi des nœuds : somme algébrique des courants en un nœud nulle. Loi des mailles : somme algébrique des tensions sur une maille nulle.'},
      {id:'capacitor',front:'Quelles relations caractérisent un condensateur idéal ?',back:'q=Cu et i=C du/dt en convention récepteur ; son énergie stockée vaut (1/2)Cu².'},
      {id:'inductor',front:'Quelles relations caractérisent une bobine idéale ?',back:'u=L di/dt en convention récepteur ; son énergie magnétique stockée vaut (1/2)Li².'}
    ],
    electromagnetisme: [
      {id:'coulomb',front:'Quelle est la loi de Coulomb dans le vide ?',back:'Deux charges q₁,q₂ à distance r exercent des forces de norme |q₁q₂|/(4πε₀r²), répulsives si elles sont de même signe.'},
      {id:'electric-field',front:'Comment définir le champ électrique en un point ?',back:'E=F/q pour une charge test positive q placée en ce point.'},
      {id:'lorentz',front:'Quelle force agit sur une charge q animée d’une vitesse v dans les champs E et B ?',back:'F=q(E+v×B).'},
      {id:'magnetic-flux',front:'Comment définir le flux d’un champ magnétique uniforme à travers une surface plane ?',back:'Φ=B·S=B S cosθ, où θ est l’angle entre B et la normale à la surface.'}
    ],
    ondes: [
      {id:'traveling-wave',front:'Quelle forme décrit une onde progressive se propageant vers +x à la célérité c ?',back:'Une grandeur s’écrit f(x−ct) ; elle se propage sans déformation dans le modèle idéal.'},
      {id:'frequency-wavelength',front:'Quelle relation lie célérité, fréquence et longueur d’onde ?',back:'c=λf.'},
      {id:'phase-path',front:'Quelle différence de marche rend deux ondes cohérentes constructives ?',back:'Pour des sources en phase, δ=kλ avec k entier. Les interférences sont destructives pour δ=(k+1/2)λ.'},
      {id:'phase-difference',front:'Quelle relation lie différence de phase et différence de marche ?',back:'Δφ=2πδ/λ modulo 2π.'}
    ],
    fluides: [
      {id:'hydrostatic',front:'Quelle équation traduit l’équilibre hydrostatique dans un fluide au repos ?',back:'En altitude z orientée vers le haut : dp/dz=−ρg.'},
      {id:'continuity',front:'Que devient le débit volumique d’un fluide incompressible dans une conduite ?',back:'Il se conserve : Q_v=S v=constante dans une conduite sans fuite.'},
      {id:'bernoulli',front:'Quelles hypothèses usuelles permettent d’appliquer Bernoulli le long d’une ligne de courant ?',back:'Écoulement permanent, fluide incompressible et non visqueux, sans apport ni dissipation mécanique ; p/ρ+v²/2+gz est alors constant le long d’une ligne de courant.'},
      {id:'archimedes',front:'Que dit le principe d’Archimède ?',back:'Un corps immergé reçoit une poussée verticale vers le haut égale au poids du fluide déplacé.'}
    ],
    quantite_mouvement: [
      {id:'momentum-definition',front:'Comment définir la quantité de mouvement d’un point matériel ?',back:'p=mv.'},
      {id:'momentum-system',front:'Que dit le théorème de la quantité de mouvement pour un système ?',back:'La dérivée temporelle de la quantité de mouvement totale est égale à la résultante des forces extérieures.'},
      {id:'center-mass',front:'Comment définir le centre de masse d’un système discret ?',back:'r_G=(Σm_i r_i)/(Σm_i).'},
      {id:'isolated-momentum',front:'Quelle conséquence découle d’une résultante extérieure nulle ?',back:'La quantité de mouvement totale se conserve.'}
    ],
    solides: [
      {id:'rigid-velocity',front:'Quelle relation lie les vitesses de deux points A et B d’un solide indéformable ?',back:'v_B=v_A+ω×AB.'},
      {id:'angular-velocity',front:'Que représente le vecteur vitesse angulaire ω ?',back:'Il indique l’axe et le sens de rotation ; sa norme est la vitesse angulaire en rad·s⁻¹.'},
      {id:'parallel-axis',front:'Que dit le théorème de Huygens pour le moment d’inertie ?',back:'I_O=I_G+md² pour un axe parallèle passant à distance d du centre de masse G.'},
      {id:'solid-rotation-energy',front:'Quelle est l’énergie cinétique d’un solide en rotation autour d’un axe fixe ?',back:'E_c=(1/2)Iω².'}
    ],
    induction: [
      {id:'faraday',front:'Quelle est la loi de Faraday pour la force électromotrice induite ?',back:'e=−dΦ/dt, où Φ est le flux magnétique traversant le circuit.'},
      {id:'lenz',front:'Que traduit le signe moins de la loi de Faraday ?',back:'La loi de Lenz : le courant induit s’oppose, par ses effets, à la variation du flux qui lui a donné naissance.'},
      {id:'self-inductance',front:'Comment relier flux propre et courant pour une bobine linéaire ?',back:'Le flux total lié aux spires vaut Φ=L i, où L est l’inductance.'},
      {id:'induced-current',front:'Dans quel sens apparaît le courant induit ?',back:'Dans le sens qui crée un champ s’opposant à la variation du flux magnétique à travers le circuit.'}
    ],
    thermo_bilans: [
      {id:'enthalpy',front:'Comment définir l’enthalpie d’un système ?',back:'H=U+pV. À pression constante, si seul un travail de pression est échangé, la chaleur reçue vaut ΔH.'},
      {id:'entropy-balance',front:'Quelle forme prend le bilan d’entropie d’un système fermé ?',back:'ΔS=S échangée+S créée, avec S créée≥0 ; elle est nulle pour une transformation réversible.'},
      {id:'carnot',front:'Quel est le rendement maximal d’un moteur entre deux thermostats ?',back:'η≤1−T_froid/T_chaud, avec les températures en kelvins ; l’égalité correspond au cycle réversible de Carnot.'},
      {id:'heat-engine',front:'Quel est le bilan énergétique d’un moteur cyclique ?',back:'Sur un cycle, ΔU=0 : le travail net fourni est égal à la chaleur nette reçue.'}
    ]
  },
  anglais: {
    grammar_tenses: [
      {id:'past-simple-continuous',front:'Quand choisir le past simple plutôt que le past continuous ?',back:'Le past simple présente un fait terminé ; le past continuous décrit une action en cours à un moment passé, souvent interrompue par un fait au past simple.'},
      {id:'present-perfect-form',front:'Comment former le present perfect et quels repères lui sont associés ?',back:'have/has + participe passé ; expérience ou résultat lié au présent, souvent avec ever, never, already, yet, since ou for.'},
      {id:'past-perfect',front:'Quand employer le past perfect ?',back:'Pour marquer une action antérieure à un autre moment passé : had + participe passé.'},
      {id:'stative-verbs',front:'Quels verbes sont généralement évités au continuous ?',back:'Les verbes d’état comme know, believe, want, need, belong et seem s’emploient généralement au simple.'}
    ],
    grammar_modals: [
      {id:'modal-form',front:'Quelle forme verbale suit généralement un modal ?',back:'La base verbale sans to : can go, must leave. Les modaux ne prennent pas de -s à la troisième personne.'},
      {id:'must-have',front:'Quelle différence entre must have + participe passé et should have + participe passé ?',back:'Must have exprime une déduction forte sur le passé ; should have exprime souvent un regret, un reproche ou un conseil non suivi.'},
      {id:'may-might',front:'Quelle nuance expriment may et might ?',back:'Ils expriment une possibilité ; might présente souvent une hypothèse plus prudente ou moins certaine.'},
      {id:'could-would',front:'Quelle différence générale entre could et would dans une demande ?',back:'Could you…? demande une capacité ou une faveur poliment ; Would you…? sollicite plus directement la volonté de la personne.'}
    ],
    grammar_articles: [
      {id:'zero-article',front:'Quand emploie-t-on souvent l’article zéro en anglais ?',back:'Pour parler en général des noms pluriels ou indénombrables : Birds fly. Information is useful.'},
      {id:'the-specific',front:'Quand emploie-t-on the ?',back:'Quand le référent est identifié ou unique dans le contexte : the book on the table, the sun.'},
      {id:'few-little',front:'Quelle différence entre few/a few et little/a little ?',back:'Few/a few s’emploient avec les noms dénombrables pluriels ; little/a little avec les indénombrables. A few/a little indiquent une quantité positive.'},
      {id:'much-many',front:'Quelle différence entre much et many ?',back:'Much accompagne les noms indénombrables ; many accompagne les noms dénombrables pluriels.'}
    ],
    grammar_relatives: [
      {id:'relative-pronouns',front:'Quels pronoms relatifs désignent une personne, une chose ou un lieu ?',back:'Who/that pour une personne, which/that pour une chose, where pour un lieu. Whose marque la possession.'},
      {id:'relative-omission',front:'Quand peut-on omettre le pronom relatif en anglais ?',back:'Dans une relative déterminative, lorsque le pronom est complément et non sujet : the book (that) I read.'},
      {id:'defining-nondefining',front:'Quelle différence de ponctuation entre relative déterminative et non déterminative ?',back:'La relative déterminative identifie le nom sans virgules ; la non déterminative ajoute une information et est encadrée de virgules.'},
      {id:'relative-preposition',front:'Où placer une préposition dans une relative ?',back:'En fin de relative en anglais courant (the person I spoke to) ou devant whom/which dans un registre formel (to whom I spoke).'}
    ],
    grammar_prepositions: [
      {id:'time-prepositions',front:'Quelles prépositions utiliser avec une heure, un jour et un mois ?',back:'At 8 o’clock, on Monday, in July / in 2026.'},
      {id:'place-prepositions',front:'Quelle règle simple distingue in, on et at pour les lieux ?',back:'In pour un espace ou une zone, on pour une surface ou une ligne, at pour un point ou une adresse précise ; le choix dépend aussi des expressions figées.'},
      {id:'depend-on',front:'Quelle préposition suit le verbe depend ?',back:'Depend on : It depends on the weather.'},
      {id:'phrasal-pronoun',front:'Où placer le pronom avec un phrasal verb séparable ?',back:'Entre le verbe et la particule : turn it off. Avec un nom, les deux placements sont souvent possibles : turn off the light / turn the light off.'}
    ],
    grammar_conditionals: [
      {id:'zero-conditional',front:'Quelle structure exprime une vérité générale avec le zero conditional ?',back:'If + present simple, present simple : If water reaches 100°C, it boils.'},
      {id:'unless',front:'Quel sens a unless ?',back:'Unless signifie “if…not” : We will go unless it rains = nous irons s’il ne pleut pas.'},
      {id:'wish-present',front:'Quelle forme suit wish pour exprimer un regret sur le présent ?',back:'Wish + past simple : I wish I knew the answer.'},
      {id:'wish-past',front:'Quelle forme suit wish pour regretter un fait passé ?',back:'Wish + past perfect : I wish I had studied more.'}
    ],
    grammar_passive: [
      {id:'passive-formation',front:'Comment former une phrase passive en anglais ?',back:'Sujet + be conjugué au temps voulu + participe passé ; l’agent peut être introduit par by.'},
      {id:'passive-tense',front:'Comment conserver le temps lors du passage à la voix passive ?',back:'Conjuguer be au temps de la phrase active, puis ajouter le participe passé : writes→is written, wrote→was written, has written→has been written.'},
      {id:'reported-backshift',front:'Quel recul des temps est fréquent au discours indirect après un verbe introducteur au passé ?',back:'Present→past, will→would, can→could ; ce recul peut être absent si l’énoncé reste vrai ou actuel.'},
      {id:'say-tell-reported',front:'Quelle construction distingue say et tell au discours indirect ?',back:'Say + proposition ; tell + personne + proposition : She said that… / She told me that…'}
    ],
    grammar_advanced: [
      {id:'superlative',front:'Comment former le superlatif d’un adjectif long ?',back:'The most + adjectif : the most important. Les adjectifs courts prennent souvent -est : the fastest.'},
      {id:'so-such',front:'Quelle structure distingue so et such ?',back:'So + adjectif/adverbe ; such + (a/an) + adjectif + nom : so difficult, such a difficult task.'},
      {id:'too-enough',front:'Où placer too et enough par rapport à un adjectif ?',back:'Too précède l’adjectif : too difficult. Enough le suit : old enough.'},
      {id:'adverb-position',front:'Où placer généralement un adverbe de fréquence ?',back:'Avant le verbe lexical, mais après be et après le premier auxiliaire : often flies, is often late, has often flown.'}
    ],
    vocab_general: [
      {id:'bring-take',front:'Quelle différence entre bring et take ?',back:'Bring = apporter vers le locuteur ou le lieu de référence ; take = emporter vers un autre lieu.'},
      {id:'borrow-lend',front:'Quelle différence entre borrow et lend ?',back:'Borrow = emprunter quelque chose à quelqu’un ; lend = prêter quelque chose à quelqu’un.'},
      {id:'job-work',front:'Quelle différence entre job et work ?',back:'Job est un emploi ou poste dénombrable ; work désigne le travail en général et est souvent indénombrable.'},
      {id:'rise-raise',front:'Quelle différence entre rise et raise ?',back:'Rise est intransitif : prices rise. Raise est transitif : companies raise prices.'}
    ],
    vocab_aviation: [
      {id:'heading-track',front:'Quelle différence entre heading et track en navigation aérienne ?',back:'Heading est la direction vers laquelle pointe le nez de l’avion ; track est sa trajectoire réelle au sol, influencée par le vent.'},
      {id:'altitude-height',front:'Quelle différence entre altitude et height en aviation ?',back:'Altitude est la hauteur par rapport au niveau moyen de la mer ; height est la hauteur par rapport à un repère local, souvent le terrain.'},
      {id:'runway-taxiway',front:'Quelle différence entre runway et taxiway ?',back:'Runway est la piste de décollage et d’atterrissage ; taxiway est la voie de circulation au sol.'},
      {id:'turbulence',front:'Que signifie turbulence en aviation ?',back:'Mouvements irréguliers de l’air qui provoquent des variations de vitesse ou d’attitude de l’aéronef.'}
    ],
    reading_comprehension: [
      {id:'skimming-scanning',front:'Quelle différence entre skimming et scanning ?',back:'Skimming parcourt rapidement un texte pour en saisir l’idée générale ; scanning cherche une information précise.'},
      {id:'reference-words',front:'Comment retrouver le référent d’un pronom dans un texte ?',back:'Chercher un antécédent compatible en nombre, genre et sens, souvent dans la phrase précédente.'},
      {id:'inference',front:'Comment répondre à une question d’inférence ?',back:'Combiner les indices du texte et la logique, sans ajouter une information contredite ou non soutenue par le passage.'},
      {id:'connectors',front:'À quoi servent les connecteurs logiques dans un texte ?',back:'Ils indiquent le rapport entre les idées : opposition (however), cause (because), conséquence (therefore), ajout (moreover) ou concession (although).'}
    ],
    error_detection: [
      {id:'subject-verb',front:'Quelle règle d’accord appliquer au présent simple à la troisième personne du singulier ?',back:'Ajouter généralement -s au verbe lexical : he works, she flies. Après does, garder la base verbale : does he work?'},
      {id:'uncountable-nouns',front:'Quels noms courants sont indénombrables en anglais ?',back:'Advice, information, equipment, furniture et luggage sont généralement indénombrables : advice, some information.'},
      {id:'gerund-infinitive',front:'Quelle forme suit enjoy et quelle forme suit want ?',back:'Enjoy + verbe en -ing ; want + to + base verbale.'},
      {id:'comparative-agreement',front:'Comment former le comparatif de supériorité ?',back:'Adjectif court + -er + than ; adjectif long : more + adjectif + than. Attention aux formes irrégulières : good→better, bad→worse.'}
    ],
    vocab_press_society: [
      {id:'inflation',front:'Que signifient inflation et cost of living ?',back:'Inflation est la hausse générale des prix ; cost of living désigne le coût des biens et services nécessaires à la vie quotidienne.'},
      {id:'emissions',front:'Que signifient to cut/reduce emissions et to phase out ?',back:'Cut/reduce emissions = réduire les émissions ; phase out = supprimer progressivement une activité ou un produit.'},
      {id:'inequality',front:'Quelle différence entre inequality et poverty ?',back:'Inequality désigne une répartition inégale des revenus ou des ressources ; poverty désigne le manque de ressources nécessaires.'},
      {id:'trend-language',front:'Quelles expressions courantes décrivent une tendance à la hausse ou à la baisse ?',back:'Rise/increase/grow = augmenter ; fall/decline/drop = diminuer. A rise/fall in prices décrit une évolution.'}
    ],
    vocab_collocations: [
      {id:'take-collocations',front:'Donne trois collocations fréquentes avec take.',back:'Take responsibility, take a break, take part in.'},
      {id:'make-do',front:'Donne deux collocations fréquentes avec make et deux avec do.',back:'Make a decision, make progress ; do homework, do research.'},
      {id:'false-actually',front:'Que signifient actually, currently et eventually ?',back:'Actually = en fait ; currently = actuellement ; eventually = finalement / à terme.'},
      {id:'false-sensible',front:'Quelle différence entre sensible et sensitive ?',back:'Sensible = raisonnable ; sensitive = sensible au sens de réactif ou facilement affecté.'}
    ]
  }
};

// Rappels associés aux compléments scientifiques.
(function () {
  const cards = window.ENAC_EXTRA_REVIEW_CARDS;
  const add = (subject, chapter, rows) => {
    const list = cards[subject][chapter] || (cards[subject][chapter] = []);
    rows.forEach(([id, front, back]) => list.push({id:'review_' + id, front, back}));
  };
  add('mathematiques', 'logique_ensembles', [
    ['euclide','Comment calculer un PGCD par divisions successives ?','Remplacer (a,b) par (b,r), où a=bq+r et 0≤r<b. Le dernier reste non nul est le PGCD.'],
    ['bezout','Comment décrire les solutions de ax+by=c quand a et b sont premiers entre eux ?','Si (x₀,y₀) est une solution, les solutions sont (x₀+bk,y₀−ak), k entier. L’existence équivaut à pgcd(a,b) divisant c dans le cas général.']
  ]);
  add('mathematiques', 'integration', [
    ['endpoint','Comment étudier ∫₀¹ xⁿf(x) dx pour n grand si f est régulière ?','Le poids xⁿ se concentre près de 1. Pour f continue, n∫₀¹ xⁿf(x)dx → f(1). Une borne uniforme et la continuité près de 1 permettent de le justifier.']
  ]);
  add('mathematiques', 'matrices', [
    ['compatibilite','Que faire si une matrice carrée dépend d’un paramètre et que son déterminant s’annule ?','Examiner le rang de A et celui de (A|b). Le système est compatible si les rangs sont égaux. Le nombre de paramètres libres vaut n−rang(A).']
  ]);
  add('physique', 'optique', [
    ['fibre','Quelle condition fixe le cône d’acceptance d’une fibre à saut d’indice ?','Pour les rayons méridiens, n₀ sin θmax=√(n₁²−n₂²) si cette racine est ≤n₀. Le cœur doit avoir un indice supérieur à celui de la gaine.']
  ]);
  add('physique', 'chimie_transformations', [
    ['arrhenius','Comment déduire une énergie d’activation de deux constantes cinétiques ?','Pour k=A exp(−Eₐ/RT) avec A constant, Eₐ=R ln(k₂/k₁)/(1/T₁−1/T₂). Utiliser les kelvins.'],
    ['gazeux','Comment exprimer le quotient réactionnel d’un mélange de gaz parfaits ?','Chaque activité vaut pᵢ/p°. Pour A+B⇌C, Q=a(C)/(a(A)a(B)). À température fixée, comparer Q à K donne le sens favorisé.']
  ]);
  add('physique', 'circuits_avances', [
    ['spectre','Comment prévoir la sortie d’un filtre linéaire en régime établi ?','Décomposer l’entrée en sinusoïdes. Multiplier chaque amplitude par |H(jω)| et ajouter arg H(jω) à sa phase, puis sommer.'],
    ['rlcq','Comment exprimer le courant efficace d’un RLC série sous une tension efficace U ?','I=U/√[R²+(Lω−1/(Cω))²]. Il est maximal à ω₀=1/√(LC), pour U fixé et R>0.']
  ]);
  add('physique', 'thermodynamique', [
    ['vitesseqm','Quelle vitesse quadratique moyenne pour un gaz parfait de masse molaire M ?','v_rms=√(3RT/M), avec M en kg·mol⁻¹ et T en kelvins.']
  ]);
})();

window.ENAC_EXTRA_GAP_CARDS = {
  'phys-measures': [
    {id:'uncertainty-expanded',front:'Comment calculer une incertitude élargie à partir d’une incertitude-type composée ?',back:'U=k u_c, où k est le facteur d’élargissement choisi selon le niveau de confiance recherché et les hypothèses statistiques.'},
    {id:'relative-uncertainty',front:'Comment définir l’incertitude relative d’une mesure non nulle ?',back:'u_r=u(x)/|x| ; elle peut être exprimée en pourcentage en multipliant par 100.'}
  ],
  'phys-first-order': [
    {id:'capacitor-continuity',front:'Quelle grandeur reste continue aux bornes d’un condensateur lors d’une commutation sans impulsion ?',back:'La tension u_C est continue, car i_C=C du_C/dt ne peut produire un saut fini de tension sans courant impulsionnel.'},
    {id:'inductor-continuity',front:'Quelle grandeur reste continue dans une bobine idéale lors d’une commutation sans impulsion ?',back:'Le courant i_L est continu, car u_L=L di_L/dt ne peut produire un saut fini de courant sans tension impulsionnelle.'}
  ],
  'phys-oscillators': [
    {id:'damping-regimes',front:'Quels sont les trois régimes possibles d’un oscillateur amorti du second ordre ?',back:'Régime pseudo-périodique (sous-amorti), critique et apériodique (sur-amorti), selon la valeur de l’amortissement.'},
    {id:'resonance',front:'Que désigne la résonance d’un oscillateur forcé ?',back:'Une réponse d’amplitude particulièrement grande lorsque la fréquence d’excitation est proche d’une fréquence propre ; l’amortissement limite le maximum.'}
  ],
  'phys-filtering': [
    {id:'filter-slope',front:'Quelle pente asymptotique en décibels par décade a un filtre du premier ordre au-delà de sa coupure ?',back:'−20 dB/décade pour un passe-bas ; +20 dB/décade pour un passe-haut.'},
    {id:'filter-phase',front:'Quel déphasage tend vers la bande coupée pour un filtre RC du premier ordre ?',back:'Passe-bas : la phase tend vers −π/2 à haute fréquence. Passe-haut : elle tend vers +π/2 à basse fréquence.'}
  ],
  'phys-charged': [
    {id:'electric-field-motion',front:'Quel mouvement produit un champ électrique uniforme sur une charge de masse m ?',back:'Une accélération constante a=qE/m, dans le sens de E si q>0 et en sens opposé si q<0.'},
    {id:'magnetic-radius',front:'Quel est le rayon de la trajectoire circulaire d’une charge lancée perpendiculairement à un champ magnétique uniforme ?',back:'r=mv/(|q|B), si la vitesse est perpendiculaire au champ.'}
  ],
  'phys-entropy': [
    {id:'entropy-exchange',front:'Quelle expression donne l’entropie échangée lors d’un transfert réversible de chaleur ?',back:'dS_éch=δQ_rev/T à la température thermodynamique T de la frontière.'},
    {id:'entropy-universe',front:'Quelle inégalité exprime le second principe pour un système et son environnement ?',back:'La variation d’entropie totale du système et de l’environnement est positive ou nulle : ΔS_totale≥0.'}
  ],
  'phys-quantum': [
    {id:'photon-momentum',front:'Quelle quantité de mouvement associer à un photon de longueur d’onde λ ?',back:'p=h/λ, et son énergie vaut E=pc=hν.'},
    {id:'quantized-levels',front:'Que signifie la quantification de l’énergie dans un système microscopique ?',back:'Certaines valeurs d’énergie seulement sont accessibles ; les échanges peuvent se faire par quanta correspondant aux écarts entre niveaux.'}
  ],
  'phys-matter': [
    {id:'equilibrium-quotient',front:'Quel critère permet de prévoir le sens d’évolution d’un système chimique ?',back:'Comparer le quotient réactionnel Q_r à la constante d’équilibre K : le système évolue vers Q_r=K.'},
    {id:'ph-definition',front:'Comment définir le pH d’une solution aqueuse diluée ?',back:'pH=−log₁₀(a(H₃O⁺)) ; dans l’approximation usuelle des solutions diluées, pH≈−log₁₀([H₃O⁺]/c°).'}
  ],
  'phys-risk': [
    {id:'ghs-label',front:'Quelles informations essentielles lire sur l’étiquette d’un produit chimique ?',back:'Pictogrammes et mentions de danger, conseils de prudence, identification du produit et coordonnées du fournisseur ; consulter aussi la fiche de données de sécurité.'},
    {id:'electrical-safety',front:'Quelles précautions réduire le risque électrique au laboratoire ?',back:'Utiliser un matériel adapté et en bon état, éviter toute manipulation avec les mains mouillées, couper l’alimentation avant intervention et respecter les consignes de protection.'}
  ]
};
