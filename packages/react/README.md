# @afshinhaghighat/kiln-react

Accessible React components for [Kiln](https://github.com/afshinhaghighat/design-system-in-production):
primitives, form controls, navigation and feedback, styled with Kiln tokens.

```bash
npm install @afshinhaghighat/kiln-react @afshinhaghighat/kiln-tokens
```

```tsx
import '@afshinhaghighat/kiln-tokens/tokens.css';
import '@afshinhaghighat/kiln-react/styles.css';
import { Button, Field, TextInput, Theme } from '@afshinhaghighat/kiln-react';

<Theme mode="system">
  <Field label="Email" error={error} required>
    <TextInput type="email" />
  </Field>
  <Button type="submit">Join</Button>
</Theme>;
```

## Components

`Theme` · `Stack` · `Heading` · `Text` · `VisuallyHidden` · `Card` · `Badge` · `Alert` ·
`Button` · `Field` · `TextInput` · `Textarea` · `Select` · `Checkbox` · `RadioGroup` · `Radio` ·
`Switch` · `Tabs` / `TabList` / `Tab` / `TabPanel` · `NavBar` · `Breadcrumbs` · `Stepper` · `Link`

Props and accessibility notes: [docs/components.md](../../docs/components.md) ·
[Storybook](https://afshinhaghighat.github.io/design-system-in-production/storybook/)

## Codemod

```bash
npx kiln-upgrade-v2 src --dry-run
npx kiln-upgrade-v2 src
```

Migrates `Button variant` and `color-brand-*` from 1.x to 2.0. See
[upgrading to v2](../../docs/upgrading-to-v2.md).

MIT © [Afshin Haghighatnia](https://afshin.dev)
