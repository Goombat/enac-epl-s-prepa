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

## Ajouter un agent

Ouvrir « Configurer les agents » dans le tableau. « Vérifier à nouveau » teste la présence et la version des outils dans le PATH du serveur. « Activer » rend l’agent disponible pour les nouvelles tâches et les tâches manuelles. Aucun appel de génération n’est effectué pendant cette vérification.

Installer et connecter au préalable le CLI du fournisseur, puis redémarrer le tableau si le PATH a changé. La présence et la version ne garantissent pas la connexion, les quotas ou les autorisations d’écriture. Codex et Claude disposent d’un contrôle de connexion lorsqu’il est disponible ; pour les autres, vérifier la connexion dans leur CLI.

- [Claude Code](https://code.claude.com/docs/en/cli-reference)
- [Antigravity CLI](https://antigravity.google/docs/cli/headless/)
- [GitHub Copilot CLI](https://docs.github.com/en/copilot/get-started/cli-quickstart)

Pour un autre outil ou une installation personnalisée, ajouter une entrée dans `agents` de `.enac-local/config.json` avec `command` et `args`, puis redémarrer. Les arguments sont transmis sans shell. Utiliser un exécutable natif ou le chemin de Node avec le script du CLI comme premier argument pour les lanceurs Windows non compatibles.

## Sélection automatique

Choisir « Automatique » pour laisser le tableau sélectionner un agent configuré et détecté. La sélection utilise le type de tâche et l’ordre de préférence. Codex utilise les modèles visibles dans son cache local, selon leur priorité. Pour les autres agents, le modèle par défaut du fournisseur est utilisé sauf configuration explicite. Aucun quota restant ne peut être garanti par ces vérifications.

Les corrections reprennent la conversation propre à la tâche pour Codex, Claude et Copilot. Pour Antigravity et les adaptateurs personnalisés, le nouveau lancement reçoit le brief et les retours enregistrés. Les conversations de l’application de bureau ne sont pas importées.

Pour régler les préférences dans `.enac-local/config.json`, ajouter par exemple

```json
"routing": {
  "agents": {
    "simple": ["GitHub Copilot", "Codex"],
    "standard": ["Codex", "Antigravity"],
    "complexe": ["Codex", "Antigravity"]
  },
  "models": {
    "Codex": {
      "simple": "identifiant-du-modele",
      "complexe": "identifiant-du-modele"
    }
  }
}
```

Utiliser des identifiants acceptés par ton fournisseur. Redémarrer le tableau après modification. Un modèle choisi peut entraîner des coûts ou atteindre un quota selon le compte.
