# ADR 0005: Breaking release: `brand` → `accent`, `variant` → `tone`

**Status:** Accepted · **Date:** 2026-12-04

## Context

Two 1.0 decisions aged badly once the product was built:

1. **`color-brand-*`** described who owns the colour, not what it does. Glaze & Co's holiday
   theme changes the "brand" colour to teal, which reads as a contradiction. The role is
   "the accent used for primary actions and highlights".
2. **`<Button variant="primary | secondary | danger">`** mixed two questions: what colour role
   (accent, neutral, danger) and how loud (solid, soft, ghost). The product needed a soft
   danger button and a ghost neutral one, which `variant` can't express.

## Decision

- 1.1.0 (minor): add `color-accent-*` and `tone` + `emphasis`. Keep `color-brand-*` as
  aliases and `variant` as a deprecated prop that maps to the new ones and warns once.
  Ship the `kiln-upgrade-v2` codemod.
- 1.1.1 (patch): move `color-accent-default` from clay-500 to clay-600. axe flagged white
  button text at 4.26:1; clay-600 gives 5.94:1.
- 2.0.0 (major): remove `variant` and the `color-brand-*` aliases.

## Evidence

- `pnpm upgrade:exercise` installs 2.0 into a consumer written for 1.x: 5 type errors before
  the codemod, 0 after, and no `color-brand` references left.
- Glaze & Co was migrated in the 1.1 cycle, before 2.0 removed anything.

## Consequences

- Every consumer touches their buttons once. TypeScript points to each call site.
- `variant={someVariable}` can't be rewritten mechanically; the codemod reports those lines.
