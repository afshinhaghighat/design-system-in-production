#!/usr/bin/env node
// Kiln 1.x → 2.0 codemod.
//   npx kiln-upgrade-v2 src            rewrite files in place
//   npx kiln-upgrade-v2 src --dry-run  print what would change
//
// It handles the two breaking changes in 2.0:
//   1. <Button variant="…"> is gone: primary → tone="accent", secondary → tone="neutral" emphasis="soft",
//      danger → tone="danger".
//   2. The deprecated --kiln-color-brand-* tokens are gone: they become --kiln-color-accent-*
//      (also in cssVar('color-brand-…') and ThemeOverrides keys).
// Dynamic values such as variant={kind} can't be rewritten safely and are reported instead.

import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const VARIANTS = {
  primary: 'tone="accent"',
  secondary: 'tone="neutral" emphasis="soft"',
  danger: 'tone="danger"',
};
const EXTENSIONS = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.css', '.scss', '.mdx']);

export function transform(source) {
  const notes = [];
  let out = source.replace(/<Button\b[^>]*>/g, (tag) =>
    tag.replace(/\svariant=(?:"(\w+)"|'(\w+)'|\{\s*["'](\w+)["']\s*\})/, (match, a, b, c) => {
      const value = a ?? b ?? c;
      const replacement = VARIANTS[value];
      if (!replacement) {
        notes.push(`unknown Button variant "${value}"`);
        return match;
      }
      return ` ${replacement}`;
    }),
  );
  for (const m of out.matchAll(/<Button\b[^>]*\svariant=\{(?!\s*["'])[^}]*\}/g)) {
    notes.push(`dynamic Button variant needs a manual change: ${m[0].slice(0, 60)}…`);
  }
  out = out.replace(/(--kiln-color-|['"`]color-)brand-/g, '$1accent-');
  return { output: out, changed: out !== source, notes };
}

function* walk(path) {
  const stat = statSync(path);
  if (stat.isFile()) {
    if (EXTENSIONS.has(extname(path))) yield path;
    return;
  }
  for (const entry of readdirSync(path)) {
    if (entry === 'node_modules' || entry === 'dist' || entry.startsWith('.')) continue;
    yield* walk(join(path, entry));
  }
}

function main(argv) {
  const dry = argv.includes('--dry-run');
  const targets = argv.filter((a) => !a.startsWith('--'));
  if (targets.length === 0) {
    console.error('Usage: kiln-upgrade-v2 <dir-or-file…> [--dry-run]');
    process.exit(1);
  }
  let files = 0;
  let warnings = 0;
  for (const target of targets) {
    for (const file of walk(target)) {
      const { output, changed, notes } = transform(readFileSync(file, 'utf8'));
      for (const note of notes) {
        warnings++;
        console.warn(`! ${relative(process.cwd(), file)}: ${note}`);
      }
      if (!changed) continue;
      files++;
      console.log(`${dry ? '~' : '✓'} ${relative(process.cwd(), file)}`);
      if (!dry) writeFileSync(file, output);
    }
  }
  console.log(`\n${dry ? 'Would update' : 'Updated'} ${files} file(s)${warnings ? `, ${warnings} need a manual look` : ''}.`);
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('kiln-upgrade-v2')) {
  main(process.argv.slice(2));
}
