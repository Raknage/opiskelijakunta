# PRs and CI

## Local Verification Gate

Run before pushing or opening a PR:

```bash
pnpm check && pnpm build
```

- `pnpm check` runs `astro check && vp check` (Astro/TypeScript typechecking, linting, and formatting).
- `pnpm build` verifies the full Astro + Cloudflare + EmDash production bundle.

If formatting fails, run `pnpm format` and re-run `pnpm check`.

## Scoping PRs

- Keep each PR focused on one logical change.
- Separate dependency upgrades, refactors, and cleanup from new features so reviews and rollbacks stay simple.
- Use the `file-pr` skill when opening a PR, and `babysit-pr` when monitoring CI and review comments.

## CI and Previews

- `.github/workflows/ci.yml` runs `pnpm install --frozen-lockfile`, `pnpm check`, and `pnpm build` on pushes to `main` and pull requests targeting `main`.
- If Cloudflare preview deployments are connected, verify the preview URL for visual/CMS changes before merging.
