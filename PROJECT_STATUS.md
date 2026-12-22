# Project status

## Published release

- URL: https://goombat.github.io/enac-epl-s-prepa/
- Source: `main`, repository root
- Published main revision: `b87839bc262602e7708a8e4b4b42a4507be0de5f`
- Release: v1.1.1, application commit `d2dbd52`
- GitHub Pages build and deployment succeeded on 2026-12-21.
- The candidate was approved for publication by the user.

## Changes

- 749 questions, including additional physics and chemistry and synthesis exercises.
- Adaptive planning, response timing, and backup merging.
- OAuth token exchange with a checked state, session fallback, and account-specific automatic sync.
- A new account creates its private backup on first connection. Existing backups are restored or merged.

## Validation and limits

- Content, logic, OAuth simulation and syntax checks passed.
- Appwrite Google and GitHub providers are enabled, the Pages hostname is registered, and the backup table permits authenticated creation with row security.
- A real OAuth consent and two-device synchronization test remain unverified. No other user's backup was accessed.
- Scientific review and detailed MPSI coverage remain incomplete.

## Local candidate

- Branch: `agent/copilot/mobile-chemistry-nav`, based on the published main revision above; changes are local and not yet published.
- Intended patch release: v1.1.2.
- The mobile chemistry navigation defect was reproduced on published v1.1.1 at 390×844: the expanded sidebar grew beyond the viewport, could not scroll, and the chemistry entry could not be clicked.
- A local viewport-height constraint fixes sidebar scrolling. The chemistry chapter opened after scrolling on mobile (390×844) and desktop (1365×900) in `?review=1` mode. The live site is unchanged; the fix has not been published.

## Workflow

Start new work from the latest `origin/main` on isolated agent branches. `review/codex-749` is historical after PR #3 merged. Use `?review=1` for both local baseline and candidate previews; it disables real login, synchronization, and backup import. Publish to `main` only with explicit user approval.
