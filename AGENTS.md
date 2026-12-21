# Agent workflow

This repository is the canonical source for ENAC EPL/S Prépa. GitHub Pages serves `main`; the live site must not change until the user explicitly approves publication.

## Branches and reviews

- The current unpublished integration branch is `review/codex-749`, based on live `main`.
- For work that builds on this candidate, create a separate branch from `review/codex-749`: `agent/<agent>/<short-task>`. Use a separate worktree for every agent.
- Open a pull request targeting `review/codex-749`. Do not merge it yourself.
- Only the coordinator integrates reviewed pull requests. Never merge to `main`, push to the Pages source, or deploy unless the user explicitly says to publish.
- If the user approves `main`, the coordinator updates this instruction and the status file before the next task.

## Local preview and data safety

- Create the baseline worktree from the published SHA in `PROJECT_STATUS.md` with `git worktree add --detach ..\baseline-preview <published-sha>`. In that worktree only, blank all four values in `appwrite-config.js` and disable backup import in the local copy; do not commit these preview changes. Run the candidate on `127.0.0.1:8766` with `?review=1` and the baseline on `127.0.0.1:8767`, using separate terminals.
- The candidate's `review=1` mode disables Appwrite login, synchronization, and backup import. Preview progress is synthetic and stored only in local browser storage.
- Never sign into a real account in a preview, copy a production backup into it, or use production user data as demo data.
- The production site and localhost have separate browser storage. Keep demo data fictional and reproducible.

## Project constraints

- Read `README.md` and `PROJECT_STATUS.md` before editing.
- Preserve the script load order in `index.html`; data files must load before `app.js`.
- When app assets change, update `sw.js`'s `APP_FILES` and increment `CACHE_NAME`.
- Keep `PROJECT_STATUS.md` current, including the live revision, candidate app revision, pending work, and limitations.
- Do not claim scientific validation or cross-device sync validation unless those checks were actually performed.

## Required checks

Run all of these before opening or updating a pull request:

```powershell
node check-content.js
node check-logic.js
node --check app.js
node --check sw.js
```

The checks cover structure and selected logic only; they do not prove the scientific correctness of questions or real-device synchronization.
