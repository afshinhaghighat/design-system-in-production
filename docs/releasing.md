# Releasing

Kiln uses [Changesets](https://github.com/changesets/changesets). Both packages are in one
`fixed` group, so they always release with the same version (ADR 0002).

## Day to day

1. Make your change on a branch.
2. Add a changeset: `pnpm changeset`. Choose the bump:
   - **patch**: bug fixes, token value tweaks that keep names (e.g. the 1.1.1 contrast fix).
   - **minor**: new components, props or tokens; deprecations.
   - **major**: removing or renaming anything public: props, exports, token names, CSS entry points.
3. Write the summary for a consumer: what changed and what they should do.
4. Open a PR. CI builds, tests, renders the clean consumer and rehearses the upgrade.

## Cutting a release

With an `NPM_TOKEN` secret configured, the `Release` workflow opens a **chore: version packages**
PR whenever changesets land on `main`. Merging it publishes both packages to npm with provenance.

To release by hand:

```bash
pnpm version-packages   # applies changesets: bumps versions, writes CHANGELOG.md files
git commit -am "chore: version packages"
npm login               # once, as a member of the @afshinhaghighat scope
pnpm release            # builds and runs `changeset publish`
git push --follow-tags
```

## Breaking changes

1. Ship the new API in a **minor**, keep the old one working with a one-time development warning.
2. Ship or update a codemod in `packages/react/bin/`.
3. Extend `examples/upgrade-exercise` so the old API is covered.
4. Remove the old API in the **major**, write an upgrading guide in `docs/` and an ADR.
