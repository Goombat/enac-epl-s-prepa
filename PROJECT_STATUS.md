# Project status

## Pending image zoom

- The candidate adds image enlargement for course and question illustrations, with keyboard, wheel and touch controls.
- Desktop and mobile browser checks use a synthetic illustration. No production deployment has been requested.

## Published release

- URL: https://goombat.github.io/enac-epl-s-prepa/
- Source: `main`, repository root
- Published release revision: `5b17936672a3294c1a615b35e65eca082144550d`
- Release: v1.1.2, application commit `6bcc11258386d01dde1576dabc89cd43983e47af`
- PR #5 was merged with the user's approval; GitHub Pages build and deployment succeeded on 2026-12-22.

## Changes

- 749 questions, including additional physics and chemistry and synthesis exercises.
- Adaptive planning, response timing, and backup merging.
- The fixed sidebar stays within the viewport and scrolls long chapter lists.
- OAuth token exchange with a checked state, session fallback, and account-specific automatic sync.
- A new account creates its private backup on first connection. Existing backups are restored or merged.

## Validation and limits

- Content, logic, OAuth simulation, syntax, and the PR #5 CI checks passed.
- Mobile navigation to “Transformations chimiques et cinétique” was tested on the live site after deployment at 390×844 in review mode; scrolling exposed the entry and opened the chapter.
- Appwrite Google and GitHub providers are enabled, the Pages hostname is registered, and the backup table permits authenticated creation with row security.
- A real OAuth consent and two-device synchronization test remain unverified. No other user's backup was accessed.
- Scientific review and detailed MPSI coverage remain incomplete.

## Workflow

Start new work from the latest `origin/main` on isolated agent branches. `review/codex-749` is historical after PR #3 merged. Use `?review=1` for both local baseline and candidate previews; it disables real login, synchronization, and backup import. Publish to `main` only with explicit user approval.
