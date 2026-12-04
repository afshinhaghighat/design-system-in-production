import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { flatten, resolveTokens, toCss } from '../scripts/resolve.mjs';

const load = (f) => JSON.parse(readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8'));
const all = () => [
  ...flatten(load('primitives.json'), 'primitive'),
  ...flatten(load('semantic.json'), 'semantic'),
  ...flatten(load('components.json'), 'component'),
];

test('the shipped sources resolve without errors', () => {
  const tokens = resolveTokens(all());
  const accent = tokens.find((t) => t.name === 'color-accent-default');
  assert.equal(accent.resolved, '#b8643f');
  assert.equal(accent.resolvedDark, '#cb815d');
});

test('component aliases resolve through to primitives', () => {
  const padding = resolveTokens(all()).find((t) => t.name === 'control-padding-x');
  assert.equal(padding.resolved, '1rem');
});

test('unknown references are reported with the token that uses them', () => {
  const tokens = flatten({ a: { $value: '{nope.missing}' } }, 'semantic');
  assert.throws(() => resolveTokens(tokens), /Unknown reference \{nope.missing\} in "a"/);
});

test('circular references are rejected', () => {
  const tokens = flatten({ a: { $value: '{b}' }, b: { $value: '{a}' } }, 'semantic');
  assert.throws(() => resolveTokens(tokens), /Circular reference/);
});

test('primitives must be literal values', () => {
  const tokens = [
    ...flatten({ x: { $value: '#fff' } }, 'primitive'),
    ...flatten({ y: { $value: '{x}' } }, 'primitive'),
  ];
  assert.throws(() => resolveTokens(tokens), /must be a literal value/);
});

test('only semantic tokens may define a dark value', () => {
  const tokens = flatten({ x: { $value: '#fff', $dark: '#000' } }, 'component');
  assert.throws(() => resolveTokens(tokens), /Only semantic tokens can define \$dark/);
});

test('CSS output keeps references as var() so product overrides cascade', () => {
  const css = toCss(resolveTokens(all()));
  assert.match(css, /--kiln-color-accent-default: var\(--kiln-color-clay-500\);/);
  assert.match(css, /\[data-kiln-theme="dark"\]/);
  assert.match(css, /prefers-color-scheme: dark/);
});
