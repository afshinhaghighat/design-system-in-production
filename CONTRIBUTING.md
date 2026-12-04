# Contributing

Thanks for taking a look. Kiln is small on purpose, so the bar for adding to it is a real
product need.

## Setup

```bash
corepack enable
pnpm install
pnpm build        # packages must be built before the apps can import them
pnpm dev          # Glaze & Co on :5173
pnpm storybook    # Storybook on :6006
```

## Before you open a PR

```bash
pnpm typecheck && pnpm test && pnpm e2e
pnpm consumer:check     # if you changed exports, packaging or the booking form
pnpm upgrade:exercise   # if you touched Button or token names
```

## Adding a component

1. A product needs it in more than one place, or two products need it (see ADR 0004).
2. Add it under `packages/react/src/components/`, export it from `src/index.ts`.
3. Read semantic and component tokens only. Put CSS in `src/styles.css` inside `@layer kiln.components`.
4. Add tests (behaviour + accessibility wiring) and a story that imports from the package name.
5. Use it in Glaze & Co so it has a real consumer.
6. `pnpm changeset` with a **minor** bump.

## Adding or changing tokens

- Primitives in `primitives.json` must be literal values.
- Components and products read semantic tokens. New semantic roles need a dark value.
- Renaming or removing a semantic token is a **major** change (deprecate first).
- Check contrast for any colour role used for text or on text.

## Commit style

Conventional commits (`feat(react): …`, `fix(tokens): …`, `docs: …`). Small, focused PRs.

## Code of conduct

Be kind and specific. Assume good intent.
