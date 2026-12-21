# Audit et suite à donner

## Mise à jour locale du 21 décembre 2026

- [x] Ajouter des cours introductifs et des exercices de physique-chimie pour les domaines signalés, ainsi que des questions de synthèse.
- [x] Suivre les questions attribuées aux domaines et distinguer les domaines encore partiels.
- [x] Exploiter les résultats des examens, les erreurs récurrentes et les rappels dans le planning. Mesurer les temps des nouvelles réponses.
- [x] Fusionner les sauvegardes distantes modifiées avant l’envoi et conserver les résultats de révision générale.
- [x] Séparer les styles et le script principal de la page HTML. Vérifier la structure des 749 questions.
- [x] Ajouter un texte anglais daté sur une mission spatiale à partir d’une publication ESA.
- [ ] Relire chaque capacité MPSI et chaque attribution de question avec les programmes officiels. Développer les cours et exercices encore partiels, particulièrement en chimie.
- [ ] Terminer la relecture scientifique des QCM de physique et la comparaison aux annales officielles.
- [ ] Actualiser les textes d’anglais avec des sources datées et vérifier la notice de la prochaine session.
- [ ] Tester la connexion et les modifications sur deux appareils avec un compte Appwrite de test. La fusion avant envoi ne garantit pas l’absence de collision lors d’écritures simultanées.
- [ ] Publier les fichiers après validation de la version locale.

> Le dossier contient une application de préparation au concours ENAC EPL/S. Le plan proposé s’appuie sur les chapitres et questions effectivement présents dans les données locales.

## Corrections appliquées

- [x] Calculer les séries de jours et le compte à rebours avec la date locale, pour éviter les décalages d’un jour selon le fuseau horaire.
- [x] Échapper le prénom et les éléments d’activité stockés avant leur insertion dans le HTML.
- [x] Mélanger les questions d’examen avec Fisher–Yates, au lieu du tri aléatoire biaisé.
- [x] Aligner le calcul des notes sur le barème affiché : +1 par réponse exacte, −0,5 par réponse incorrecte, zéro pour une absence, note sur 20 plafonnée à zéro.
- [x] Empêcher de répondre à une 25e question de sciences après le choix des 24 questions.
- [x] Afficher immédiatement le bon temps et la bonne couleur au lancement d’un examen.
- [x] Faire réellement mélanger les fiches avec le bouton « Mélanger ».
- [x] Ajouter un plan quotidien avec temps disponible, chapitres choisis selon couverture et résultats, et cadence calculée à partir de la date cible.
- [x] Programmer les fiches à revoir avec des intervalles croissants après les réponses « Apprise » et un retour le lendemain après « À revoir ».
- [x] Développer les flashcards de mémorisation dans tous les chapitres et couvrir les principales lacunes de physique, sans convertir les QCM en fiches.
- [x] Autoriser une nouvelle tentative QCM et conserver jusqu’à 30 réponses par question.

## À faire ensuite

### Priorité haute

- [x] Vérifier le périmètre des épreuves avec la notice officielle ENAC EPL/S et cartographier les programmes PCSI de mathématiques et MPSI de physique-chimie ; conserver les domaines sans support comme lacunes visibles.
- [x] Ajouter des cartes de cours question/réponse explicites dans tous les chapitres de mathématiques et de physique, ainsi que dans neuf chapitres prioritaires d’anglais.
- [x] Compléter les cartes d’anglais dans les cinq chapitres restants : grammaire avancée, vocabulaire général, compréhension écrite, détection d’erreurs et presse/société/environnement.
- [x] Contrôler la structure des 709 QCM (base + extension niveau 3) : identifiants uniques, cinq choix, réponses non vides dans les limites des choix, et explications renseignées.
- [x] Intégrer les 56 QCM de niveau 3 après `data-sciences.js` ; confirmer que les réponses E (indice 4) sont reconnues.
- [x] Relire les 229 QCM d’anglais sur le fond, corriger les distracteurs ambigus et vérifier les réponses aux textes par rapport aux passages.
- [x] Relire les QCM des 15 chapitres de mathématiques et contrôler leurs réponses/explications ; aucun défaut certain repéré.
- [ ] Achever une relecture exhaustive des 223 QCM de physique et confronter les banques aux annales officielles ; la passe actuelle est ciblée sur les principaux modèles et calculs, plus le contrôle numérique du lot de niveau 3.
- [ ] Mettre à jour régulièrement les textes et thèmes d’actualité anglais.
- [x] Parcourir les parcours QCM, examens et fiches dans un navigateur, notamment sur mobile, et corriger les erreurs d’interface révélées par cet essai.
- [x] Ajouter une sauvegarde et une restauration des données locales pour éviter la perte de progression lors d’un changement de navigateur ou d’appareil.

### Priorité moyenne

- [x] Rendre l’accès aux fonctions principales utilisable au clavier et annoncer les changements de question, de résultat et de minuteur aux lecteurs d’écran.
- [x] Ajouter un état explicite quand les données d’une matière ne chargent pas, et vérifier leur cohérence (questions sans choix, réponse correcte hors limites, identifiants en double).
- [x] Prévoir une gestion claire du stockage local indisponible ou saturé afin que l’application explique si la progression ne peut pas être sauvegardée.
- [x] Éviter qu’un examen actif continue à tourner à l’insu de l’utilisateur après navigation hors de l’écran d’examen ; proposer une reprise ou une confirmation de sortie.

### Priorité basse

- [ ] Regrouper les styles et scripts aujourd’hui intégrés à `index.html` pour faciliter les corrections et réduire le risque de régression.
- [x] Documenter comment ajouter une matière, un chapitre et une question, puis préciser les commandes de lancement et les navigateurs pris en charge.
- [x] Ajouter une politique de réduction des animations et vérifier le contraste du thème clair.
