# Repères scientifiques par chapitre

Ce document indique les notions à maîtriser et les hypothèses à contrôler. Les intitulés renvoient aux chapitres de l’application. Les références officielles et les limites de la comparaison figurent dans [l’audit scientifique](AUDIT_SCIENTIFIQUE.md).

## Mathématiques PCSI

| Chapitre | Résultat ou capacité à mobiliser |
|---|---|
| Raisonnement et ensembles | Nier une proposition quantifiée en échangeant ∀ et ∃ et en niant la relation. Distinguer une implication de sa réciproque. |
| Calcul algébrique et trigonométrie | Factoriser avant de simplifier en conservant les exclusions. Utiliser les formules d’addition et les sommes finies. |
| Nombres complexes | Passer de la forme algébrique à la forme exponentielle pour z ≠ 0. Résoudre zⁿ=w en distinguant w=0 et w≠0. |
| Suites numériques | Justifier la convergence d’une suite monotone et majorée. Pour une récurrence uₙ₊₁=f(uₙ), établir la convergence avant de résoudre l’équation du point fixe. |
| Fonctions d’une variable | Appliquer le théorème des valeurs intermédiaires à une fonction continue sur un segment. Pour Rolle, vérifier aussi l’égalité des valeurs aux bornes et la dérivabilité à l’intérieur. |
| Développements limités | Fixer l’ordre et le point du développement. Pour composer, contrôler les termes qui contribuent à l’ordre recherché. Une équivalence ne se substitue pas librement dans une différence. |
| Intégration | Vérifier les bornes, le signe et la régularité pour un changement de variable ou une intégration par parties. Relier une somme de Riemann à l’intégrale d’une fonction continue. |
| Équations différentielles | Résoudre l’équation homogène et chercher une solution particulière. En cas de résonance, adapter la forme de la solution particulière puis imposer les conditions initiales. |
| Séries numériques | Pour des termes positifs, comparer à une série de référence. Une série absolument convergente converge. Le critère de d’Alembert ne conclut pas lorsque la limite du rapport vaut 1. |
| Algèbre linéaire | Relier noyau, image et rang en dimension finie. Pour u de E dans F, dim E=dim ker u+rg u. Vérifier l’indépendance d’une famille avant de la déclarer base. |
| Matrices et déterminants | Pour une matrice carrée, det A ≠ 0 équivaut à l’inversibilité. En présence d’un paramètre, traiter séparément les valeurs qui annulent un pivot ou le déterminant. |
| Probabilités | Calculer une probabilité conditionnelle avec un événement conditionnant de probabilité non nulle. Pour X,Y, V(X+Y)=V(X)+V(Y)+2Cov(X,Y) lorsque les moments existent. |
| Polynômes et fractions rationnelles | Utiliser la division euclidienne, la multiplicité et l’évaluation aux racines. Par exemple, le reste de (1+X)⁶ modulo X²+1 vaut −8X. |
| Géométrie euclidienne | Utiliser Cauchy-Schwarz, la projection orthogonale et la distance. La projection sur un vecteur non nul v est ⟨x,v⟩v/⟨v,v⟩. |
| Fonctions de deux variables | Pour une fonction C¹, calculer le gradient, la dérivée composée et le plan tangent. Un extremum local intérieur impose un gradient nul, sans garantir la réciproque. Le problème des points critiques traite les trois cas |a| inférieur, égal ou supérieur à 1. |
| Réduction des endomorphismes | Approfondissement. Les valeurs propres et la diagonalisation générale ne sont pas exigées en PCSI. Les questions correspondantes sont écartées des examens blancs. |

## Physique-chimie MPSI

| Chapitre | Résultat ou capacité à mobiliser |
|---|---|
| Cinématique du point | Dériver le vecteur position pour obtenir vitesse et accélération. En coordonnées polaires planes, aᵣ=r″−rθ′² et aθ=rθ″+2r′θ′. |
| Dynamique du point | Choisir le système et le référentiel galiléen, dresser le bilan des forces et appliquer la deuxième loi de Newton. Examiner la limite d’un modèle de frottement. |
| Forces centrales et gravitation | Conserver le moment cinétique pour une force centrale. Étudier l’énergie effective et vérifier les conditions d’un mouvement circulaire. |
| Optique géométrique | Employer les distances algébriques en conditions de Gauss. Distinguer objet et image réels ou virtuels. Pour la lunette de Galilée afocale, la séparation vaut f₁′+f₂′ avec f₂′ négative. |
| Thermodynamique | Pour un gaz parfait, PV=nRT et U ne dépend que de T à quantité fixée. Les relations à capacités thermiques constantes demandent cette hypothèse. |
| Électrocinétique | Appliquer les lois de nœuds et de mailles. Respecter la continuité de la tension du condensateur et du courant de la bobine idéale en l’absence d’impulsions. |
| Champs | Pour une charge dans des champs uniformes, utiliser F=q(E+v×B). La force magnétique ne fournit aucune puissance à la particule. Les développements généraux de l’électrostatique dépassent les situations de base MPSI. |
| Ondes et interférences | Relier retard et déphasage. Pour des sources cohérentes, relier la différence de chemin optique à la phase et vérifier les conditions d’interférence. |
| Quantité de mouvement | Pour un système fermé, relier la quantité de mouvement totale à la vitesse du centre de masse. La conservation exige que la résultante extérieure soit nulle ou négligeable pendant la durée considérée. |
| Mécanique du solide | Pour une rotation autour d’un axe fixe, utiliser Jθ″ comme somme des moments selon cet axe et Jθ′²/2 comme énergie cinétique. Le roulement composé est proposé en approfondissement. |
| Induction | Fixer l’orientation du contour avant d’appliquer e=−dΦ/dt. Dans les circuits couplés, conserver des conventions cohérentes pour les termes mutuels et vérifier le bilan de puissance. |
| Bilans thermodynamiques | Avec les échanges reçus positifs, ΔU=W+Q pour un système fermé sans variation d’énergie macroscopique. La loi de Laplace s’applique à une transformation adiabatique réversible d’un gaz parfait à capacités constantes. |
| Mesures et incertitudes | Distinguer dispersion et incertitude sur une moyenne. Pour deux mesures indépendantes, comparer leur écart à √(u₁²+u₂²). |
| Circuits et filtrage | Exploiter les impédances en régime sinusoïdal établi. Pour un passe-bas RC, H=1/(1+jωRC). Pour des harmoniques orthogonales, le carré de la valeur efficace totale est la somme des carrés des valeurs efficaces. |
| Particules chargées | Si v est perpendiculaire à un champ B uniforme, la trajectoire est circulaire dans le modèle non relativiste et son rayon vaut mv/(|q|B). |
| Second principe | Écrire ΔS=Séch+Scréée avec Scréée≥0. Pour un système fermé adiabatique, Séch=0. Le rendement maximal d’un moteur ditherme dépend des températures absolues des sources. |
| Quantique | Relier E=hν et λ=h/p aux observations. Dans le modèle de Bohr de l’hydrogène, Eₙ≈−13,6 eV/n². La fonction d’onde s’interprète qualitativement en termes de probabilité. |
| Transformations chimiques | Construire le tableau d’avancement et comparer Qᵣ à K à température donnée. Pour un ordre 1, t½=ln 2/k. La loi d’Arrhenius relie ln k à 1/T. |
| Transformations aqueuses et structure | Utiliser les diagrammes de prédominance, le produit de solubilité et les potentiels de réduction. La relation de Nernst permet de lire les pentes des frontières redox à activités fixées. Pour une maille CFC, compter les contributions des atomes et des sites. |
| Sécurité et démarche expérimentale | Choisir un protocole, estimer les incertitudes, comparer modèle et mesure et identifier les limites. La pratique des appareils exige une séance expérimentale. |
| Mécanique des fluides | Approfondissement. Bernoulli relie pression, vitesse et altitude le long d’une ligne de courant pour un écoulement parfait, stationnaire et incompressible. Comparer deux lignes exige une constante commune. |

## Exemples de contrôle

- Matrices avec paramètre, dans approfondissement_parametre. Pour A(t) de diagonale 1 et de coefficients hors diagonale t, det A=(1−t)²(1+2t). Les valeurs t=1 et t=−1/2 rendent la matrice singulière.
- Points critiques, dans approfondissement_points_critiques. Pour fₐ=x²+2axy+y², écrire fₐ=(x+ay)²+(1−a²)y². Cette identité distingue minimum strict, minimum non strict et changement de signe.
- Équilibre gazeux, dans approfondissement_equilibre_gaz. La diminution du volume modifie le quotient à quantités fixées. Il faut ensuite résoudre une nouvelle équation d’équilibre et conserver une racine physiquement admissible.
- Euler explicite, dans approfondissement_euler_rc. Le facteur d’erreur est 1−h/τ. Pour le départ x₀=0, la convergence exige 0<h<2τ.
- Bobines couplées, dans approfondissement_bobines_couplees. Le terme d’impédance réfléchie doit avoir une partie réelle positive pour un secondaire résistif passif.

Ces repères sont des critères de relecture et d’entraînement. Ils ne constituent pas une certification individuelle de toutes les propositions de la banque.
