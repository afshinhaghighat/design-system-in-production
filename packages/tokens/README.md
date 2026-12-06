# @afshinhaghighat/kiln-tokens

Design tokens for [Kiln](https://github.com/afshinhaghighat/design-system-in-production): JSON
sources in three tiers, validated at build time and compiled to CSS variables, JSON and typed JS.

```bash
npm install @afshinhaghighat/kiln-tokens
```

## Use

```ts
import '@afshinhaghighat/kiln-tokens/tokens.css';
```

```css
.promo {
  padding: var(--kiln-space-6);
  background: var(--kiln-color-accent-subtle);
  color: var(--kiln-color-accent-text);
}
```

```ts
import { cssVar, tokens, semanticTokenNames, type TokenName } from '@afshinhaghighat/kiln-tokens';

cssVar('color-accent-default'); // 'var(--kiln-color-accent-default)'
tokens['color-accent-default']; // '#416c5f' (resolved light value)
```

## Exports

| Entry | Contents |
| --- | --- |
| `@afshinhaghighat/kiln-tokens` | `tokens`, `darkTokens`, `tokenMeta`, `semanticTokenNames`, `cssVar`, `cssVarName`, types `TokenName`, `SemanticTokenName`, `TokenTier` |
| `@afshinhaghighat/kiln-tokens/tokens.css` | All variables in `@layer kiln.tokens`; dark values on `[data-kiln-theme="dark"]` and `prefers-color-scheme` |
| `@afshinhaghighat/kiln-tokens/tokens.json` | `{ light, dark, meta }` |

## Tiers

- **Primitive** (`color-clay-600`, `space-4`): raw values, internal.
- **Semantic** (`color-accent-default`): roles; the only tokens products may override.
- **Component** (`focus-ring-width`, `control-height`): locked aliases used by components.

Docs: [architecture](../../docs/architecture.md) · [theming](../../docs/theming.md)

MIT © [Afshin Haghighatnia](https://afshin.dev)
