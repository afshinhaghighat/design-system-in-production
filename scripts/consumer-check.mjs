// Acceptance check: a clean project that installs the packed packages (no workspace links,
// no source access) can type-check and render the product's representative form using
// public exports only.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createConsumer, packPackages, root, run, step } from './lib/consumer.mjs';

const work = join(root, '.consumer-check');
const tarballs = packPackages(work);
const app = join(work, 'app');
const booking = join(root, 'apps/glaze-studio/src/booking');

createConsumer(app, tarballs, {
  devDependencies: { esbuild: '^0.28.2' },
  copy: [
    [join(booking, 'BookingForm.tsx'), 'src/BookingForm.tsx'],
    [join(booking, 'validation.ts'), 'src/validation.ts'],
  ],
  files: {
    'src/render.tsx': `import { renderToString } from 'react-dom/server';
import { BookingForm } from './BookingForm';
import { emptyDraft } from './validation';

const html = renderToString(
  <BookingForm
    draft={{ ...emptyDraft('wheel-101', 'w101-a'), name: 'Mara' }}
    onChange={() => {}}
    onSubmit={() => {}}
    initialErrors={{ email: 'Enter an email like name@example.com.' }}
  />,
);
console.log(html);
`,
  },
});

step('Type-checking the copied form against the published type definitions');
run('npx', ['tsc', '-p', '.'], app);

step('Resolving the CSS entry points');
const resolved = run(
  'node',
  [
    '-e',
    "for (const s of ['@afshinhaghighat/kiln-tokens/tokens.css','@afshinhaghighat/kiln-react/styles.css']) console.log(import.meta.resolve(s))",
    '--input-type=module',
  ],
  app,
  { capture: true },
);
console.log(resolved.trim());

step('Rendering the booking form on the server');
run('npx', ['esbuild', 'src/render.tsx', '--bundle', '--platform=node', '--format=esm', '--packages=external', '--outfile=out/render.mjs', '--log-level=warning'], app);
const html = run('node', ['out/render.mjs'], app, { capture: true });

const expectations = [
  ['form landmark', /<form[^>]*aria-label="Your details"/],
  ['labelled name input', /<label[^>]*for="field-name"[^>]*>Full name/],
  ['email marked invalid', /id="field-email"[^>]*aria-invalid="true"|aria-invalid="true"[^>]*id="field-email"/],
  ['error summary', /Please fix 1 field/],
  ['experience select', /<select/],
  ['policy fieldset', /<fieldset[^>]*id="field-terms"/],
  ['submit button', /<button[^>]*type="submit"[^>]*>.*Review booking/],
];
let failed = 0;
for (const [name, pattern] of expectations) {
  const ok = pattern.test(html);
  if (!ok) failed++;
  console.log(`  ${ok ? '✓' : '✗'} ${name}`);
}
const version = JSON.parse(readFileSync(join(app, 'node_modules/@afshinhaghighat/kiln-react/package.json'), 'utf8')).version;
if (failed) {
  console.error(`\n✗ consumer check failed (${failed} expectation(s)).`);
  process.exit(1);
}
console.log(`\n✓ A clean consumer rendered the booking form with @afshinhaghighat/kiln-react@${version}.`);
