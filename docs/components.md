# Components

All components forward refs and pass unknown props to their main element. Import everything
from `@afshinhaghighat/kiln-react`. Live examples: [Storybook](https://afshinhaghighat.github.io/design-system-in-production/storybook/).

## Primitives

| Component | Key props | Notes |
| --- | --- | --- |
| `Theme` | `mode`, `overrides`, `darkOverrides` | See [Theming](theming.md). |
| `Stack` | `direction`, `gap` (space scale), `align`, `justify`, `wrap`, `as` | Flex layout. |
| `Heading` | `level` (1–4), `size` | Level sets the outline, size sets the look. |
| `Text` | `size`, `tone`, `weight`, `as` | Defaults to `<p>`. |
| `VisuallyHidden` | | Screen-reader-only content. |
| `Card` | `appearance` (`outline`/`raised`/`subtle`), `padding`, `interactive`, `as` | `interactive` lifts on hover and focus-within. |
| `Badge` | `tone` | Six tones. |

## Forms

| Component | Key props | Accessibility |
| --- | --- | --- |
| `Button` | `tone` (`accent`/`neutral`/`danger`), `emphasis` (`solid`/`soft`/`ghost`), `size`, `loading`, `fullWidth`, `leading`, `trailing` | `type="button"` by default. `loading` sets `aria-busy`, blocks clicks, keeps focus. |
| `Field` | `label`, `hint`, `error`, `required`, `disabled`, `as="fieldset"`, `id` | Generates ids, links hint and error via `aria-describedby`, sets `aria-invalid` and `required` on its control. Groups get `fieldset` + `legend`. |
| `TextInput` | `size`, `prefix`, `suffix`, native input props | Affixes are `aria-hidden`. |
| `Textarea` | native props | |
| `Select` | `options`, `placeholder`, `size` | Native `<select>`. Starts on the placeholder. |
| `Checkbox` | `label`, `description` | Takes the Field's description and validity, never its id. |
| `RadioGroup` / `Radio` | `options` or children, `value`/`defaultValue`, `onValueChange`, `orientation`, `appearance="card"` | Native radios sharing a name: arrow keys and form posts work without script. |
| `Switch` | `label` | Checkbox with `role="switch"`. |

`useField()` and `useFieldControlProps()` let you build your own control that plugs into `Field`.

## Navigation

| Component | Key props | Accessibility |
| --- | --- | --- |
| `Tabs`, `TabList`, `Tab`, `TabPanel` | `value`/`defaultValue`, `onValueChange`; `TabList` needs `aria-label`, `appearance` (`underline`/`pill`) | WAI-ARIA tabs, roving tabindex, ←/→ wrap, Home/End, automatic activation. |
| `NavBar` | `brand`, `items` (`current` marks the page), `actions`, `label` | `<header>` + labelled `<nav>`, `aria-current="page"`, disclosure menu under 720px. |
| `Breadcrumbs` | `items` | Last item is `aria-current="page"`. |
| `Stepper` | `steps`, `current`, `label` | Ordered list, `aria-current="step"`, completed steps announced as "(completed)". |
| `Link` | `tone` | Underlined by default. |

## Feedback

| Component | Key props | Accessibility |
| --- | --- | --- |
| `Alert` | `tone`, `title`, `action` | `danger`/`warning` use `role="alert"`, `info`/`success` use `role="status"`. |
