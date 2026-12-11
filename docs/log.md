# Documentation Log

## 2026-12-11

- Upgraded `@ryanhelms/docs` (`^0.3.1`), `@ryanhelms/ui` (`^0.18.1`), and `@ryanhelms/tokens` (`^0.14.1`), and updated `renderLocalSyncDepsWorkflow` in `scripts/configure-deploy.mjs` (plus `.github/workflows/sync-ryanhelms-deps.yml`) to default `commitMode` to `direct` with GitHub App token minting and verified-build PR fallback.
- Updated [Deployment & Sync](architecture/deployment.md), `scripts/configure-deploy.mjs`, and `.github/workflows/sync-ryanhelms-deps.yml` to reference the standalone `@ryanhelms/*` package repositories (`ryanhelms/tokens`, `ryanhelms/ui`, `ryanhelms/docs`, `ryanhelms/okf`) instead of the retiring `ryanhelms/marketplace-source` repo.

## 2026-12-10

- Updated `scripts/validate-deploy-config.mjs` to support Rulebook v3 multi-hub `hubs[]` subscriptions (with legacy v1/v2 migration warnings) and migrated repository `.rules/` and `.rules/sync.mjs` to Rulebook `0.3.0` config v3 / lockfile v2.
- Initialized canonical OKF 0.2 documentation bundle powered by `@ryanhelms/docs` and `@ryanhelms/ui@0.16.0`.
- Added interactive Obsidian-style Knowledge Graph (`/docs/graph`), collapsible/pinnable per-URL rails, BM25 search (`⌘K`), SHA-256 provenance verification, and `/llms.txt` agent endpoints.
- Subscribed `.rules/` to `ryanhelms/plugin-site-rulebook-hub` and added `.githooks/pre-commit` + `scripts/check-docs-precommit.mjs` for commit-time docs-code parity and OKF validation.
