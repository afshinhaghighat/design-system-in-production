# ADR 0003: Products override semantic tokens only

**Status:** Accepted · **Date:** 2026-12-04

## Context

Glaze & Co runs a seasonal "Holiday firing" look with a teal accent. Without a rule, the
quickest route is to override whatever CSS variable looks right, including primitives
(`--kiln-color-clay-600`) and component internals (`--kiln-focus-ring-width`). That makes every
token rename a silent product break and lets products undo accessibility decisions.

## Decision

Tokens have three tiers:

| Tier | Example | Who reads it | Overridable |
| --- | --- | --- | --- |
| Primitive | `color-clay-600` | the tokens package only | No |
| Semantic | `color-accent-default` | components and products | **Yes** |
| Component | `focus-ring-width`, `control-height` | components only | No (locked) |

`<Theme overrides>` and `themeToCss()` accept `ThemeOverrides`, a type built from the
semantic token names. Anything else is a TypeScript error, and at runtime the key is dropped
with a development warning. Component CSS lives in `@layer kiln.components`, so product
CSS can still restyle layout without `!important`.

## Consequences

- The holiday theme is five lines and can't remove focus rings or shrink touch targets.
- `darkOverrides` apply when the Theme, or an ancestor Theme, has an explicit `dark` mode.
  For `system` mode, a product writes `themeToCss()` output inside a
  `prefers-color-scheme` media query.
- Some legitimate wishes (a taller button for one hero) need a new semantic role or a
  component prop, which means a conversation with the system first. That is intended.

## Example

```tsx
import { Theme, type ThemeOverrides } from '@afshinhaghighat/kiln-react';

const holiday: ThemeOverrides = { 'color-accent-default': '#1d5f5a' };
// const broken: ThemeOverrides = { 'focus-ring-width': '0' }; // TS2353

<Theme overrides={holiday}>{children}</Theme>;
```
