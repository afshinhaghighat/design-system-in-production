# Acceptance checks

Every check below runs from a clean checkout. Node 22+ and pnpm 10 are required
(`corepack enable` gives you the pinned pnpm).

```bash
git clone https://github.com/afshinhaghighat/design-system-in-production.git
cd design-system-in-production
pnpm install
```

| # | Check | Command | Expected |
| --- | --- | --- | --- |
| 1 | Packages build | `pnpm build` | `kiln-tokens: 114 tokens (33 semantic) → dist/` and a tsup success line |
| 2 | Unit tests | `pnpm test` | tokens: 7 passed · react: 25 passed · product: 4 passed |
| 3 | Types | `pnpm typecheck` | no output, exit 0 |
| 4 | Clean consumer renders the product's form from public exports | `pnpm consumer:check` | seven ✓ lines and `A clean consumer rendered the booking form with @afshinhaghighat/kiln-react@2.0.0` |
| 5 | Consumer upgrade from 1.x | `pnpm upgrade:exercise` | `5 errors before, 0 after` |
| 6 | Product flow + accessibility | `pnpm exec playwright install chromium && pnpm e2e` | 18 passed (desktop + mobile, including axe on 4 states) |
| 7 | Storybook | `pnpm storybook` | opens on port 6006; the Accessibility panel shows no violations |
| 8 | The demo | `pnpm dev` | Glaze & Co on http://localhost:5173 |
| 9 | Pages bundle | `pnpm pages` | `_site/` with the site, `product/` and `storybook/` |

## The main workflow, by hand

1. `pnpm dev`, open the product.
2. Click **Book** on *Glaze Lab*, pick **Tue 15 Dec**, **Continue**.
3. Press **Review booking** with the form empty: an error summary lists 5 fields; each link
   focuses its field.
4. Fill name, email, experience, pick a glaze swatch, accept the policy, review, confirm.
   The confirm button shows a busy state, then a success status with a booking reference.
5. Toggle **Holiday firing** and **Dark**: accent colours change, focus rings and control sizes
   don't.
