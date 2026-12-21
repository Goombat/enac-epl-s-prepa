# Project status

## Pending image zoom

- The candidate adds image enlargement for course and question illustrations, with keyboard, wheel and touch controls.
- Desktop and mobile browser checks use a synthetic illustration. No production deployment has been requested.

## Published release

- URL: https://goombat.github.io/enac-epl-s-prepa/
- Source: `main`, repository root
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

## Workflow

Keep development on separate agent branches. Use pull requests and checks for future changes. Publish to `main` only with explicit user approval. Local review mode disables real login and backup import.
