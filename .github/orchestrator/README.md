# Orchestrateur local ENAC

Depuis la racine du dépôt, avec Node.js 20 ou plus et Git installés, lancer

```powershell
node .github/orchestrator/server.mjs
```

Ouvrir http://127.0.0.1:8787 et activer les notifications dans le navigateur. Garder le tableau ouvert pour les recevoir. Le port peut être changé avec `ENAC_PORT`.

## Configuration

Copier `.github/orchestrator/config.example.json` vers `.enac-local/config.json`. Le dossier est créé au premier démarrage et reste hors de Git. Redémarrer le serveur après modification. Sans configuration d’agent, les tâches produisent un brief et un worktree pour le travail manuel.

Dans `agents`, chaque entrée nommée contient `command`, le chemin d’un exécutable, et `args`, une liste d’arguments. Les marqueurs `{brief}` et `{worktree}` sont remplacés par leurs chemins. Le processus démarre dans le worktree et reçoit aussi `ENAC_TASK_BRIEF`. Configurer la commande non interactive propre à l’agent installé. La fin du processus déclenche les contrôles. Aucun plafond de tokens n’est imposé par le coordinateur. Les quotas et coûts des fournisseurs restent applicables.

Installer et authentifier GitHub CLI pour la publication. Le compte doit pouvoir créer et fusionner une PR dans le dépôt. La branche principale doit utiliser le contrôle CI `validate`. Configurer la protection de branche pour imposer les contrôles côté GitHub également. Pages doit publier depuis `main` et exposer son état de build via l’API GitHub.

Pour les revues visuelles, installer les dépendances avec `npm.cmd ci --prefix .github/review`. Le navigateur Chromium de Playwright ou un navigateur compatible doit être disponible. Le prototype détecte les navigateurs Windows courants. Le chemin peut être fourni via `PLAYWRIGHT_CHROMIUM_EXECUTABLE`.

## Utilisation et reprise

Créer une tâche, choisir un agent et cocher la comparaison visuelle si elle est utile. Pour une tâche manuelle, suivre le brief indiqué, modifier son worktree puis cliquer sur « Travail terminé ». La revue montre les captures vérifiées ou le résumé des contrôles. Un retour crée une nouvelle intervention dans le même worktree. L’approbation pousse la branche, crée la PR, attend la CI, fusionne et vérifie Pages.

Le journal et les briefs se trouvent dans `.enac-local`. Les worktrees y restent disponibles après la tâche. Après une interruption, les tâches actives passent en état bloqué. Examiner le worktree avant de reprendre. Une cible modifiée nécessite une nouvelle revue. En cas de conflit, résoudre et commiter le conflit dans le worktree avant de reprendre. Une publication déjà fusionnée peut reprendre la vérification Pages.

Le serveur écoute uniquement sur 127.0.0.1. Les aperçus utilisent des données fictives. Les agents sont des processus locaux de confiance. Le coordinateur leur donne des instructions de ne pas publier, mais ne les isole pas au niveau du système d’exploitation. Utiliser des comptes ou environnements restreints si nécessaire. Les outils sous `.github` sont exclus de la publication Pages standard.

## Contrôles

```powershell
node --test .github/orchestrator/test/core.test.mjs .github/orchestrator/test/flow.test.mjs
npm.cmd --prefix .github/review test
```

Le parcours de bout en bout utilise un dépôt Git temporaire et un substitut de GitHub CLI. Il ne valide pas les permissions du compte GitHub ni un déploiement réel.
