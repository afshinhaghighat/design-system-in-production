# Design System in Production

[![CI](https://github.com/afshinhaghighat/design-system-in-production/actions/workflows/ci.yml/badge.svg)](https://github.com/afshinhaghighat/design-system-in-production/actions/workflows/ci.yml)
[![Pages](https://github.com/afshinhaghighat/design-system-in-production/actions/workflows/pages.yml/badge.svg)](https://afshinhaghighat.github.io/design-system-in-production/)
[![License](https://img.shields.io/github/license/afshinhaghighat/design-system-in-production)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)

**Kiln** is a small, versioned React design system released alongside **Glaze & Co**, a pottery
studio booking app that consumes it the way an outside team would. The repo is a case study:
it follows one feature from token to page, documents where a product may bend the system and
where it can't, and rehearses a real breaking release.

**[Live case study](https://afshinhaghighat.github.io/design-system-in-production/)** ·
**[Glaze & Co demo](https://afshinhaghighat.github.io/design-system-in-production/product/)** ·
**[Storybook](https://afshinhaghighat.github.io/design-system-in-production/storybook/)** ·
**[Docs](docs/README.md)**

![The Kiln case-study site: a token followed from primitive to page](docs/images/kiln-site-hero-v1.png)

## What's inside

| Path | What it is |
| --- | --- |
| [`packages/tokens`](packages/tokens) | `@afshinhaghighat/kiln-tokens`: 114 tokens in three tiers, validated and compiled to CSS variables, JSON and typed JS |
| [`packages/react`](packages/react) | `@afshinhaghighat/kiln-react`: 20 accessible components (primitives, forms, navigation, feedback) plus the `kiln-upgrade-v2` codemod |
| [`apps/glaze-studio`](apps/glaze-studio) | Glaze & Co: catalogue, 3-step booking flow, validation, dark mode, a seasonal override and one product-only control |
| [`apps/site`](apps/site) | The case-study site deployed to GitHub Pages |
| [`examples/upgrade-exercise`](examples/upgrade-exercise) | A consumer written for 1.x, used to rehearse the 2.0 upgrade |
| [`e2e`](e2e) | Playwright flows and axe scans against the product build |
| [`docs`](docs) | Guides, architecture map and five ADRs |

## Why it exists

Most component libraries are demoed in isolation. The interesting questions only show up when
a product ships on one: which values may a product change, what happens when the system makes
a breaking change, and how do you prove a consumer can actually use the published package?
This repo answers those with code, tests and a running product rather than a slide.

## How it works

```
primitives.json ─┐                    ┌─ tokens.css   (CSS variables, light + dark, @layer kiln.tokens)
semantic.json  ──┼─ validate/resolve ─┼─ tokens.json
components.json ─┘                    └─ index.js + index.d.ts (TokenName, SemanticTokenName, cssVar)
                                              │
                    @afshinhaghighat/kiln-react  (styles.css in @layer kiln.components)
                                              │
                         Glaze & Co (imports package entry points only)
```

- **Three token tiers.** Primitives are raw values. Semantic roles (`color-accent-default`) are
  what components and products read. Component tokens (`focus-ring-width`, `control-height`) are locked.
- **Products override semantic roles only.** `<Theme overrides>` is typed against the semantic
  names, so the holiday theme can recolour the accent but can't remove focus rings ([ADR 0003](docs/adr/0003-semantic-overrides-only.md)).
- **Product-only controls stay in the product,** composed from public parts, with their limits
  written down ([ADR 0004](docs/adr/0004-product-specific-components.md)).
- **Fixed versioning with Changesets.** Breaking changes go deprecate → codemod → remove ([ADR 0002](docs/adr/0002-versioning-with-changesets.md), [ADR 0005](docs/adr/0005-v2-breaking-changes.md)).

![Glaze & Co booking flow, built only with Kiln components](docs/images/glaze-booking-v1.png)

## Quickstart

Requirements: Node 22+, pnpm 10 (`corepack enable`).

```bash
git clone https://github.com/afshinhaghighat/design-system-in-production.git
cd design-system-in-production
pnpm install
pnpm dev          # builds the packages, then serves Glaze & Co on http://localhost:5173
```

Other entry points:

```bash
pnpm storybook          # component catalogue with an accessibility panel, :6006
pnpm test               # unit tests for tokens and components
pnpm e2e                # Playwright + axe on desktop and mobile
pnpm consumer:check     # render the product's form in a clean project from packed tarballs
pnpm upgrade:exercise   # upgrade a 1.x consumer to 2.0 with the codemod
pnpm pages              # build the GitHub Pages bundle into _site/
```

## Use Kiln in your own app

> The packages are ready for npm but not published yet. Until then, `pnpm build` and
> `pnpm --filter "./packages/*" pack` produce tarballs you can `npm install ./file.tgz`.

```bash
npm install @afshinhaghighat/kiln-react @afshinhaghighat/kiln-tokens
```

```tsx
import '@afshinhaghighat/kiln-tokens/tokens.css';
import '@afshinhaghighat/kiln-react/styles.css';
import { Button, Field, Stack, TextInput, Theme } from '@afshinhaghighat/kiln-react';

export function App() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();
  return (
    <Theme mode="system">
      <form noValidate onSubmit={(e) => { e.preventDefault(); setError(email.includes('@') ? undefined : 'Enter a valid email.'); }}>
        <Stack gap={4}>
          <Field label="Email" hint="Receipts go here." error={error} required>
            <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Button type="submit">Join the waitlist</Button>
        </Stack>
      </form>
    </Theme>
  );
}
```

**Expected output:** a labelled email field and a celadon-coloured button. Submitting an empty
field shows the error under the input; the input gets `aria-invalid="true"` and the error is
read as part of its description.

More in [Getting started](docs/getting-started.md), [Theming](docs/theming.md) and [Components](docs/components.md).

## A product-specific override

```tsx
import { Theme, type ThemeOverrides } from '@afshinhaghighat/kiln-react';

const holiday: ThemeOverrides = {
  'color-accent-default': '#2546a8',
  'color-accent-subtle': '#e0e7fa',
};

<Theme overrides={holiday}>…</Theme>;              // ✓ semantic role
<Theme overrides={{ 'focus-ring-width': '0' }} />; // ✗ TS2353, and dropped at runtime
```

## Reproducing the upgrade

```bash
pnpm upgrade:exercise
# ▸ 1. Type-check the 1.x code against kiln-react@2.0.0
#   → 5 type error(s), as expected for a major upgrade.
# ▸ 2. Run the codemod shipped in the package
# ▸ 3. Type-check again
# ✓ Upgrade rehearsed: 5 errors before, 0 after
```

Guide: [docs/upgrading-to-v2.md](docs/upgrading-to-v2.md).

## Case study in brief

- **Constraint:** one team owns the system and the first product; accessibility (WCAG 2.1 AA) blocks releases.
- **Change:** split tokens and components, locked component tokens, renamed `brand` → `accent`
  and moved `Button` to `tone` + `emphasis` through a deprecation release.
- **Evidence:** axe flagged the 1.0 accent button at 4.26:1; v1.1.1 moved it to 5.94:1. The
  product passes axe in four states on desktop and mobile. CI renders the product's booking
  form from packed tarballs in a clean project, and rehearses the 2.0 upgrade (5 errors → 0).

All checks and how to reproduce them: [docs/acceptance-checks.md](docs/acceptance-checks.md).

## Known limitations

No overlays (dialog, menu, combobox) yet, React only, and `darkOverrides` need an explicit mode.
Full list: [docs/limitations.md](docs/limitations.md).

## Contributing and releases

Every merged change to the packages is logged in their changelogs ([kiln-react](packages/react/CHANGELOG.md), [kiln-tokens](packages/tokens/CHANGELOG.md)), and each version is tagged with a [GitHub release](https://github.com/afshinhaghighat/design-system-in-production/releases). Each pull request that changes a package adds a changeset (`pnpm changeset`).

See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/releasing.md](docs/releasing.md).

## License

[MIT](LICENSE) © [Afshin Haghighatnia](https://afshin.dev)
