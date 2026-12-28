---
name: dev-workflow
description: Standard git, worktree, subagent, PR, merge, and cleanup loop for this repository. Use when starting a new feature/fix, coordinating parallel worktrees or subagents, preparing a PR, or cleaning up after a merge.
---

# Development Workflow

Use this trunk-based loop for changes in this repository. Keep `main` clean and deployable, isolate concurrent work with worktrees, verify locally before pushing, and clean up immediately after merge.

## The Loop

1. **Branch from clean `origin/main`** — Read [references/git-and-branching.md](references/git-and-branching.md).
2. **Isolate with a worktree when needed** — Read [references/worktrees.md](references/worktrees.md).
3. **Coordinate subagents without collisions** — Read [references/subagents.md](references/subagents.md).
4. **Verify locally, open a focused PR, and pass CI** — Read [references/prs-and-ci.md](references/prs-and-ci.md).
5. **Squash & merge, then clean up** — Read [references/merge-and-cleanup.md](references/merge-and-cleanup.md).

## Quick Decision Rules

| Situation                                       | Default Action                                                                                                                           |
| :---------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- |
| Quick single-file fix or read-only research     | Work in current checkout on a short-lived branch (no extra worktree).                                                                    |
| Parallel task, separate PR, or risky experiment | Use a dedicated worktree branched from `origin/main`.                                                                                    |
| Parallel subagents editing code                 | Give each its own worktree or strictly disjoint files; never split hotspot files (`package.json`, `pnpm-lock.yaml`, `astro.config.mjs`). |
| Updating an open branch from `main`             | `git fetch origin && git rebase origin/main`, then `git push --force-with-lease`.                                                        |
| Before opening or updating a PR                 | Run `pnpm check && pnpm build`.                                                                                                          |
| Merging a PR into `main`                        | **Squash & merge** with auto-delete head branch enabled.                                                                                 |
| After merge                                     | Remove the worktree, fast-forward `main`, prune remote refs, delete the local branch.                                                    |
