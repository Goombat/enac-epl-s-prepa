# État du projet

## Publication

- Publié sur GitHub Pages (fusion `911d794`, PR #7) : suivi dédié des flashcards, accès aux cartes, édition personnelle et retour à l’original synchronisés dans la progression.

- Publié sur GitHub Pages (`agent/antigravity/fix-math-rendering`, SW v53) : conversion complète en KaTeX `\(...\)` des 33 compléments de cours (dont *Nombres complexes* : *Formule de Moivre* et *Racines complexes et arguments*), échappement des chevrons `<` dans les formules et dans le rendu des flashcards (`escapeHTML` dans `app.js`), et correction des 4 avertissements KaTeX `unicodeTextInMathMode` (`\mathrm` → `\text`). Base publiée précédente : `c451cd5` (SW v52).

- Publié précédemment (`c451cd5`, SW v52) : neige posée sur les cards générée dynamiquement selon la largeur exacte de chaque card (`ResizeObserver` + `MutationObserver`), sans répétition ni coupure. Base publiée précédente : `ab697b4` (SW v51).

- Publié précédemment (`ab697b4`, SW v51) : thème de Noël discret (`holiday-theme.css` et `holiday-theme.js`) actif automatiquement du 1er au 31 décembre et désactivé dès le 1er janvier à 00:00. Flocons en arrière-plan derrière les cards opaques, légère neige posée sur le dessus des cards, neige désactivable, en pause pendant les examens blancs et désactivée si `prefers-reduced-motion` est actif.

- Candidat local : reprise OAuth Appwrite corrigée et association de Google/GitHub au profil connecté. Console vérifiée en lecture seule : les deux fournisseurs sont activés et les plateformes Web `localhost` et `goombat.github.io` sont enregistrées. Parcours OAuth réel à vérifier après publication ; aucune publication effectuée.
- Candidat local : charge de séance automatique pour parcourir les QCM et répéter 10 % des questions avant la date cible. Sans date, horizon initial de 90 jours. Mode manuel disponible.

- Site GitHub Pages https://goombat.github.io/enac-epl-s-prepa/
- Mise à jour regroupant le rendu des notations mathématiques dans les cours et fiches, la recherche dans le texte des cours avec extraits et les compléments pédagogiques PCSI/MPSI.
- Les révisions adaptatives des fiches, l'accueil simplifié et la navigation regroupée sont conservés.
- Le déploiement Pages reste à vérifier après envoi sur main.

## Contenu

- 1 123 QCM (429 mathématiques, 454 physique-chimie dont 48 optionnels, 240 anglais), dont 172 de synthèse.
- 290 flashcards canoniques uniques sans doublon (273 actives dans le parcours par défaut — 112 mathématiques, 80 physique, 81 anglais — et 17 en option/approfondissement : chimie, sécurité, fluides ; dont 7 familles de verbes irréguliers, 1 carte de paires/triplets pièges et pièges C2 en anglais), notées en KaTeX `\(...\)`, avec migration douce de 142 anciens identifiants (`ENAC_FLASHCARD_ID_ALIASES`) préservant l’historique et les éditions personnelles.
- Compléments scientifiques et questions ciblées PCSI/MPSI. La chimie est proposée en option dans le parcours physique.
- La [revue des cours](REVUE_COURS_PCSI_MPSI.md) précise le périmètre et les limites.

## Vérifications

- Contrôles locaux de structure, de logique, de calcul ciblé, de répétition des fiches, de notation et des cours PCSI/MPSI réussis.
- Syntaxe de app.js et sw.js vérifiée.
- La difficulté en situation de concours et la synchronisation sur deux appareils restent à mesurer.

## Documentation

Voir [la fusion locale](FUSION_LOCALE.md) et [l'audit scientifique](AUDIT_SCIENTIFIQUE.md).
