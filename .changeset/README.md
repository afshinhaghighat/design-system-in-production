# Changesets

Every pull request that changes a published package adds a changeset:

```bash
pnpm changeset
```

Pick the packages, the bump type (patch, minor or major) and write one line for the changelog
from a consumer's point of view. The two packages are versioned together (`fixed`), so a
release always ships a matching `kiln-tokens` and `kiln-react`.

See [docs/releasing.md](../docs/releasing.md) for the full release flow.
