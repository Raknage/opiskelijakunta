# Subagents

Match isolation to whether the subagent reads or writes, and whether its output belongs in the same PR or a separate one.

## Shared Checkout vs. Worktree Isolation

- **Shared checkout (no worktree):**
  - Read-only research, codebase searches, audits, and diff reviews.
  - Sequential implementation steps on a single branch.
- **Worktree-isolated subagents:**
  - Independent features or fixes that should become separate PRs.
  - Parallel exploratory prototypes comparing two approaches.

## Avoiding Hotspot File Collisions

In this repository, these files are high-conflict hotspots:

- `package.json` and `pnpm-lock.yaml`
- `astro.config.mjs` and `cloudflare.config.ts`
- Shared layouts, navigation, and i18n helpers

Rules when running parallel write subagents:

1. Never have two parallel subagents add/upgrade dependencies or edit shared config at the same time.
2. Sequence dependency/schema/config changes first (merge to `main`, then branch) or assign one coordinator agent to own hotspot files while subagents edit disjoint routes/components.
3. Keep each subagent's brief explicit about owned files and expected verification output.

## Pre-PR Review Subagent

For non-trivial changes, run a fresh review subagent against `git diff origin/main...HEAD` to check for Astro/React hydration issues, i18n parity regressions, broken EmDash queries, or unintended edits outside scope.
