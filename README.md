# ENAC EPL/S — Prépa Concours

Application web locale de révision complète pour le concours **ENAC EPL/S** (*Élève Pilote de Ligne — Voie Scientifique*).

## Contenu pédagogique

- **Mathématiques (Programme PCSI)** : 15 chapitres, 257 QCM corrigés (0–2 bonnes réponses, sans calculatrice), dont 30 questions de niveau 3.
- **Physique (Programme MPSI)** : 13 chapitres, 223 QCM corrigés (0–2 bonnes réponses, sans calculatrice), dont 26 questions de niveau 3.
- **Anglais (Général & Aéronautique)** : 14 chapitres, 229 QCM corrigés (1 bonne réponse parmi 5).
- **Total** : 709 QCM, dont 66 questions de niveau 3 ; deux QCM de sciences ont la réponse E comme seule bonne réponse.
- **Fonctionnalités** : tableau de bord, planning quotidien adaptatif, arbre de progression, fiches de cours (KaTeX), flashcards à répétition espacée, examens blancs chronométrés (2h), statistiques, export/import JSON, sauvegarde locale et **synchronisation Appwrite Cloud avec connexion GitHub**. L’application est installable et utilisable hors ligne après son premier chargement.

---

## Accès web, connexion et synchronisation

Le site reste hébergé gratuitement sur **GitHub Pages**. La connexion et la sauvegarde multi-appareils utilisent **Appwrite Cloud** avec OAuth GitHub. Le navigateur conserve une session Appwrite ; aucun jeton personnel GitHub n’est demandé. L’offre Student Developer Pack fournit six mois d’Appwrite Education ; ensuite, le compte peut rester sur l’offre gratuite si ses limites conviennent. Les offres et limites peuvent évoluer.

### Configuration initiale Appwrite et GitHub OAuth

L’application a déjà les identifiants publics de projet dans `appwrite-config.js`. Ils servent à identifier le projet ; ce ne sont pas des secrets. La connexion OAuth ne fonctionnera qu’après avoir activé le fournisseur GitHub dans la console Appwrite.

1. Dans Appwrite, ouvrez le projet associé aux identifiants de `appwrite-config.js`. Dans **Overview / Settings**, vérifiez que l’endpoint commence par `https://fra.cloud.appwrite.io/v1` et que le Project ID correspond à `projectId` dans le fichier.
2. Ajoutez une plateforme **Web** avec le domaine exact du site publié (par exemple `votre-compte.github.io`, sans `https://` ni chemin). Pour tester en local, ajoutez également `localhost` comme plateforme.
3. Dans **Auth → Social providers** (ou **Auth → Settings → OAuth2 Providers**, selon l’affichage de la console), ouvrez **GitHub**. Créez une OAuth App dans GitHub (**Settings → Developer settings → OAuth Apps → New OAuth App**). Indiquez un nom, l’URL d’accueil du site et copiez l’URL de callback affichée par Appwrite dans le champ **Authorization callback URL** de GitHub. Pour Appwrite Cloud, elle ressemble à `https://fra.cloud.appwrite.io/v1/account/sessions/oauth2/callback/github/PROJECT_ID` : utilisez la valeur exacte affichée dans votre console.
4. Copiez le **Client ID** et le **Client Secret** de GitHub dans la configuration du fournisseur GitHub dans Appwrite, activez-le et enregistrez. Ne mettez jamais le secret dans `appwrite-config.js` ni dans GitHub Pages.
5. Dans **Databases**, vérifiez la base et la table dont les IDs sont `databaseId` et `tableId` dans `appwrite-config.js` (la table est nommée `user_progress`). La table doit avoir une colonne `backup` de type **longtext**, obligatoire et non multiple. Dans les réglages de la table, activez **Row security** et accordez aux utilisateurs connectés uniquement la permission **Create** au niveau table. L’application donne ensuite **Read / Update / Delete** au compte connecté sur sa seule ligne de sauvegarde.
6. Publiez les fichiers sur GitHub Pages via **Settings → Pages**, ouvrez l’URL HTTPS, puis choisissez **Se connecter avec GitHub** dans Paramètres. La progression locale reste accessible même si OAuth ou Appwrite n’est pas encore configuré.

Les paramètres de progression locaux sont envoyés automatiquement après modification. Pour migrer une ancienne sauvegarde Gist, exportez-la en JSON depuis l’ancien navigateur puis utilisez **Paramètres → Données → Importer** après votre première connexion ; l’application synchronisera alors ces données dans Appwrite. Une exportation JSON reste recommandée comme sauvegarde indépendante.

**Sécurité :** un jeton GitHub a été présent dans une ancienne version du code. Révoquez-le dans **GitHub → Settings → Developer settings → Personal access tokens**. Le site et son contenu pédagogique restent publics sur GitHub Pages ; seul le document de progression est privé par permission Appwrite. N’utilisez pas l’application avec `file://` : la connexion nécessite le domaine HTTPS autorisé dans Appwrite.
---

## Lancement

### Option 1 — Serveur local (recommandé)
Depuis le dossier du projet, lancez :
```powershell
python -m http.server 8765
```
Puis ouvrez `http://localhost:8765/`. Le service worker (cache hors ligne) et la connexion GitHub nécessitent HTTP/HTTPS ; l’ouverture directe du fichier peut afficher l’application mais ne permet ni l’installation ni la mise en cache hors ligne.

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
