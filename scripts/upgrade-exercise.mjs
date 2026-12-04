// Rehearse the 1.x → 2.0 upgrade like a consumer would: install the packed packages into a
// copy of examples/upgrade-exercise, watch TypeScript reject the old API, run the codemod
// that ships in the package, and type-check again.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createConsumer, packPackages, root, run, step } from './lib/consumer.mjs';

const work = join(root, '.upgrade-exercise');
const tarballs = packPackages(work);
const app = join(work, 'app');
createConsumer(app, tarballs, { copy: [[join(root, 'examples/upgrade-exercise/src'), 'src']] });

const version = JSON.parse(readFileSync(join(app, 'node_modules/@afshinhaghighat/kiln-react/package.json'), 'utf8')).version;
const major = Number(version.split('.')[0]);

step(`1. Type-check the 1.x code against kiln-react@${version}`);
let before = '';
try {
  before = run('npx', ['tsc', '-p', '.', '--pretty', 'false'], app, { capture: true });
} catch (error) {
  before = `${error.stdout ?? ''}`;
}
const errors = before.split('\n').filter((l) => l.includes('error TS'));
for (const line of errors) console.log('  ' + line.replace(/^src\//, 'src/'));
if (major >= 2 && errors.length === 0) {
  console.error('Expected the 1.x code to fail against 2.x. Did the breaking change get reverted?');
  process.exit(1);
}
console.log(`  → ${errors.length} type error(s), as expected for a major upgrade.`);

step('2. Run the codemod shipped in the package');
run('npx', ['kiln-upgrade-v2', 'src'], app);

step('3. Type-check again');
run('npx', ['tsc', '-p', '.'], app);
const leftovers = readdirSync(join(app, 'src')).filter((f) =>
  readFileSync(join(app, 'src', f), 'utf8').includes('color-brand'),
);
if (leftovers.length) {
  console.error(`color-brand references remain in: ${leftovers.join(', ')}`);
  process.exit(1);
}
console.log(`\n✓ Upgrade rehearsed: ${errors.length} errors before, 0 after, codemod from kiln-react@${version}.`);
