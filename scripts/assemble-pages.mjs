// Build the GitHub Pages bundle: case-study site at the root, the Glaze & Co product at
// /product/ and Storybook at /storybook/. PAGES_BASE defaults to the repo's Pages path.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, run, step } from './lib/consumer.mjs';

const base = process.env.PAGES_BASE ?? '/design-system-in-production/';
const out = join(root, '_site');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

step('Building packages');
run('pnpm', ['build'], root);

step(`Building the case-study site (base ${base})`);
process.env.SITE_BASE = base;
run('pnpm', ['--filter', 'kiln-site', 'build'], root);
cpSync(join(root, 'apps/site/dist'), out, { recursive: true });

step('Building the Glaze & Co product');
process.env.GLAZE_BASE = `${base}product/`;
run('pnpm', ['--filter', 'glaze-studio', 'build'], root);
cpSync(join(root, 'apps/glaze-studio/dist'), join(out, 'product'), { recursive: true });

step('Building Storybook');
run('pnpm', ['--filter', '@afshinhaghighat/kiln-react', 'build-storybook'], root);
cpSync(join(root, 'packages/react/storybook-static'), join(out, 'storybook'), { recursive: true });

writeFileSync(join(out, '.nojekyll'), '');
console.log(`\n✓ Pages bundle ready in _site/ (base ${base})`);
