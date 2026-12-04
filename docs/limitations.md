# Known limitations

Kiln is deliberately small. These are known gaps, not bugs:

- **No overlay components.** No dialog, popover, menu, tooltip or combobox yet. They need focus
  management and positioning work that the first product didn't require.
- **React only.** The tokens package works anywhere, but components exist only for React.
- **`darkOverrides` need an explicit mode.** In `mode="system"` the component can't know the OS
  setting at render time; use `themeToCss` inside a `prefers-color-scheme` media query.
- **`Radio` forwards native props to its `<input>`.** Styling the visible label of a single radio
  needs a wrapper element (see ADR 0004).
- **Internal class names (`.kiln-*`) are not a public API.** Products that target them (like the
  glaze swatches) own the risk of renames.
- **No RTL audit yet.** Components use logical properties where it mattered, but there is no
  right-to-left test pass.
- **Not on npm yet.** The packages are publish-ready; see [releasing](releasing.md).
