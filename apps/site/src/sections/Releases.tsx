import { Badge, Heading, Stack, Text, Theme } from '@afshinhaghighat/kiln-react';
import { releases } from '../changelog';
import { file } from '../links';
import { SectionHeader } from './SectionHeader';

const kindTone = { initial: 'info', major: 'danger', minor: 'accent', patch: 'success' } as const;

const transcript = `$ pnpm upgrade:exercise
▸ Building and packing the packages
▸ Installing into a clean project (.upgrade-exercise/app)
▸ 1. Type-check the 1.x code against kiln-react@2.0.0
  src/App.tsx(11,25): error TS2353: 'color-brand-default' does not exist in type ThemeOverrides
  src/App.tsx(14,53): error TS2345: '"color-brand-text"' is not assignable to type 'TokenName'
  src/App.tsx(21,21): error TS2322: Property 'variant' does not exist on ButtonProps
  … 2 more
  → 5 type error(s), as expected for a major upgrade.
▸ 2. Run the codemod shipped in the package
✓ src/App.tsx
✓ src/gift-card.css
▸ 3. Type-check again
✓ Upgrade rehearsed: 5 errors before, 0 after.`;

export function Releases() {
  return (
    <Theme mode="dark" className="section section--dark">
      <section aria-labelledby="releases-title" className="section__inner">
        <SectionHeader index="06 · Versioning" title="A real breaking release, rehearsed" id="releases-title">
          Changesets versions both packages together and writes the changelogs below. Kiln 2.0 removed two deprecated
          APIs. The upgrade is rehearsed in CI against a consumer written for 1.x.
        </SectionHeader>
        <div className="releases">
          <ol className="timeline">
            {releases.map((r) => (
              <li key={r.version} data-kind={r.kind}>
                <Stack gap={2}>
                  <Stack direction="row" gap={2} align="center">
                    <Heading level={3} size="xl">
                      v{r.version}
                    </Heading>
                    <Badge tone={kindTone[r.kind]}>{r.kind}</Badge>
                  </Stack>
                  <ul>
                    {r.notes.map((n, i) => (
                      <li key={i}>
                        <span className="pkg">{n.pkg}</span> {n.text.replace(/`/g, '')}
                      </li>
                    ))}
                  </ul>
                </Stack>
              </li>
            ))}
          </ol>
          <Stack gap={4}>
            <div className="terminal">
              <div className="terminal__bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <pre tabIndex={0} aria-label="Upgrade exercise output">
                <code>{transcript}</code>
              </pre>
            </div>
            <div className="diff">
              <pre>
                <code>
                  <span className="del">- &lt;Button variant="secondary"&gt;Preview&lt;/Button&gt;</span>
                  {'\n'}
                  <span className="add">+ &lt;Button tone="neutral" emphasis="soft"&gt;Preview&lt;/Button&gt;</span>
                  {'\n'}
                  <span className="del">- border-top: 4px solid var(--kiln-color-brand-default);</span>
                  {'\n'}
                  <span className="add">+ border-top: 4px solid var(--kiln-color-accent-default);</span>
                </code>
              </pre>
            </div>
            <Text size="sm" tone="muted">
              <a href={file('docs/upgrading-to-v2.md')}>Upgrade guide</a> ·{' '}
              <a href={file('examples/upgrade-exercise')}>Exercise source</a> ·{' '}
              <a href={file('packages/react/bin/kiln-upgrade-v2.mjs')}>Codemod</a>
            </Text>
          </Stack>
        </div>
      </section>
    </Theme>
  );
}
