# Theming

## Modes

`tokens.css` ships light and dark values. Pick a mode per subtree with `<Theme>`:

```tsx
<Theme mode="system">…</Theme> // follows prefers-color-scheme (default at the top)
<Theme mode="dark">…</Theme>   // sets data-kiln-theme="dark" on the wrapper
<Theme mode="light">…</Theme>
```

A nested `<Theme>` without `mode` inherits its ancestor's mode. `useThemeMode()` reads it.

Without React, set the attribute yourself: `<html data-kiln-theme="dark">`.

## Semantic overrides

Products may change **semantic roles** only (ADR 0003):

```tsx
import { Theme, type ThemeOverrides } from '@afshinhaghighat/kiln-react';

const holiday: ThemeOverrides = {
  'color-accent-default': '#2546a8',
  'color-accent-hover': '#1a3380',
  'color-accent-subtle': '#e0e7fa',
  'color-accent-text': '#2546a8',
};
const holidayDark: ThemeOverrides = {
  'color-accent-default': '#93a9e8',
  'color-accent-subtle': '#0f1f4f',
  'color-accent-text': '#e0e7fa',
};

<Theme mode={mode} overrides={holiday} darkOverrides={holidayDark}>
  <App />
</Theme>;
```

The overridable names are every token in `semantic.json`: `color-bg-*`, `color-text-*`,
`color-border-*`, `color-accent-*`, `color-info-*`, `color-success-*`, `color-warning-*`,
`color-danger-*`, `color-focus-ring`, `radius-control`, `radius-surface`, `font-body`,
`font-heading`, `font-code`. The list is exported as `semanticTokenNames`.

### What is locked

| Token | Why |
| --- | --- |
| `focus-ring-width`, `focus-ring-offset` | Keyboard users must always see focus |
| `control-height`, `control-height-sm` | Keeps touch targets at 44px / 36px |
| `control-padding-x`, `control-border-width` | Consistent control rhythm across products |
| all primitives | They are raw values; their names may change in any release |

Passing a locked name is a TypeScript error. If types are bypassed, the key is dropped and a
warning is logged once in development.

### Server-rendered or CSS-only themes

```ts
import { themeToCss } from '@afshinhaghighat/kiln-react';

themeToCss('.holiday', { 'color-accent-default': '#2546a8' });
// .holiday {
//   --kiln-color-accent-default: #2546a8;
// }
```

For `system` mode with dark overrides, wrap the dark rule in a media query:

```ts
const css = `${themeToCss(':root', holiday)}
@media (prefers-color-scheme: dark) { ${themeToCss(':root', holidayDark)} }`;
```

## Check contrast when you override

Overrides are where accessibility regressions sneak in. The accent you choose must reach
4.5:1 against `color-accent-on` (white in light mode, near-black in dark). The case-study site
has a live contrast checker in section 01, and `pnpm e2e` runs axe against the holiday theme in
both modes.

## Product CSS and the cascade

Component CSS is inside `@layer kiln.components`. Unlayered product CSS beats it regardless of
specificity, so `.my-page .kiln-card { padding: 0 }` works without `!important`. Prefer reading
tokens over targeting Kiln's internal class names, which are not a public API (see ADR 0004).
