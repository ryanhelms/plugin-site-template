# plugin-site-template

React + Vite + TypeScript static website template for `ryanhelms/marketplace` plugins, deployed to **Cloudflare Workers Static Assets** and built on **`@ryanhelms/tokens`** and **`@ryanhelms/ui`**.

## What is included

- **Helms Design System by default:** Consumes `@ryanhelms/tokens` and `@ryanhelms/ui` from GitHub Packages (`.npmrc` included), with dark-first console styling and a light/dark theme toggle.
- **Automatic `@ryanhelms/*` updates:** `.github/workflows/sync-ryanhelms-deps.yml` calls `ryanhelms/marketplace/.github/workflows/sync-ryanhelms-deps.yml@main` on `repository_dispatch: ryanhelms-package-published` (sent by `ryanhelms/marketplace-source` whenever `@ryanhelms/tokens`, `@ryanhelms/ui`, or other org packages publish), on a daily schedule, and alongside Dependabot.
- **Versioned builds & live display:** `scripts/resolve-version.mjs` resolves the canonical plugin version from `VITE_PLUGIN_VERSION` → `../.claude-plugin/plugin.json` → `plugin.site.json` → `package.json`, injects it into the UI (header badge, hero build facts, footer status bar), and emits `dist/version.json`.
- **Cloudflare Workers Static Assets deploy:** `.github/workflows/deploy-site.yml` calls `ryanhelms/marketplace/.github/workflows/deploy-site.yml@main` on push to `main` (and runs a dry-run build/test on PRs), tagging each deploy with `v<version>-<short-sha>` and supporting optional `<plugin>.helms.ai` custom domains.
- **Preinstalled & synced `rulebook`:** `.rules/` is subscribed to [`ryanhelms/plugin-rulebook-hub`](https://github.com/ryanhelms/plugin-rulebook-hub) (`packs: ["plugin-website"]`) with SHA-256 locking (`hub-lock.json`), embedded `.rules/sync.mjs`, and compiled projections for Claude Code, OpenAI Codex, and Google Antigravity.

## Quickstart

```bash
NODE_AUTH_TOKEN=$(gh auth token) npm install
npm run dev
```

Verify types, tests, rulebook projections, and the versioned static build:

```bash
npm run typecheck
npm test
npm run check:rules
npm run build
cat dist/version.json
```

## Using inside a plugin repository

The fastest way to add this template to an existing or new plugin repo is via the **`plugin-forge`** plugin (`forge_init_plugin` or `forge_add_site`).

To wire it manually into `<plugin-repo>/site/`:

1. Copy the template into `site/` and edit `site/plugin.site.json` and `site/wrangler.jsonc`.
2. Call `ryanhelms/marketplace/.github/workflows/release-plugin.yml@main` (or `deploy-site.yml@main`) on `push` to `main`.
3. Configure repository secrets:
   - `CLOUDFLARE_API_TOKEN` & `CLOUDFLARE_ACCOUNT_ID` for Cloudflare deploys
   - `PACKAGES_READ_TOKEN` (optional if the repo has GitHub Packages Actions Read access to `@ryanhelms/tokens` and `@ryanhelms/ui`)
