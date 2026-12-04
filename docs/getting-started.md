# Getting started

Kiln is two packages:

- `@afshinhaghighat/kiln-tokens`: CSS variables, JSON and typed JS for every design token.
- `@afshinhaghighat/kiln-react`: React 18/19 components that read those tokens.

> The packages are prepared for npm but not published yet. Until they are, install from the
> repo: `pnpm build && pnpm --filter "./packages/*" pack` gives you two `.tgz` files you can
> `npm install ./path/to/file.tgz`. `pnpm consumer:check` does exactly this.

## 1. Install

```bash
npm install @afshinhaghighat/kiln-react @afshinhaghighat/kiln-tokens
```

`react` and `react-dom` (18.3+ or 19) are peer dependencies.

## 2. Load the CSS, in this order

```ts
// main.tsx
import '@afshinhaghighat/kiln-tokens/tokens.css'; // variables, light + dark
import '@afshinhaghighat/kiln-react/styles.css';  // components, in @layer kiln.components
import './app.css';                                // your product CSS (wins over the layer)
```

Load the fonts the tokens name (Inter for body, Playfair Display for headings) or override
`font-body` / `font-heading` with your own.

## 3. Wrap the app in a Theme

```tsx
import { Theme } from '@afshinhaghighat/kiln-react';

createRoot(root).render(
  <Theme mode="system">
    <App />
  </Theme>,
);
```

## 4. Build a form

```tsx
import { Button, Field, Select, Stack, TextInput } from '@afshinhaghighat/kiln-react';

export function Waitlist() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setError(email.includes('@') ? undefined : 'Enter an email like name@example.com.');
      }}
    >
      <Stack gap={4}>
        <Field label="Email" hint="We only email about this class." error={error} required>
          <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Level">
          <Select placeholder="Choose one" options={[{ value: 'new', label: 'New to clay' }]} />
        </Field>
        <Button type="submit">Join the waitlist</Button>
      </Stack>
    </form>
  );
}
```

**Expected output:** a labelled email input and select. Submitting an empty email shows the
error under the input, sets `aria-invalid="true"` on it and adds the error to its accessible
description (`aria-describedby` points at the error, then the hint).

## 5. Use tokens in your own CSS

```css
.promo {
  padding: var(--kiln-space-6);
  border-radius: var(--kiln-radius-surface);
  background: var(--kiln-color-accent-subtle);
  color: var(--kiln-color-accent-text);
}
```

Read semantic tokens (`color-*`, `radius-control`, `radius-surface`, `font-body` …) and the
scales (`space-*`, `font-size-*`). Don't read primitives like `color-clay-600`; they can change
in any release. In TypeScript, `cssVar('color-accent-default')` is typed against every token name.

Next: [Theming](theming.md) · [Components](components.md)
