# ADR 0001: Monorepo with separate token and component packages

**Status:** Accepted · **Date:** 2026-12-04

## Context

Kiln has to serve React today, but the colour, spacing and type decisions are useful
outside React too (marketing pages, emails, a future non-React app). The first product,
Glaze & Co, is built by the same people who build the system, which makes it tempting to
import component internals or share CSS by relative path.

## Decision

One pnpm workspace with three kinds of member:

- `packages/tokens` → `@afshinhaghighat/kiln-tokens`: JSON sources compiled to CSS variables,
  JSON and typed JS. No React.
- `packages/react` → `@afshinhaghighat/kiln-react`: components. Depends on tokens.
- `apps/glaze-studio`: the product. Depends on both packages through `workspace:^` and
  imports only their package entry points (`exports` blocks deep imports).

Storybook stories import `@afshinhaghighat/kiln-react` through an alias to `src/index.ts`,
so a story can't use anything the package doesn't export.

## Consequences

- A product can adopt the tokens without the components.
- Workspace links can hide packaging mistakes, so CI also packs the packages and installs
  the tarballs into a clean project (`pnpm consumer:check`).
- Two packages to release; ADR 0002 keeps them in lockstep.
