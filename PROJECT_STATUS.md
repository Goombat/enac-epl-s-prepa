# Project status

## Release approved by user

- Candidate v1.1.1 adds OAuth token exchange with state verification and Appwrite session fallback support.
- Automatic sync is enabled on first use for each account and a private backup is created when none exists.
- Appwrite table permissions and web platform were inspected. Live OAuth consent and a second-device test still require an actual user sign-in.

## Published baseline

- URL: https://goombat.github.io/enac-epl-s-prepa/
- Source: `main`, repository root
- Live commit: `580264f3542841efac6e2c303bdb0851501c1645`
- Latest Pages build observed: successful, 2026-12-08
- Published version label: `v1.0`

## Unpublished candidate

- Integration branch: `review/codex-749`
- Candidate app snapshot: `db29b8bde2660408aaeead33e83c19af3dc52afb`
- Candidate label: `v1.1.0`; local review URL: `http://127.0.0.1:8766/?review=1`
- Local published-baseline preview: `http://127.0.0.1:8767/` (detached worktree at the live `main` commit; local Appwrite access and backup import disabled)
- Publication state: not approved, not deployed to Pages
- Candidate application snapshot and review workflow documentation/checks are committed on the local review branch.
- Pull request: [draft #3](https://github.com/Goombat/enac-epl-s-prepa/pull/3); no merge or publication has occurred.

## Candidate changes

- Expands the question bank from 709 to 749 QCM and physics from 13 to 21 chapters.
- Splits the app shell into `index.html`, `app.css`, and `app.js`.
- Adds adaptive planning, synthesis questions, response-time tracking, and improved backup merging.
- Adds a local review mode that disables Appwrite login, synchronization, and backup import.

## Pending work and limitations

- Scientific correctness has not received an exhaustive independent review.
- Detailed MPSI capacity-by-capacity coverage remains incomplete.
- Real synchronization between two devices has not been tested.
- Automated checks cover data structure and selected logic, not scientific validity or live cloud behavior.
- The candidate and local baseline previews use separate browser storage. Use demonstration data only; do not log in or import production backups.

## Integration policy

Keep `main` as the published version. Integrate agent work into `review/codex-749` through pull requests and automated checks. Do not merge to `main` or publish until the user explicitly approves the candidate.
