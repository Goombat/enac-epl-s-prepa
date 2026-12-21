# ENAC EPL/S — Prépa Concours

Application web locale de révision pour le concours **ENAC EPL/S** (*Élève Pilote de Ligne — Voie Scientifique*).

## Contenu pédagogique

- **Mathématiques (Programme PCSI)** : 15 chapitres, 257 QCM corrigés (0–2 bonnes réponses, sans calculatrice), dont 30 questions de niveau 3.
- **Physique (Programme MPSI)** : 13 chapitres, 223 QCM corrigés (0–2 bonnes réponses, sans calculatrice), dont 26 questions de niveau 3.
- **Anglais (Général & Aéronautique)** : 14 chapitres, 229 QCM corrigés (1 bonne réponse parmi 5).
- **Total** : 749 QCM après ajout des compléments, des exercices de synthèse et de deux questions de compréhension anglaise fondées sur une publication ESA de septembre 2026. Le nombre peut être contrôlé avec `node check-content.js`.
- **Référentiel officiel** : cartographie de 38 domaines (PCSI maths, MPSI physique-chimie et anglais ENAC), avec correspondances aux chapitres existants et lacunes signalées. Ces rapprochements par chapitre ne certifient pas la couverture capacité par capacité.
- **Fonctionnalités** : tableau de bord centré sur le programme officiel, planning adaptatif avec priorité ENAC et révisions générales, suivi des lacunes, arbre de progression, fiches de cours (KaTeX), 293 cartes de rappel à répétition espacée, examens blancs chronométrés (2h), statistiques, export/import JSON, sauvegarde locale et **synchronisation Appwrite Cloud avec connexion GitHub ou Google**. L’application est installable et utilisable hors ligne après son premier chargement.

Le tableau « Programme officiel » distingue la présence de cours et de QCM, les lacunes identifiées et les questions attribuées au domaine. La validation indicative demande cinq questions distinctes, 80 % de réussite et deux jours de travail. Les domaines encore partiels ne sont pas validés. Les quatre thèmes MPSI, dont la chimie, sont au programme pour tous. Les capacités expérimentales exigent une pratique réelle.

Le planning tient compte des erreurs récurrentes, des rappels dus et des résultats des derniers examens blancs. Les temps de réponse sont enregistrés pour les nouvelles tentatives. Les fiches portent sur des connaissances de cours et ne sont pas générées à partir des QCM.

## Maintenance locale

La page `index.html` charge les styles dans `app.css` et les interactions dans `app.js`. Les compléments sont dans `data-physique-complements.js` et les exercices de synthèse dans `data-synthese.js`. Les données sont chargées avant `app.js` dans l’ordre indiqué dans la page.

```powershell
node check-content.js
node check-logic.js
node --check app.js
node --check sw.js
```

Le contrôle vérifie la structure et les identifiants des questions, les liens au programme et la syntaxe du script. Il ne valide pas les solutions scientifiques. Avant publication, augmenter la version du cache dans `sw.js` si les ressources changent. La synchronisation lit et fusionne une sauvegarde distante modifiée avant l’envoi. Deux écritures strictement simultanées restent susceptibles de se chevaucher en l’absence de verrou côté serveur. Un essai réel avec deux appareils reste à effectuer.

## Workflow de revue et publication

`main` est la version publiée sur GitHub Pages. Le candidat actuel est conservé sur `review/codex-749` ; chaque agent travaille dans un worktree et une branche `agent/<outil>/<tâche>`, puis ouvre une pull request vers cette branche de revue. Les contrôles automatisés sont définis dans `.github/workflows/validate.yml`. Aucune modification n’est publiée sans approbation explicite.

Pour comparer le candidat à la version publiée sans toucher aux données de production, créez une fois le worktree baseline depuis la racine du dépôt avec le SHA publié indiqué dans `PROJECT_STATUS.md` :

```powershell
git worktree add --detach ..\baseline-preview <SHA-publié>
```

Dans le worktree baseline uniquement, videz `endpoint`, `projectId`, `databaseId` et `tableId` dans `appwrite-config.js`, puis désactivez localement le bouton et le gestionnaire d’importation de sauvegarde. Ces protections empêchent tout accès Appwrite ou import accidentel de données de production ; ne validez pas ces modifications locales.

Dans deux fenêtres de terminal distinctes, démarrez un serveur depuis chaque dossier :

```powershell
# Depuis la racine du candidat (branche review/codex-749)
python -m http.server 8766 --bind 127.0.0.1

# Depuis le worktree baseline, détaché sur le commit publié indiqué dans PROJECT_STATUS.md
python -m http.server 8767 --bind 127.0.0.1
```

Ouvrez `http://127.0.0.1:8766/?review=1` pour le candidat et `http://127.0.0.1:8767/` pour le baseline. Les ports différents isolent leur stockage navigateur. Les deux aperçus locaux bloquent l’accès Appwrite et l’importation de sauvegardes ; utilisez uniquement des données fictives. Le candidat porte le libellé `v1.1.0`, tandis que la version publiée actuelle est `v1.0`. Consultez `PROJECT_STATUS.md` pour les révisions, limites connues et validations restantes.

---

## Accès web, connexion et synchronisation

Le site reste hébergé gratuitement sur **GitHub Pages**. La connexion et la sauvegarde multi-appareils utilisent **Appwrite Cloud** avec OAuth GitHub ou Google. Un nouvel utilisateur peut créer son compte lors de sa première connexion OAuth ; aucun formulaire d’inscription séparé n’est nécessaire. Le navigateur conserve une session Appwrite ; aucun jeton personnel GitHub n’est demandé. L’offre Student Developer Pack fournit six mois d’Appwrite Education ; ensuite, le compte peut rester sur l’offre gratuite si ses limites conviennent. Les offres et limites peuvent évoluer.

### Configuration initiale Appwrite et OAuth

L’application a déjà les identifiants publics de projet dans `appwrite-config.js`. Ils servent à identifier le projet ; ce ne sont pas des secrets. Chaque fournisseur OAuth doit être activé dans la console Appwrite avec les identifiants de son application.

1. Dans Appwrite, ouvrez le projet associé aux identifiants de `appwrite-config.js`. Dans **Overview / Settings**, vérifiez que l’endpoint commence par `https://fra.cloud.appwrite.io/v1` et que le Project ID correspond à `projectId` dans le fichier.
2. Ajoutez une plateforme **Web** avec le domaine exact du site publié (par exemple `votre-compte.github.io`, sans `https://` ni chemin). Pour tester en local, ajoutez également `localhost` comme plateforme.
3. Dans **Auth → Social providers**, ouvrez le fournisseur à configurer. Pour Google, créez un identifiant OAuth de type application Web dans Google Cloud Console ; ajoutez l’origine du site (par exemple `https://goombat.github.io`) aux origines JavaScript autorisées et l’URI de redirection fournie par Appwrite aux URI de redirection autorisées. Pour GitHub, créez une OAuth App (**Settings → Developer settings → OAuth Apps**) et utilisez l’URI de callback Appwrite indiquée dans ses réglages.
4. Copiez le **Client ID** et le **Client Secret** de chaque fournisseur dans sa configuration Appwrite, activez la connexion par navigateur et enregistrez. Ne publiez jamais ces secrets dans le dépôt ni dans `appwrite-config.js`.
5. Dans **Databases**, vérifiez la base et la table dont les IDs sont `databaseId` et `tableId` dans `appwrite-config.js` (la table est nommée `user_progress`). La table doit avoir une colonne `backup` de type **longtext**, obligatoire et non multiple. Dans les réglages de la table, activez **Row security** et accordez aux utilisateurs connectés uniquement la permission **Create** au niveau table. L’application donne ensuite **Read / Update / Delete** au compte connecté sur sa seule ligne de sauvegarde.
6. Publiez les fichiers sur GitHub Pages via **Settings → Pages**, ouvrez l’URL HTTPS, puis choisissez **Se connecter avec Google** ou **Se connecter avec GitHub** dans Paramètres. Lors de sa première connexion, chaque personne crée automatiquement son compte Appwrite. La progression locale reste accessible hors ligne.

Les paramètres de progression locaux sont envoyés automatiquement après modification. Pour migrer une ancienne sauvegarde Gist, exportez-la en JSON depuis l’ancien navigateur puis utilisez **Paramètres → Données → Importer** après votre première connexion ; l’application synchronisera alors ces données dans Appwrite. Une exportation JSON reste recommandée comme sauvegarde indépendante.

**Sécurité :** un jeton GitHub a été présent dans une ancienne version du code. Révoquez-le dans **GitHub → Settings → Developer settings → Personal access tokens**. Le site et son contenu pédagogique restent publics sur GitHub Pages ; seul le document de progression est privé par permission Appwrite. N’utilisez pas l’application avec `file://` : la connexion nécessite le domaine HTTPS autorisé dans Appwrite.
---

## Lancement

### Option 1 — Serveur local (recommandé)
Depuis le dossier du projet, lancez :
```powershell
python -m http.server 8765
```
Puis ouvrez `http://localhost:8765/`. Le service worker (cache hors ligne) et les connexions OAuth nécessitent HTTP/HTTPS ; l’ouverture directe du fichier peut afficher l’application mais ne permet ni l’installation ni la mise en cache hors ligne.

Lors de la première visite, chargez l’application avec Internet pour mettre en cache les fichiers. Ensuite, elle s’ouvre et enregistre la progression hors ligne sur le même navigateur et le même appareil. La synchronisation Cloud reprend dès que la connexion revient. Installez-la depuis le menu du navigateur si vous souhaitez une icône sur l’écran d’accueil.

### Navigateurs pris en charge
- Google Chrome / Microsoft Edge (versions récentes)
- Mozilla Firefox (versions récentes)
- Safari 15+ (desktop & mobile)

*(Les polices, icônes et KaTeX sont chargés depuis des CDN et mis en cache après leur premier chargement réussi. Sans ce chargement initial, le contenu et la progression restent utilisables ; les formules, icônes ou polices externes peuvent être moins bien rendues.)*

---

## Ajouter une matière, un chapitre ou une question

Les données sont stockées dans des fichiers JavaScript globaux chargés par `index.html` dans cet ordre :
- `data-sciences.js` → banque de base de `window.SCIENCE_DATA` (`mathematiques` et `physique`)
- `data-sciences-niveau3.js` → ajoute 56 questions de niveau 3 à `window.SCIENCE_DATA` ; il doit être chargé après la banque de base.
- `data-english.js` → `window.ENGLISH_DATA` (`english`)

### Format d'un chapitre
```javascript
{
  id: "mon_chapitre",
  name: "Titre du chapitre",
  icon: "📘",
  theory: "<h3>1. Objectifs</h3><p>Contenu HTML avec formules \\(x^2\\)...</p>",
  flashcards: [
    { id: "fc_1", front: "Question de cours ?", back: "Réponse concise." }
  ],
  questions: [
    {
      id: "math_mon_chapitre_1",
      question: "Énoncé avec LaTeX \\(\\int_0^1 x\\,dx\\)",
      options: ["A) 0", "B) 1/2", "C) 1", "D) 2", "E) Aucune de ces réponses"],
      correct: [1], // indices (0 à 4, donc E = 4) : 1 ou 2 réponses en sciences, 1 seule en anglais
      explanation: "Explication détaillée étape par étape.",
      difficulty: 1, // 1 = facile, 2 = moyen, 3 = difficile
      tags: ["mot-clé"],
      formula: true
    }
  ]
}
```

### Règles de cohérence
- Chaque `id` de chapitre et de question doit être **unique** sur l'ensemble de l'application.
- Chaque question doit comporter **exactement 5 options** (`A)` à `E)`).
- Pour `reading_comprehension` en anglais, il est possible d'ajouter un champ `passage: "Texte..."` qui s'affichera automatiquement au-dessus de la question.
