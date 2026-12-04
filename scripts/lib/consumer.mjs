// Shared helpers for the consumer checks: pack the workspace packages exactly as npm would
// publish them, then install the tarballs into a throwaway project outside the workspace.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

export const run = (cmd, args, cwd, opts = {}) =>
  execFileSync(cmd, args, { cwd, stdio: opts.capture ? 'pipe' : 'inherit', encoding: 'utf8', env: process.env });

export function step(message) {
  console.log(`\n\x1b[1m▸ ${message}\x1b[0m`);
}

/** Build and pack @afshinhaghighat/kiln-tokens and kiln-react. Returns tarball paths. */
export function packPackages(workdir) {
  step('Building and packing the packages');
  run('pnpm', ['build'], root);
  const out = join(workdir, 'tarballs');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const pkg of ['tokens', 'react']) {
    run('pnpm', ['pack', '--pack-destination', out], join(root, 'packages', pkg), { capture: true });
  }
  const files = readdirSync(out);
  const find = (name) => join(out, files.find((f) => f.includes(name)));
  return { tokens: find('kiln-tokens'), react: find('kiln-react') };
}

/** Create a clean npm project with the tarballs and the given extra files. */
export function createConsumer(dir, tarballs, { files = {}, copy = [], devDependencies = {} } = {}) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, 'package.json'),
    JSON.stringify(
      {
        name: 'kiln-clean-consumer',
        private: true,
        type: 'module',
        dependencies: {
          '@afshinhaghighat/kiln-tokens': `file:${tarballs.tokens}`,
          '@afshinhaghighat/kiln-react': `file:${tarballs.react}`,
          react: '^19.0.0',
          'react-dom': '^19.0.0',
        },
        devDependencies: {
          typescript: '5.9.3',
          '@types/react': '^19.0.0',
          '@types/react-dom': '^19.0.0',
          ...devDependencies,
        },
      },
      null,
      2,
    ),
  );
  writeFileSync(
    join(dir, 'tsconfig.json'),
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          module: 'ESNext',
          moduleResolution: 'Bundler',
          jsx: 'react-jsx',
          strict: true,
          noEmit: true,
          skipLibCheck: false,
          types: [],
        },
        include: ['src'],
      },
      null,
      2,
    ),
  );
  for (const [from, to] of copy) cpSync(from, join(dir, to), { recursive: true });
  for (const [name, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    writeFileSync(join(dir, name), content);
  }
  step(`Installing into a clean project (${dir.replace(root + '/', '')})`);
  run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error'], dir);
}
