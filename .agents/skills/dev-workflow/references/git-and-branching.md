# Git and Branching

## Trunk-Based Model

- **`main` is the single long-lived branch.** Keep it clean, green, and deployable.
- Do not commit directly to `main` or leave uncommitted edits (especially `package.json` / `pnpm-lock.yaml`) in the `main` checkout.
- Avoid long-lived `dev` or section-named branches (`pages`, `palvelut`, etc.) unless a deployment pipeline explicitly requires one.

## Branch Naming

Branch from `origin/main` using short, descriptive prefixes:

- `feat/<short-name>` — new user-facing capability or route
- `fix/<short-name>` — bug fix
- `chore/<short-name>` — dependencies, CI, config, or cleanup
- `exp/<short-name>` — throwaway spike/prototype (safe to discard without merging)

T3 Code worktree threads may use `t3/<short-name>`; treat them like short-lived feature branches and delete them once merged or abandoned.

## Updating an Open Branch

Prefer rebasing over merge commits so history stays linear:

```bash
git fetch origin
git rebase origin/main
pnpm install --frozen-lockfile   # if pnpm-lock.yaml changed
git push --force-with-lease
```

For older PRs that need conflict resolution or updating, use the `modernize` skill.
