# Upgrade exercise: Kiln 1.x → 2.0

`src/` is a tiny consumer written against Kiln 1.x. It uses both APIs that 2.0 removed:

- `<Button variant="primary | secondary | danger">`
- the `color-brand-*` tokens (in CSS, in `cssVar()` and as `<Theme overrides>` keys)

Run the exercise from the repo root:

```bash
pnpm upgrade:exercise
```

It packs the current packages, installs them into a clean copy of this folder, and then:

1. type-checks the 1.x code against 2.x and prints the errors (expected to fail),
2. runs the shipped codemod, `npx kiln-upgrade-v2 src`,
3. type-checks again (expected to pass) and confirms no `color-brand` references remain.

The full guide is in [docs/upgrading-to-v2.md](../../docs/upgrading-to-v2.md).
