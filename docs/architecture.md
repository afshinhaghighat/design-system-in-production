# Architecture

```
design-system-in-production/
├─ packages/
│  ├─ tokens/            @afshinhaghighat/kiln-tokens
│  │  ├─ src/            primitives.json · semantic.json · components.json
│  │  ├─ scripts/        resolve.mjs (validate + resolve) · build.mjs (emit)
│  │  └─ dist/           tokens.css · tokens.json · index.js · index.d.ts
│  └─ react/             @afshinhaghighat/kiln-react
│     ├─ src/components/ Theme, Stack, Text, Card, Badge, Alert, Button, Field, inputs,
│     │                  RadioGroup, Tabs, navigation (NavBar, Breadcrumbs, Stepper, Link)
│     ├─ src/styles.css  all component CSS, in @layer kiln.components
│     ├─ bin/            kiln-upgrade-v2 codemod
│     └─ stories/        Storybook (imports the package name, not relative paths)
├─ apps/
│  ├─ glaze-studio/      Glaze & Co, the consuming product
│  └─ site/              case-study site (GitHub Pages root)
├─ examples/upgrade-exercise/   a consumer written for 1.x
├─ e2e/                  Playwright + axe against the product build
├─ scripts/              consumer-check, upgrade-exercise, assemble-pages
└─ docs/                 guides and ADRs
```

## From token to page

One value, followed through every layer:

| Layer | Where | What it says |
| --- | --- | --- |
| Primitive | `packages/tokens/src/primitives.json` | `color.clay.600 = #9a4f31` |
| Semantic | `packages/tokens/src/semantic.json` | `color.accent.default = {color.clay.600}`, dark `{color.clay.400}` |
| CSS | `dist/tokens.css` | `--kiln-color-accent-default: var(--kiln-color-clay-600);` |
| Component | `packages/react/src/styles.css` | `.kiln-button { --_bg: var(--kiln-color-accent-default) }` |
| Page | `apps/glaze-studio/src/booking/BookingFlow.tsx` | `<Button>Confirm and pay €42</Button>` |

References compile to `var()` rather than literal values, so overriding a semantic role on a
subtree (ADR 0003) flows into every component under it.

## Token build

`scripts/resolve.mjs` flattens the three JSON files into tokens tagged with their tier, then
rejects: duplicates, unknown references, circular references, primitives that reference other
tokens, and `$dark` values outside the semantic tier. `scripts/build.mjs` writes:

- `tokens.css`: light values on `:root`, dark values on `[data-kiln-theme="dark"]` and under
  `prefers-color-scheme: dark` for `:root:not([data-kiln-theme="light"])`, all in `@layer kiln.tokens`.
- `tokens.json`: `{ light, dark, meta }` for tools.
- `index.js` + `index.d.ts`: `tokens`, `darkTokens`, `tokenMeta`, `semanticTokenNames`,
  `cssVar()`, and the `TokenName` / `SemanticTokenName` union types.

## Components

- Plain CSS with `data-*` attributes for variants. No CSS-in-JS runtime, no class name hashing.
- Everything forwards refs and native attributes.
- `Field` owns ids and ARIA wiring through context, so controls are accessible by default.
- Native elements first: `Select` is a native select, `RadioGroup` uses native radios sharing
  a name, `Switch` is a checkbox with `role="switch"`.

## The product

Glaze & Co is a normal Vite + React app with seeded data (`src/data/classes.ts`). Its CSS is
unlayered and reads tokens only. Its one product-specific control is in `src/product/`
(ADR 0004). Its holiday theme is `src/product/holidayTheme.ts` (ADR 0003).

## Pages bundle

`pnpm pages` builds the site at `/`, the product at `/product/` and Storybook at
`/storybook/` into `_site/`, which the Pages workflow deploys.
