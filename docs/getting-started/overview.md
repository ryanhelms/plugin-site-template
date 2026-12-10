---
type: Overview
title: Template Overview
description: Shared React + Vite + Cloudflare Workers Static Assets template built on @ryanhelms/tokens, @ryanhelms/ui, and @ryanhelms/docs.
status: stable
tags: [overview, template, okf, helms-ui]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T21:00:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# Template Overview

`plugin-site-template` is the canonical static website shell for every `ryanhelms/marketplace` plugin. Every deployed plugin site shares the same Helms Operator Console design system and verifiable documentation browser while staying zero-backend static HTML/JS/CSS on Cloudflare Workers Static Assets.

## Shared Package Stack

| Package | Responsibility |
| :--- | :--- |
| `@ryanhelms/tokens` | Design tokens (`--bg-*`, `--text-*`, `--accent*`, `--font-*`) for dark and light themes |
| `@ryanhelms/ui` | Single standard atomic components package (`atoms/`, `molecules/`, `organisms/`, `templates/` including `PluginSiteTemplate`) |
| `@ryanhelms/docs` | OKF 0.2 compiler, Vite plugin, CI hygiene validator, and Web 3.0 Knowledge Browser (`/docs`, `/docs/graph` interactive force graph, collapsible/pinnable per-URL rails, `⌘K` BM25 search) |

## Rulebook Hub & Pre-Commit Docs-Sync

- `.rules/` is subscribed to `ryanhelms/plugin-site-rulebook-hub` (`npm run check:rules`).
- Activate local pre-commit checks with `npm run hooks:install` (sets `core.hooksPath=.githooks`), running `scripts/check-docs-precommit.mjs` on every commit to enforce OKF 0.2 conformance, rulebook sync, version parity, and staged code-to-docs parity.

## Next Steps

- Review [Deployment Configuration](configuration.md) to bind a plugin repo to its Cloudflare domain and read-only plugin mounts.
- Read [Deployment Architecture](../architecture/deployment.md) to understand how version resolution, vault secrets, and rulebook sync run automatically in CI.
