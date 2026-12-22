# Revue des cours pour EPL/S

## Périmètre

La référence de travail est le programme de [mathématiques PCSI](https://cache.media.education.gouv.fr/file/SPE1-MEN-MESRI-4-2-2021/65/0/spe780_annexe_1373650.pdf) et la partie physique du [programme MPSI](https://cache.media.education.gouv.fr/file/SPE1-MEN-MESRI-4-2-2021/64/8/spe779_annexe_1373648.pdf). La [notice ENAC 2026](https://concours.enac.fr/concours/c13608/N_fr_NOTICE_EPLS_2026.pdf) indique les filières de référence. Le choix du parcours de ce site exclut la chimie et la sécurité au laboratoire des domaines obligatoires. Les chapitres correspondants restent disponibles en option.

## Mathématiques

| Domaine | Points travaillés dans les cours et exercices |
|---|---|
| Logique et ensembles | Négation des quantificateurs, ordre des quantificateurs, injections et contre-exemples. Chapitre logique. |
| Calcul et trigonométrie | Signes, encadrements, angles et racines complexes. Chapitres calcul et complexes. |
| Analyse | Continuité, valeurs intermédiaires, accroissements finis, fonctions réciproques et équations différentielles. Chapitres fonctions et équations différentielles. |
| Suites et asymptotique | Intervalle stable, contraction, équivalents, développement local de Taylor–Young et borne globale de Taylor–Lagrange. Chapitres suites et développements limités. |
| Intégration et séries | Intégration par parties, comparaison, dérivation sous l’intégrale avec hypothèses, séries positives et sommes télescopiques. |
| Algèbre | Systèmes paramétrés, rang, noyau, déterminant, changement de base et reste polynomial. Chapitres matrices, algèbre linéaire et polynômes. |
| Géométrie et probabilités | Projection, dénombrement, conditionnement, indépendance et variance totale. Chapitres géométrie euclidienne et probabilités. |
| Deux variables | Gradient, dérivée composée et plan tangent. Chapitre fonctions de deux variables. |

La réduction générale reste en approfondissement. Pour une différence de deux équivalents, développer assez loin avant de simplifier. Pour Taylor–Lagrange, borner la dérivée d’ordre n+1 sur tout le segment considéré.

## Physique

| Domaine | Points travaillés dans les cours et exercices |
|---|---|
| Mesures | Incertitudes A et B, propagation pour entrées indépendantes, ajustement et lecture des résidus. Chapitre mesures. |
| Mécanique | Bases polaires, bilans de Newton et d’énergie, mouvement central, rotation et petites oscillations. |
| Optique et ondes | Conjugaison, grandissement, positions de Bessel, retard, interférences et diffraction. |
| Électricité et filtrage | Lois de circuit, transitoires RC et RLC, résonance, Bode en amplitude et phase, harmoniques et approximations intégratrice et dérivatrice. |
| Thermodynamique | Gaz parfait, travail reçu, premier et second principes, détente irréversible et rendement. |
| Électromagnétisme | Force de Lorentz, mouvement chargé, flux, loi de Faraday et bilan énergétique de l’induction. |
| Quantique | Relations de de Broglie et de Heisenberg, dispersion, photons et niveaux de Bohr. |

## Comparaison aux annales

Les sujets accessibles ci-dessous servent à apprécier les types de raisonnement. Les exercices ajoutés au site sont originaux. Les situations liées demandent de réutiliser un résultat, comme dans les groupes de questions des sujets.

- Mathématiques [2022](https://annales-epl.fr/wp-content/uploads/2024/01/Enonce-Math-EPL-2022.pdf), [2023](https://annales-epl.fr/wp-content/uploads/2024/01/Enonce-Math-EPL-2023.pdf), [2024](https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf). Les suites, quantificateurs, sommes et problèmes liés motivent les exercices de justification et de calcul asymptotique.
- Physique [2022](https://annales-epl.fr/wp-content/uploads/2024/12/Enonce-ENAC-Physique-2022.pdf), [2023](https://annales-epl.fr/wp-content/uploads/2024/12/Enonce-ENAC-physique-2023.pdf), [2024](https://annales-epl.fr/wp-content/uploads/2024/12/Enonce-ENAC-physique-2024.pdf). Les groupes de cinématique, dynamique, circuits, optique et thermodynamique inspirent les problèmes à étapes.

Les sujets sont des copies hébergées par un tiers. Une réponse de QCM et une association à un domaine ne suffisent pas à certifier toutes les capacités du programme. La pratique expérimentale et la rédaction de démonstrations demandent une évaluation complémentaire. La difficulté des exercices ajoutés n’a pas été étalonnée sur des passations de candidats.

## Contrôles

`node check-cours-scientifiques.js` vérifie le périmètre, le nombre minimal de questions ciblées et plusieurs calculs. Les contrôles existants restent disponibles avec `node check-content.js`, `node check-science.js` et `node check-logic.js`.
