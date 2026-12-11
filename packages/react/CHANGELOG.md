# @afshinhaghighat/kiln-react

## 2.1.0

### Minor Changes

- 33e0fbf: Refreshed colour palette and typography: brand primitives move to a celadon accent with cobalt info/focus colours and cool neutrals, and `font-family-display` is now Montserrat. Token names are unchanged.

### Patch Changes

- Updated dependencies [33e0fbf]
  - @afshinhaghighat/kiln-tokens@2.1.0

## 2.0.0

### Major Changes

- ea6a153: Remove the deprecated `variant` prop from `Button`. Use `tone` and `emphasis`, or run `npx kiln-upgrade-v2 src`.

### Minor Changes

- 433224c: A nested `Theme` without `mode` now inherits its ancestor's mode, so `darkOverrides` apply inside dark pages. Adds `useThemeMode()`.

### Patch Changes

- Updated dependencies [33453d3]
  - @afshinhaghighat/kiln-tokens@2.0.0

## 1.1.1

### Patch Changes

- Updated dependencies [a96bcc6]
  - @afshinhaghighat/kiln-tokens@1.1.1

## 1.1.0

### Minor Changes

- 8862946: Add `tone` (accent, neutral, danger) and `emphasis` (solid, soft, ghost) to `Button`. `variant` still works but is deprecated and warns once in development.
- 9d7db35: Ship the `kiln-upgrade-v2` codemod: rewrites `Button variant` and `color-brand-*` references ahead of 2.0.

### Patch Changes

- Updated dependencies [67e90c2]
  - @afshinhaghighat/kiln-tokens@1.1.0

## 1.0.0

### Major Changes

- f4714a5: First release: Theme, layout and type primitives, Button, Field and form controls, Tabs, NavBar, Breadcrumbs, Stepper and Alert.

### Patch Changes

- Updated dependencies [f4714a5]
  - @afshinhaghighat/kiln-tokens@1.0.0
