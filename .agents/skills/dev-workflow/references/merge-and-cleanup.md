# Merge and Cleanup

## Merging

- Default to **Squash & merge** into `main` so `main` stays linear (one clean commit per PR, trivial to `git revert`).
- Keep GitHub's **"Automatically delete head branches"** setting enabled so merged remote branches do not accumulate.

## Post-Merge Cleanup Checklist

Run immediately after a PR merges (or when discarding an experiment):

1. **Remove finished worktrees:**
   - For T3-managed worktrees, close/archive the worktree thread (or let T3 remove it).
   - For manual worktrees:
     ```bash
     git worktree remove <path>
     git worktree prune
     ```
2. **Fast-forward `main` and prune remote-tracking refs:**
   ```bash
   git checkout main
   git pull --ff-only
   git fetch --prune
   ```
3. **Delete merged or abandoned local branches:**
   ```bash
   git branch --merged main
   git branch -d <branch>     # merged branch
   git branch -D <branch>     # abandoned experiment (e.g. exp/*)
   ```
4. **Delete stale remote branches** if not auto-deleted:
   ```bash
   git push origin --delete <branch>
   ```
