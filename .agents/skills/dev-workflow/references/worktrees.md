# Worktrees

## When to Use a Worktree

- **Use a worktree** for any task running in parallel with other work, any task intended to become its own PR while `main` or another branch is active, or risky spikes (`exp/*`).
- **Skip a worktree** for read-only exploration, planning, or quick single-branch fixes when no other work is active in the checkout.
- In T3 Code, prefer T3-managed worktrees (`isolation: "worktree"` or worktree threads) over creating ad-hoc sibling directories by hand.

## Repo-Specific Setup in New Worktrees

This repo uses pnpm, Astro, EmDash, and Cloudflare. Gitignored local files are **not** copied automatically into a new worktree:

- **Dependencies:** Run `pnpm install` inside the new worktree. pnpm hard-links packages from its global store, so per-worktree `node_modules` is fast and disk-light.
- **Generated files:** `.astro/`, `dist/`, `.cloudflare/`, and `emdash-env.d.ts` are gitignored and regenerated per worktree by `pnpm dev` / `pnpm check` / `pnpm build`.
- **Secrets & local CMS state:** `.env`, `.dev.vars`, and `.emdash/*.db` are gitignored. Local `pnpm dev` and `pnpm build` work without `.env` (see `.env.example`), but copy `.env` / `.dev.vars` if the task needs configured secrets.
- **Dev server port collisions:** When running `pnpm dev` in multiple worktrees simultaneously, pass an explicit port:
  ```bash
  pnpm dev --port 4322
  ```
