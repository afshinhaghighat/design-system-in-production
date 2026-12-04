# ADR 0004: Product-specific components stay in the product

**Status:** Accepted · **Date:** 2026-12-04

## Context

The Glaze Lab class asks students to pick a glaze colour. The natural control is a row of
colour swatches. Kiln has no swatch picker, and only one screen in one product needs it.

## Decision

Build `GlazeSwatchPicker` inside the product
([apps/glaze-studio/src/product/GlazeSwatchPicker.tsx](../../apps/glaze-studio/src/product/GlazeSwatchPicker.tsx)),
composed from public Kiln parts: `Field as="fieldset"` + `RadioGroup` + `Radio`. Labels,
errors, `aria-invalid`, required state and arrow-key navigation stay Kiln's job. Only the
visual swatch is product CSS, scoped under `.glaze-swatches` and reading Kiln tokens for
everything except the swatch colour, which is data.

## Limits (documented on purpose)

- `Radio` forwards native props (`style`, `className` for the input) to the `<input>`, not to
  its label. The swatch colour therefore sits on a wrapper `<span>` the product owns:

  ```tsx
  <span className="glaze-swatch" style={{ '--swatch': glaze.hex } as CSSProperties}>
    <Radio value={glaze.id} label={glaze.name} />
  </span>
  ```

- The product CSS targets Kiln's class names (`.kiln-radio__dot`). Those are not a public API.
  A Kiln release may rename them; the product owns that risk and the e2e suite covers it.

## Promotion rule

When a second product needs the same control, it moves into Kiln as a real component with
its own stories and tests, and this ADR is superseded.
