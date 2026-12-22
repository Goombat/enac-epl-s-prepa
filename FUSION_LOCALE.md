# Fusion locale des versions EPL/S

## Résultat

La copie de travail intégrée se trouve dans `merged-epls-local`. Elle utilise la branche locale `agent/local/merged-epls`, créée depuis `agent/codex/local-orchestrator` à 4401964. Les modifications intégrées sont présentes dans cette copie, sans commit ni publication. Le dossier principal contient aussi les fichiers applicatifs intégrés.

Les dossiers d’origine ont été conservés. Les corrections scientifiques de la version principale ont été gardées. Les variantes plus anciennes d’une même carte ne remplacent pas les corrections récentes.

## Versions de travail recensées

| Dossier | Révision initiale | QCM | Cartes recensées |
|---|---|---:|---:|
| Dossier principal | Travail local | 878 | 263 |
| .push-staging | 0779ad0 | 749 | 253 |
| baseline-current | b87839b | 749 | 253 |
| baseline-preview | 580264f | 709 | 237 |
| guided-review-tour | 0779ad0 | 749 | 253 |
| local-orchestrator | 4401964 | 749 | 253 |
| mobile-chemistry-nav | 6bcc112 | 749 | 253 |
| published-v112-status | 5139cbb | 749 | 253 |

Les autres copies de travail enregistrées, notamment les copies temporaires, ainsi que toutes les branches et références locales sont détaillées dans [l’inventaire JSON](INVENTAIRE_VERSIONS.json). Une même révision peut apparaître plusieurs fois. Les nombres de cartes comptent les identifiants de cours et de révision recensés, y compris les cartes du programme.

## Choix de fusion

- Conservation des QCM, cartes, cours et corrections scientifiques récents.
- Navigation latérale adaptée à la hauteur de l’écran, notamment sur mobile.
- Agrandissement des illustrations de cours et de questions avec commandes de zoom.
- Affichage de la version locale et mode d’aperçu.
- Conservation des outils locaux de comparaison visuelle et de l’orchestrateur de la copie de travail de référence.
- Conservation des identifiants de progression existants.

Aucun identifiant de question ou de carte recensé dans les anciennes versions ne manque dans le dossier principal après comparaison. Six cartes avaient un texte différent dans les anciennes versions. Les formulations corrigées de la version principale ont été retenues. Ce contrôle par identifiant ne démontre pas à lui seul l’équivalence de toutes les fonctionnalités.

## Vérification

Les contrôles de contenu, de calcul ciblé, de logique et de syntaxe ainsi que les 15 tests de comparaison visuelle ont été exécutés localement. Un navigateur a chargé la version intégrée sur des tailles de bureau et mobile. Sur mobile, l’accès aux fiches et au chapitre de chimie a été vérifié. Les parcours sur plusieurs appareils et la synchronisation avec des comptes réels restent à vérifier.

Pour recalculer l’inventaire depuis le dossier principal, lancer `node inventory-local.js`. Cette commande lit les références et copies de travail Git locales. L’inventaire destiné à la publication utilise des noms génériques pour les copies enregistrées.

La publication de cette version est demandée sur GitHub Pages.
