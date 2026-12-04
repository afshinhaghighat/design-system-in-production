import reactLog from '../../../packages/react/CHANGELOG.md?raw';
import tokensLog from '../../../packages/tokens/CHANGELOG.md?raw';

export interface Release {
  version: string;
  kind: 'major' | 'minor' | 'patch' | 'initial';
  notes: Array<{ pkg: 'react' | 'tokens'; text: string }>;
}

/** Parse the Changesets-generated CHANGELOG.md files into one merged release list. */
function parse(markdown: string, pkg: 'react' | 'tokens'): Release[] {
  const releases: Release[] = [];
  let current: Release | null = null;
  let kind: Release['kind'] = 'patch';
  for (const line of markdown.split('\n')) {
    const version = /^## (\d+\.\d+\.\d+)/.exec(line);
    if (version) {
      current = { version: version[1]!, kind: 'patch', notes: [] };
      releases.push(current);
      continue;
    }
    const heading = /^### (Major|Minor|Patch) Changes/.exec(line);
    if (heading && current) {
      kind = heading[1]!.toLowerCase() as Release['kind'];
      const rank = { initial: 4, major: 3, minor: 2, patch: 1 };
      if (rank[kind] > rank[current.kind] || current.notes.length === 0) current.kind = kind;
      continue;
    }
    const bullet = /^- (?:[0-9a-f]{7}: )?(.*)/.exec(line);
    if (bullet && current && !/^Updated dependencies/.test(bullet[1]!) && !/^@afshinhaghighat/.test(bullet[1]!)) {
      current.notes.push({ pkg, text: bullet[1]! });
    } else if (/^  [^\s-]/.test(line) && current?.notes.length) {
      const last = current.notes[current.notes.length - 1]!;
      last.text += ' ' + line.trim();
    }
  }
  return releases;
}

const merged = new Map<string, Release>();
for (const r of [...parse(reactLog, 'react'), ...parse(tokensLog, 'tokens')]) {
  const existing = merged.get(r.version);
  if (!existing) merged.set(r.version, { ...r, notes: [...r.notes] });
  else {
    existing.notes.push(...r.notes);
    const rank = { initial: 4, major: 3, minor: 2, patch: 1 };
    if (rank[r.kind] > rank[existing.kind]) existing.kind = r.kind;
  }
}

const cmp = (a: string, b: string) => {
  const [x, y] = [a.split('.').map(Number), b.split('.').map(Number)];
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return y[i]! - x[i]!;
  return 0;
};

export const releases: Release[] = [...merged.values()]
  .sort((a, b) => cmp(a.version, b.version))
  .map((r) => (r.version === '1.0.0' ? { ...r, kind: 'initial' } : r));
export const latestVersion = releases[0]?.version ?? '0.0.0';
