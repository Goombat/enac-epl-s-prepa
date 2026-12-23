// Capacités et résultats de référence. Les compléments sont affichés dans les cours.
(function () {
  const maths = {
    complexes:['Passer d’une forme à l’autre et interpréter un quotient d’affixes.','Formule de Moivre','Pour \\(n\\) entier, \\((re^{i\\theta})^n = r^n e^{in\\theta}\\) lorsque \\(r > 0\\).','Pour \\(z = 1+i\\), \\(z^2 = 2i\\).'],
    suites:['Étudier une suite par récurrence et justifier sa convergence.','Théorème de convergence monotone','Une suite réelle croissante et majorée converge. Sa limite est son supremum.','Si \\(u_0 = 0\\) et \\(u_{n+1} = \\frac{u_n+2}{2}\\), la suite croît, reste \\(\\le 2\\) et tend vers \\(2\\).'],
    fonctions:['Vérifier les hypothèses d’un théorème de continuité ou de dérivation.','Théorème des valeurs intermédiaires','Une fonction continue sur \\([a,b]\\) prend toute valeur comprise entre \\(f(a)\\) et \\(f(b)\\). La stricte monotonie assure l’unicité.','Pour \\(x^2 - 2\\) sur \\([1,2]\\), il existe une unique racine.'],
    dl:['Choisir un ordre de développement compatible avec le calcul de limite.','Développement limité de l’exponentielle','Au voisinage de \\(0\\), \\(e^x = 1 + x + \\frac{x^2}{2} + o(x^2)\\). Un équivalent ne se substitue pas librement dans une différence.','\\(\\frac{e^x - 1 - x}{x^2}\\) tend vers \\(\\frac{1}{2}\\).'],
    integration:['Choisir entre intégration par parties et changement de variable.','Intégration par parties','Pour \\(u\\) et \\(v\\) de classe \\(C^1\\) sur \\([a,b]\\), \\(\\int_a^b uv\' = [uv]_a^b - \\int_a^b u\'v\\).','\\(\\int_0^1 x e^x\\,dx = [xe^x]_0^1 - [e^x]_0^1 = 1\\).'],
    equadiff:['Résoudre une équation linéaire et utiliser la condition initiale.','Équation linéaire du premier ordre','Pour \\(a\\) et \\(b\\) continues sur un intervalle, \\(y\'+a(x)y=b(x)\\) admet une unique solution avec une valeur initiale donnée dans cet intervalle.','\\(y\'+2y=0\\) et \\(y(0)=3\\) donnent \\(y=3e^{-2x}\\).'],
    series:['Choisir un critère de convergence et préciser ses hypothèses.','Comparaison des séries positives','Si \\(0 \\le u_n \\le v_n\\) à partir d’un rang et si \\(\\sum v_n\\) converge, alors \\(\\sum u_n\\) converge.','Pour \\(n \\ge 1\\), \\(\\frac{1}{n^2+n} \\le \\frac{1}{n^2}\\), donc la série converge.'],
    algebre_lineaire:['Déterminer noyau, image et rang d’une application linéaire.','Théorème du rang','Pour \\(f : E \\to F\\) linéaire avec \\(E\\) de dimension finie, \\(\\dim E = \\dim\\operatorname{Ker} f + \\operatorname{rg} f\\).','Une application de \\(\\mathbb{R}^3\\) vers \\(\\mathbb{R}^2\\) de rang \\(2\\) a un noyau de dimension \\(1\\).'],
    matrices:['Résoudre un système et contrôler la compatibilité des dimensions.','Inversibilité','Une matrice carrée est inversible si et seulement si son déterminant est non nul.','La matrice diagonale \\(\\operatorname{diag}(2,3)\\) a pour inverse \\(\\operatorname{diag}(1/2,1/3)\\).'],
    reduction:['Tester la diagonalisabilité à partir des sous-espaces propres.','Critère de diagonalisation','Un endomorphisme en dimension finie est diagonalisable sur le corps considéré si l’espace admet une base de vecteurs propres.','La matrice \\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\) a un seul sous-espace propre de dimension \\(1\\) et n’est pas diagonalisable.'],
    probabilites:['Construire une loi, conditionner et calculer une espérance.','Formule des probabilités totales','Pour une partition \\((A_i)\\) finie avec \\(P(A_i)>0\\), \\(P(B)=\\sum_i P(B\\mid A_i)P(A_i)\\).','Si deux urnes équiprobables donnent rouge avec probabilités \\(1/2\\) et \\(1/4\\), \\(P(\\text{rouge})=3/8\\).'],
    logique_ensembles:['Nier une proposition quantifiée et construire un contre-exemple.','Contraposée','L’implication \\(P \\Rightarrow Q\\) est équivalente à \\(\\neg Q \\Rightarrow \\neg P\\).','La négation de « pour tout \\(x\\), \\(f(x) \\ge 0\\) » est « il existe \\(x\\) tel que \\(f(x) \\lt 0\\) ».'],
    calcul_trigo:['Transformer une expression et contrôler les conditions de définition.','Identité trigonométrique','Pour tout réel \\(x\\), \\(\\cos^2 x+\\sin^2 x=1\\). Les formules d’addition donnent \\(\\cos(a+b)=\\cos a\\cos b-\\sin a\\sin b\\).','\\(\\cos(2x)=2\\cos^2 x-1\\).'],
    polynomes:['Déterminer la multiplicité d’une racine et factoriser.','Théorème de factorisation','Pour un polynôme \\(P\\), \\(P(a)=0\\) si et seulement si \\(X-a\\) divise \\(P\\).','\\(X^2-3X+2=(X-1)(X-2)\\).'],
    geometrie_euclidienne:['Calculer une projection orthogonale et justifier une borne.','Inégalité de Cauchy-Schwarz','Dans un espace euclidien, \\(|\\langle u,v\\rangle| \\le \\|u\\|\\|v\\|\\), avec égalité si les vecteurs sont liés.','Pour \\(v\\) non nul, la projection de \\(u\\) sur \\(\\mathbb{R}v\\) vaut \\(\\frac{\\langle u,v\\rangle}{\\|v\\|^2}v\\).']
  };
  const physique = {
    cinematique:['Décrire un mouvement dans un référentiel choisi.','Dérivation du vecteur position','Dans une base cartésienne fixe, \\(\\vec v = \\frac{d\\vec r}{dt}\\) et \\(\\vec a = \\frac{d\\vec v}{dt}\\).','Pour \\(x=\\frac{at^2}{2}\\) avec \\(a\\) constant, \\(v_x=at\\).'],
    dynamique:['Isoler un système et projeter les forces.','Principe fondamental de la dynamique','Dans un référentiel galiléen, pour une masse constante, \\(\\sum\\vec F = m\\vec a\\).','Sans frottement sur un plan incliné d’angle \\(\\alpha\\), l’accélération tangentielle vaut \\(g\\sin\\alpha\\).'],
    quantite_mouvement:['Établir un bilan de quantité de mouvement.','Théorème de la quantité de mouvement','Dans un référentiel galiléen, \\(\\frac{d\\vec P}{dt}\\) est la résultante des forces extérieures pour un système matériel fermé.','Si la résultante extérieure est nulle, \\(\\vec P\\) est constante.'],
    forces_centrales:['Identifier les invariants d’un mouvement central.','Conservation du moment cinétique','Si le moment de la force résultante en \\(O\\) est nul, le moment cinétique en \\(O\\) se conserve dans un référentiel galiléen où \\(O\\) est fixe.','Une force dirigée vers \\(O\\) a un moment nul en \\(O\\).'],
    solides:['Relier vitesse angulaire et énergie de rotation.','Énergie de rotation','Pour un solide tournant autour d’un axe fixe, \\(E_c = \\frac{J_\\Delta\\omega^2}{2}\\).','En roulement sans glissement sur un plan fixe, \\(v_G = R\\omega\\) en valeur pour une roue circulaire.'],
    optique:['Construire une image et vérifier les signes des distances.','Relation de conjugaison','Pour une lentille mince dans l’air en conditions de Gauss, \\(\\frac{1}{\\overline{OA\'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f\'}\\), avec distances algébriques orientées.','Un objet à l’infini donne une image dans le plan focal image.'],
    thermodynamique:['Relier les variables d’état et vérifier leurs unités.','Gaz parfait','Pour \\(n\\) moles de gaz parfait à l’équilibre, \\(PV=nRT\\) avec \\(T\\) en kelvins.','À température constante, doubler \\(V\\) divise \\(P\\) par deux pour \\(n\\) fixé.'],
    thermo_bilans:['Écrire les bilans d’énergie et d’entropie avec une convention explicite.','Premier principe','Pour un système fermé au repos macroscopique, \\(\\Delta U = W + Q\\) si \\(W\\) et \\(Q\\) sont reçus et si l’énergie mécanique macroscopique ne varie pas.','Dans une enceinte rigide sans autre travail, \\(\\Delta U=Q\\).'],
    electrocinetique:['Établir les lois des nœuds et des mailles.','Lois de Kirchhoff','En approximation des régimes quasi stationnaires, la somme algébrique des courants à un nœud est nulle.','Deux résistances en série portent le même courant.'],
    electromagnetisme:['Déterminer la direction d’un champ et interpréter un flux.','Flux magnétique','Pour un champ uniforme sur une surface plane orientée, \\(\\Phi = \\vec B\\cdot\\vec S = BS\\cos\\theta\\).','Si le champ est tangent à la surface, le flux est nul.'],
    induction:['Déterminer le signe d’une force électromotrice induite.','Loi de Faraday','Pour un circuit orienté, la force électromotrice induite vaut \\(e = -\\frac{d\\Phi}{dt}\\), avec une orientation cohérente du flux.','Si \\(\\Phi\\) augmente linéairement de \\(2\\,\\mathrm{Wb/s}\\), \\(e=-2\\,\\mathrm{V}\\).'],
    ondes:['Relier retard, célérité et longueur d’onde.','Relation de dispersion usuelle','Pour une onde sinusoïdale de célérité de phase \\(c\\), \\(c=\\lambda f\\).','À \\(340\\,\\mathrm{m/s}\\) et \\(680\\,\\mathrm{Hz}\\), \\(\\lambda=0{,}50\\,\\mathrm{m}\\).'],
    fluides:['Énoncer les conditions d’application de Bernoulli.','Relation de Bernoulli','Dans un écoulement stationnaire, incompressible et non visqueux soumis à la pesanteur, \\(P+\\frac{1}{2}\\rho v^2+\\rho gz\\) est constant le long d’une ligne de courant.','À altitude égale, une vitesse plus grande correspond à une pression plus faible sur cette ligne.'],
    mesures:['Évaluer une incertitude sur une moyenne et comparer un résultat.','Propagation au premier ordre','Pour des entrées indépendantes et une fonction différentiable, \\(u(f)^2 \\simeq \\sum_i\\left(\\frac{\\partial f}{\\partial x_i}\\right)^2 u(x_i)^2\\).','Pour \\(f=x+y\\) et \\(u(x)=u(y)=0{,}1\\), \\(u(f)\\simeq 0{,}14\\).'],
    circuits_avances:['Prévoir le régime transitoire et la réponse fréquentielle.','Réponse du circuit RC','Pour un RC série soumis à une tension constante \\(E\\), \\(u_C(t)=E+[u_C(0)-E]e^{-t/(RC)}\\), pour \\(t\\ge 0\\).','À \\(t=RC\\) et \\(u_C(0)=0\\), \\(u_C\\simeq 0{,}63E\\).'],
    charges_champs:['Décomposer la force de Lorentz et vérifier son travail.','Force de Lorentz','Une charge \\(q\\) de vitesse \\(\\vec v\\) dans les champs \\(\\vec E\\) et \\(\\vec B\\) subit \\(\\vec F=q(\\vec E+\\vec v\\times\\vec B)\\). La partie magnétique est perpendiculaire à \\(\\vec v\\).','Si \\(\\vec v\\) est parallèle à \\(\\vec B\\), la composante magnétique est nulle.'],
    entropie:['Distinguer entropie échangée et créée.','Second principe','Pour un système fermé, \\(\\Delta S=S_{\\text{échangée}}+S_{\\text{créée}}\\) avec \\(S_{\\text{créée}} \\ge 0\\).','Un système isolé irréversible voit son entropie augmenter.'],
    quantique:['Relier énergie et fréquence d’un photon.','Relation de Planck','Un photon de fréquence \\(\\nu\\) porte une énergie \\(E=h\\nu\\). Dans le vide, \\(E=\\frac{hc}{\\lambda}\\).','Doubler \\(\\nu\\) double \\(E\\).'],
    chimie_transformations:['Construire un tableau d’avancement et identifier le limitant.','Avancement maximal','Pour des réactifs de quantités initiales \\(n_i\\) et coefficients positifs \\(a_i\\), \\(\\xi_{\\max} = \\min_i\\frac{n_i}{a_i}\\). L’équilibre peut être atteint avant cette limite.','Avec \\(4\\,\\mathrm{mol}\\) de \\(\\mathrm{A}\\) et \\(3\\,\\mathrm{mol}\\) de \\(\\mathrm{B}\\) pour \\(2\\,\\mathrm{A}+\\mathrm{B}\\to\\mathrm{C}\\), \\(\\xi_{\\max}=2\\,\\mathrm{mol}\\).'],
    chimie_aqueuse:['Équilibrer une demi-équation et identifier une réaction acide-base.','Définition de Brønsted','Un acide cède un proton et une base le capte. Les deux membres d’un couple conjugué diffèrent d’un proton.','\\(\\mathrm{NH_4^+}\\) et \\(\\mathrm{NH_3}\\) constituent un couple acide-base.'],
    securite_mesures:['Préparer un protocole, identifier les risques et analyser les résidus.','Analyse des résidus','Un résidu est la différence entre une mesure et la valeur prédite par le modèle. Sa structure peut révéler un biais.','Des résidus courbés autour de zéro invitent à revoir un modèle linéaire.']
  };
  const english = {
    grammar_tenses:['Choisir un temps à partir du contexte.','Present perfect','Have/has + participe passé relie une situation passée au présent.','She has lived here since 2020.'],
    grammar_modals:['Exprimer possibilité, obligation et déduction.','Modal perfect','Modal + have + participe passé exprime notamment une déduction ou possibilité passée.','He must have left signifie qu’on déduit son départ.'],
    grammar_articles:['Choisir article et déterminant selon le référent.','Article zéro','Les noms pluriels ou indénombrables employés au sens général peuvent se passer d’article.','Air is essential to life.'],
    grammar_relatives:['Identifier le référent d’une relative.','Relative déterminative','Une relative déterminative précise le référent et ne se sépare généralement pas par des virgules.','The aircraft that landed early is waiting.'],
    grammar_prepositions:['Reconnaître les associations verbe-préposition.','Préposition suivie de -ing','Lorsqu’un verbe suit une préposition, il prend généralement la forme en -ing.','She is interested in learning.'],
    grammar_conditionals:['Distinguer hypothèse présente et passée.','Troisième conditionnel','If + past perfect, would have + participe passé décrit une conséquence passée hypothétique.','If we had left earlier, we would have arrived on time.'],
    grammar_passive:['Transformer une phrase en conservant le temps.','Voix passive','Be au temps voulu + participe passé place le complément d’objet en position de sujet.','They inspected it devient It was inspected.'],
    grammar_advanced:['Reconnaître les inversions et les constructions complexes.','Inversion après un adverbe négatif','En tête de phrase, never ou rarely peut entraîner l’inversion auxiliaire-sujet.','Never have I seen such a delay.'],
    vocab_general:['Déduire le sens d’un mot de son contexte.','Polysémie','Un mot peut avoir plusieurs sens selon ses compléments.','A flight delay et a delay in payment emploient delay dans deux contextes.'],
    vocab_aviation:['Employer le vocabulaire aéronautique en contexte.','Airspeed et ground speed','Airspeed désigne la vitesse par rapport à l’air, ground speed celle par rapport au sol.','A headwind can reduce ground speed at a given airspeed.'],
    reading_comprehension:['Identifier idée principale, référents et détails explicites.','Justification textuelle','Une réponse doit être soutenue par le texte et respecter les nuances des modalisateurs.','May indique une possibilité, tandis que must peut exprimer une obligation ou une déduction.'],
    error_detection:['Repérer une erreur d’accord ou de construction.','Accord sujet-verbe','Au présent simple, un sujet singulier à la troisième personne commande généralement la terminaison -s.','The list of delays is long.'],
    vocab_press_society:['Distinguer faits, opinions et prévisions.','Discours rapporté dans la presse','Des verbes comme claim, report et estimate indiquent la nature de l’information attribuée.','Analysts estimate that demand may rise.'],
    vocab_collocations:['Associer les mots selon l’usage.','Collocations','Certaines associations sont conventionnelles et doivent être apprises en contexte.','Make a decision et take responsibility sont des associations usuelles.']
  };
  const furtherResults = {
    fonctions:['Théorème des accroissements finis', 'Si \\(f\\) est continue sur \\([a,b]\\) et dérivable sur \\(]a,b[\\), avec \\(a \\lt b\\), il existe \\(c \\in ]a,b[\\) tel que \\(f(b)-f(a)=(b-a)f\'(c)\\).'],
    suites:['Théorème des gendarmes', 'Si \\(u_n \\le v_n \\le w_n\\) à partir d’un rang et si \\(u_n\\) et \\(w_n\\) tendent vers \\(\\ell\\), alors \\(v_n\\) tend vers \\(\\ell\\).'],
    integration:['Théorème fondamental', 'Si \\(f\\) est continue sur un intervalle et \\(a\\) appartient à cet intervalle, \\(F(x)=\\int_a^x f(t)\\,dt\\) est dérivable et \\(F\'(x)=f(x)\\).'],
    series:['Série géométrique', 'Pour \\(|q| \\lt 1\\), \\(\\sum_{n=0}^{\\infty} q^n = \\frac{1}{1-q}\\). Pour \\(|q| \\ge 1\\), le terme général ne tend pas vers zéro.'],
    polynomes:['Racines et dérivées', 'Une racine \\(a\\) est de multiplicité au moins \\(2\\) si \\(P(a)=P\'(a)=0\\) pour un polynôme non nul.'],
    algebre_lineaire:['Théorème de la base incomplète', 'Dans un espace de dimension finie, toute famille libre peut être complétée en une base.'],
    geometrie_euclidienne:['Inégalité triangulaire', 'Pour tous \\(u\\) et \\(v\\), \\(\\|u+v\\| \\le \\|u\\|+\\|v\\|\\).'],
    probabilites:['Formule de Bayes', 'Si \\(P(A)>0\\) et \\(P(B)>0\\), \\(P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}\\).'],
    thermo_bilans:['Convention de signe', 'Un travail reçu est positif. Pour une compression quasi statique sous pression extérieure \\(P_{\\mathrm{ext}}\\), le travail de pression élémentaire reçu est \\(\\delta W=-P_{\\mathrm{ext}}\\,dV\\).'],
    circuits_avances:['Résonance', 'Dans un RLC série sinusoïdal idéal avec \\(R>0\\), l’amplitude du courant est maximale à \\(\\omega_0=\\frac{1}{\\sqrt{LC}}\\) pour une amplitude de tension fixée.'],
    chimie_transformations:['Équilibre chimique', 'À température fixée, pour une réaction donnée, \\(Q=K\\) à l’équilibre thermodynamique lorsque les espèces concernées sont présentes et que l’équilibre est accessible.']
  };
  for (const [chapters, entries] of [
    [window.SCIENCE_DATA?.mathematiques?.chapters, maths],
    [window.SCIENCE_DATA?.physique?.chapters, physique],
    [window.ENGLISH_DATA?.english?.chapters, english]
  ]) {
    for (const chapter of chapters || []) {
      const entry = entries[chapter.id];
      if (!entry) continue;
      const [capacity, title, result, example] = entry;
      chapter.theory = (chapter.theory || '') +
        '<section class="course-complement"><h3>Compétence à travailler</h3><p>' + capacity +
        '</p><h3>' + title + '</h3><p>' + result + '</p><p><strong>Application guidée</strong> — ' + example + '</p></section>';
      const additional = furtherResults[chapter.id];
      if (additional) chapter.theory += '<h3>' + additional[0] + '</h3><p>' + additional[1] + '</p>';
    }
  }
})();
