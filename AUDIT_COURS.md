# Audit pédagogique des cours

La comparaison scientifique avec les programmes de 2021 et des annales EPL/S figure dans [AUDIT_SCIENTIFIQUE.md](AUDIT_SCIENTIFIQUE.md). Les chiffres et références historiques ci-dessous précèdent cette revue.

## Compléments de cours

Les 50 chapitres affichent désormais une capacité observable, un résultat ou une règle et une application guidée. Des résultats supplémentaires précisent notamment les hypothèses du théorème des accroissements finis, de la comparaison des séries et de la formule de Bayes. Le lien du programme officiel MPSI a été corrigé.

Le contrôle automatique vérifie la présence des compléments et la structure des 749 QCM. Il ne valide pas chaque solution ni la maîtrise pratique des capacités expérimentales. Les domaines partiels restent signalés dans le programme.

## Mise à jour locale du 21 décembre 2026

Des compléments introductifs de physique-chimie, cinq exercices de synthèse et deux questions de compréhension anglaise portent la banque à 749 QCM. Les domaines marqués partiels restent signalés comme tels. Les liens de certaines questions anciennes sont établis au niveau du domaine et demandent une validation pédagogique individuelle. Le contrôle automatique porte sur la structure des données, avec une vérification du programme et de la syntaxe. La relecture scientifique exhaustive et la confrontation aux annales restent à terminer.

## Verdict

Les cours et QCM ont été largement enrichis pour couvrir les grands axes des programmes **PCSI (Mathématiques)**, **MPSI (Physique)** et **Anglais ENAC** : le site regroupe désormais **15 chapitres de mathématiques (257 QCM)**, **13 chapitres de physique (223 QCM)** et **14 chapitres d’anglais (229 QCM)**, soit **709 QCM corrigés**, dont **66 de niveau 3**.

L’ENAC indique que les écrits de mathématiques et de physique se fondent respectivement sur les programmes PCSI et MPSI de première année. En anglais, l’écrit évalue le vocabulaire et les structures de la langue sur des sujets pratiques ou d’actualité. Les fiches restent des synthèses ciblées de révision (à compléter par des annales officielles chronométrées et la pratique orale pour l’admission).

## Couverture observée

| Matière | Chapitres présents | Pistes d'approfondissement continu |
|---|---|---|
| Mathématiques PCSI (15 chapitres) | Raisonnement et ensembles, Calcul algébrique et trigonométrie, Polynômes et fractions rationnelles, Nombres complexes, Suites numériques, Fonctions d'une variable réelle, Développements limités, Intégration, Équations différentielles, Séries numériques, Algèbre linéaire, Matrices et déterminants, Réduction des endomorphismes, Géométrie euclidienne, Probabilités | Confrontation régulière aux annales officielles ENAC et ajout de séries d'exercices de synthèse multi-chapitres |
| Physique MPSI (13 chapitres) | Cinématique du point, Dynamique du point, Quantité de mouvement et systèmes, Mécanique du solide, Forces centrales et gravitation, Optique géométrique, Thermodynamique, Bilans et transformations thermo, Électrocinétique, Électrostatique et Magnétostatique, Induction électromagnétique, Ondes et interférences, Mécanique des fluides | Travaux pratiques / méthodes expérimentales (incertitudes, protocoles) et exercices de synthèse multi-domaines |
| Anglais (14 chapitres) | Temps, Modaux, Articles & déterminants, Relatives & pronoms, Prépositions & phrasal verbs, Conditionnels & Wish, Voix passive & discours indirect, Structures avancées, Vocabulaire général & idiomes, Vocabulaire aéronautique, Presse/Société/Environnement, Collocations & faux amis, Compréhension écrite, Détection d'erreurs | Compréhension orale (écoute audio avec accents variés pour préparer l'oral d'admission) |

Cette liste est un audit de structure des chapitres visibles, pas une validation ligne par ligne de chaque propriété. Les chapitres présents doivent encore être relus et confrontés aux annales pour vérifier les hypothèses, conventions et niveaux de détail.

## Fiabilisation et matériel de révision

- Les 709 QCM chargés par la page ont été contrôlés sur leur structure : chaque question a un identifiant unique, cinq choix, une ou deux réponses correctes dont l’index existe, et une explication renseignée. Ce contrôle ne garantit pas à lui seul la justesse scientifique de chaque correction.
- Le fichier `data-sciences-niveau3.js`, chargé après `data-sciences.js`, ajoute 56 questions (30 en maths et 26 en physique). Le total scientifique passe à 480 QCM, dont 66 de niveau 3.
- Deux QCM scientifiques ont E comme unique bonne réponse (`math_calc_16` et `phys_fl_16`) ; le rendu et la validation utilisent bien les indices d’options 0 à 4.
- Les 28 chapitres de mathématiques et de physique disposent de deux cartes question/réponse explicites chacun (56 cartes).
- L’anglais dispose de 33 cartes réparties dans ses 14 chapitres, dont des cartes de grammaire avancée, vocabulaire général, compréhension écrite, détection d’erreurs et presse/société/environnement (89 cartes au total).
- La relecture de fond a couvert les 229 QCM d’anglais. Elle a levé plusieurs ambiguïtés de distracteurs (notamment dans les temps, articles, relatives, prépositions, passif, vocabulaire et détection d’erreurs), corrigé des règles de cours trop larges et précisé des explications.
- Les corrections comprennent notamment `eng_tenses_1/12`, `eng_articles_2/4/5/9`, `eng_relatives_5/13`, `eng_prep_15`, `eng_passive_6/8/16`, `eng_adv_11`, `eng_vocab_4`, `eng_press_13` et `eng_error_3/7/16`. La date du record du Spirit of Innovation a été corrigée à 2021 selon le communiqué de Rolls-Royce du 20 janvier 2022.
- La relecture mathématique des 15 chapitres n’a pas repéré d’erreur certaine. En physique, la relecture ciblée des principaux calculs et modèles a corrigé la clé de `phys_thermo_7` ; une revue exhaustive question par question et la comparaison aux annales restent à faire.
- Les passages de compréhension anglaise ont été vérifiés par rapport à leurs textes. Les données d’actualité et projections de marché/technologie restent susceptibles de vieillir.

## Changements apportés

- Chaque leçon affiche désormais un repère visuel commun en trois étapes, adapté à la matière : repérer et choisir en anglais, poser les hypothèses et conclure en mathématiques, modéliser puis vérifier unités et ordre de grandeur en physique.
- Un avertissement dans la leçon précise que le contenu disponible est une sélection et rappelle le périmètre associé.
- Des rappels concis sur les polynômes, le produit scalaire, l’oscillateur harmonique et l’induction complètent les chapitres concernés ; des QCM ciblés ont été ajoutés pour les nouvelles notions.
- Un QCM d’identités hyperboliques qui proposait trois réponses vraies a été corrigé pour respecter le format de deux réponses exactes au maximum.
- La fiche de mécanique des fluides précise les conditions d’application de Bernoulli et évite d’en faire, à elle seule, une explication complète de la portance.
- Les flashcards comprennent 4 cartes supplémentaires dans chacun des 42 chapitres existants et 2 cartes supplémentaires dans chacune des 9 lacunes de physique. Avec les 89 cartes de chapitre initiales et les 18 premières cartes de lacune, le jeu atteint 293 cartes explicites, sans convertir les QCM en fiches.

## Ordre conseillé pour terminer la couverture

1. Ajouter les chapitres manquants de mathématiques et de physique, chacun avec objectifs, hypothèses, méthode, exemple guidé, piège classique et QCM corrigés.
2. Étendre l’anglais au vocabulaire général et à l’écoute, puis ajouter des exercices chronométrés proches du format de l’écrit.
3. Faire une relecture scientifique des cours et solutions avec au moins une annale par chapitre.

## Références de programme

- [Notice officielle du concours ENAC EPL/S 2026](https://concours.enac.fr/concours/c13608/N_fr_NOTICE_EPLS_2026.pdf)
- [Programme officiel de mathématiques PCSI](https://www.education.gouv.fr/sites/default/files/imported_files/document/programme-PCSI_252454.pdf)
- [Programme officiel de physique-chimie MPSI](https://www.education.gouv.fr/sites/default/files/document/BOSPE1_MESRI_1378831.pdf-293100.pdf)

## Cartographie EPL/S ajoutée

La notice ENAC EPL/S confirme que les écrits de mathématiques et de physique s’appuient respectivement sur les programmes PCSI et MPSI de première année ; l’anglais porte sur le vocabulaire et les structures de la langue en contexte pratique ou d’actualité. L’application expose maintenant 38 domaines de travail : 16 en mathématiques, 19 en physique-chimie MPSI et 3 en anglais. Le programme MPSI précise que ses quatre thèmes, dont « constitution et transformations de la matière », forment le socle requis par tous les étudiants : la chimie reste donc dans le périmètre obligatoire.

Les chapitres de mathématiques présents correspondent aux 16 regroupements retenus, sans que cela certifie chaque capacité. En physique-chimie, plusieurs domaines ne disposent pas de cours ou QCM correspondants : mesures et incertitudes, physique quantique, chimie MPSI et sécurité/impact environnemental. Les circuits du premier et du second ordre et le filtrage ne sont que partiellement couverts par les éléments d’électrocinétique existants. 36 cartes de rappel ciblent les lacunes identifiées. Les domaines sans chapitre relié ne génèrent pas de séance QCM ni de question d’examen ; lorsqu’un chapitre est relié mais seulement partiel, son contenu existant reste utilisable et ses questions peuvent apparaître dans le parcours ou un examen. Les chapitres non reliés au programme, notamment les fluides, restent accessibles en révision libre.

L’écran distingue couverture de cours, existence de QCM dans les chapitres rapprochés, réussite aux questions tentées et maîtrise validée. La validation requiert au moins cinq questions tentées, 80 % de réussite et des réponses réparties sur deux jours. Elle demeure indicative : les QCM ne sont pas reliés un à un aux capacités du programme, et plusieurs domaines regroupent plus d’un chapitre. Aucune correspondance ne permet de certifier la couverture exacte question par question.

Le planning quotidien ne crée pas de dette lorsqu’une séance est manquée ; il recalcule les priorités sur le programme, les erreurs récurrentes, les fiches dues, le temps disponible et la date cible. Les examens blancs ne tirent leurs questions que des chapitres reliés au programme. Les anciennes clés de progression sont conservées ; la nouvelle cartographie ne nécessite aucune migration de progression. Le service worker a été versionné pour mettre en cache `program-epls.js`.

Vérifications effectuées : syntaxe JavaScript des scripts ajoutés et du script principal embarqué ; 38 sections cartographiées, tous les identifiants de chapitres résolus ; contrôle structurel des 709 QCM (5 choix, clés de correction dans les limites, explications présentes) ; affichage du programme et du planning en navigateur, sans erreur console. Une réponse de physique a été corrigée dans `phys_thermo_7` : l’ancien choix D était aussi une relation de Laplace vraie. Ce contrôle structurel ne remplace pas la relecture scientifique exhaustive ; la relecture physique question par question et la comparaison aux annales restent à achever.
