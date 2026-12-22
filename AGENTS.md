# Agent workflow

This repository is the canonical source for ENAC EPL/S Prépa. GitHub Pages serves `main`; the live site must not change until the user explicitly approves publication.

## Source and branches

- `main` is the published source; `PROJECT_STATUS.md` records the release and exact baseline revision.
- PR #3 has been merged. `review/codex-749` is historical and must not be used as a new work base.
- Start new work from the latest `origin/main`, in a separate worktree on `agent/<agent>/<short-task>`.
- When a change is ready for formal review, target its pull request at `main`. A pull request is not publication: never merge to `main`, push to the Pages source, or deploy unless the user explicitly approves.

## Local preview and data safety

- Create an immutable baseline worktree from the published SHA in `PROJECT_STATUS.md` with `git worktree add --detach ..\baseline-preview <published-sha>`.
- Run both the baseline and candidate locally with `?review=1`, on separate ports. This mode disables Appwrite login, synchronization, and backup import; preview progress is synthetic and stored only in local browser storage. Do not edit the baseline's app or Appwrite configuration to make a preview safe.
- Never sign into a real account in a preview, copy a production backup into it, or use production user data as demo data.
- The production site and localhost have separate browser storage. Keep demo data fictional and reproducible.

## Project constraints

- Read `README.md` and `PROJECT_STATUS.md` before editing.
- Preserve the script load order in `index.html`; data files must load before `app.js`.
- When app assets change, update `sw.js`'s `APP_FILES` and increment `CACHE_NAME`.
- Keep `PROJECT_STATUS.md` current, including the live revision, candidate revision, pending work, and limitations.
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
