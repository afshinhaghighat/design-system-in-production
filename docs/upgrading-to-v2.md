# Upgrading from 1.x to 2.0

Kiln 2.0 removes two APIs that were deprecated in 1.1. Why: [ADR 0005](adr/0005-v2-breaking-changes.md).

## What changed

### 1. `Button` `variant` → `tone` + `emphasis`

| 1.x | 2.0 |
| --- | --- |
| `variant="primary"` | `tone="accent"` (default, can be omitted) |
| `variant="secondary"` | `tone="neutral" emphasis="soft"` |
| `variant="danger"` | `tone="danger"` |

New combinations that 1.x couldn't express: `tone="danger" emphasis="soft"`,
`tone="neutral" emphasis="ghost"`, and so on.

### 2. `color-brand-*` tokens → `color-accent-*`

| 1.x | 2.0 |
| --- | --- |
| `--kiln-color-brand-default` | `--kiln-color-accent-default` |
| `--kiln-color-brand-hover` | `--kiln-color-accent-hover` |
| `--kiln-color-brand-subtle` | `--kiln-color-accent-subtle` |
| `--kiln-color-brand-text` | `--kiln-color-accent-text` |
| `--kiln-color-brand-on` | `--kiln-color-accent-on` |

The same rename applies to `cssVar('color-brand-…')` and to `ThemeOverrides` keys.

## Steps

1. Upgrade to the latest 1.x first and fix any deprecation warnings you can.
2. Bump both packages together:
   ```bash
   npm install @afshinhaghighat/kiln-react@^2 @afshinhaghighat/kiln-tokens@^2
   ```
3. Run the codemod over your source (it handles `.tsx/.ts/.jsx/.js/.css/.scss/.mdx`):
   ```bash
   npx kiln-upgrade-v2 src --dry-run   # see what would change
   npx kiln-upgrade-v2 src
   ```
4. Type-check. Anything the codemod couldn't rewrite (for example `variant={kind}`) was printed
   with a `!` and will show up as a type error.
5. Search for leftovers: `grep -r "color-brand" src` should return nothing.

## Rehearse it

The repo contains a consumer written for 1.x in
[examples/upgrade-exercise](../examples/upgrade-exercise). From the repo root:

```bash
pnpm upgrade:exercise
```

Expected output (abridged):

```
▸ 1. Type-check the 1.x code against kiln-react@2.0.0
  src/App.tsx(11,25): error TS2353: … 'color-brand-default' does not exist in type …
  src/App.tsx(21,21): error TS2322: … 'variant' …
  → 5 type error(s), as expected for a major upgrade.
▸ 2. Run the codemod shipped in the package
✓ src/App.tsx
✓ src/gift-card.css
▸ 3. Type-check again
✓ Upgrade rehearsed: 5 errors before, 0 after, codemod from kiln-react@2.0.0.
```

CI runs this on every pull request.
