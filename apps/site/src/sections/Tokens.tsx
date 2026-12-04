import { Badge, Field, Stack, Tab, TabList, TabPanel, Tabs, Text, TextInput } from '@afshinhaghighat/kiln-react';
import { darkTokens, tokenMeta, tokens, type TokenName, type TokenTier } from '@afshinhaghighat/kiln-tokens';
import { useMemo, useState } from 'react';
import { SectionHeader } from './SectionHeader';

const all = Object.keys(tokens) as TokenName[];
const tiers: Array<{ tier: TokenTier; label: string; blurb: string }> = [
  { tier: 'semantic', label: 'Semantic', blurb: 'Roles products use and may override.' },
  { tier: 'primitive', label: 'Primitive', blurb: 'Raw palette and scales. Internal to the tokens package.' },
  { tier: 'component', label: 'Component', blurb: 'Locked component aliases (control height, focus ring).' },
];

const isColor = (v: string) => v.startsWith('#') || v.startsWith('rgb');

export function Tokens() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => all.filter((n) => n.includes(query.trim().toLowerCase())), [query]);
  return (
    <section className="section" aria-labelledby="tokens-title">
      <SectionHeader index="02 · Tokens" title="Three tiers, one direction of travel" id="tokens-title">
        Tokens are authored as JSON, validated at build time (no unknown references, no cycles, primitives must be
        literal) and compiled to CSS variables, JSON and typed JavaScript.
      </SectionHeader>
      <Stack gap={4}>
        <Field label="Filter tokens" className="tokens__search">
          <TextInput type="search" placeholder="accent, space, focus…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </Field>
        <Tabs defaultValue="semantic">
          <TabList aria-label="Token tiers">
            {tiers.map((t) => (
              <Tab key={t.tier} value={t.tier}>
                {t.label} <Badge>{filtered.filter((n) => tokenMeta[n].tier === t.tier).length}</Badge>
              </Tab>
            ))}
          </TabList>
          {tiers.map((t) => {
            const list = filtered.filter((n) => tokenMeta[n].tier === t.tier);
            return (
              <TabPanel key={t.tier} value={t.tier}>
                <Text size="sm" tone="muted" className="tokens__blurb">
                  {t.blurb}
                </Text>
                {list.length === 0 ? (
                  <Text tone="muted">No {t.label.toLowerCase()} tokens match “{query}”.</Text>
                ) : (
                  <ul className="tokens__grid" tabIndex={0} aria-label={`${t.label} tokens`}>
                    {list.map((n) => {
                      const light = tokens[n];
                      const dark = darkTokens[n];
                      return (
                        <li key={n} className="token">
                          {isColor(light) ? (
                            <span className="token__swatch" aria-hidden="true">
                              <span style={{ background: light }} />
                              <span style={{ background: dark }} />
                            </span>
                          ) : (
                            <span className="token__value-chip" aria-hidden="true">
                              {light.length > 10 ? 'Aa' : light}
                            </span>
                          )}
                          <span className="token__text">
                            <code className="token__name">--kiln-{n}</code>
                            <span className="token__meta">
                              {tokenMeta[n].ref ? `→ ${tokenMeta[n].ref}` : light}
                              {light !== dark ? ` · dark ${dark}` : ''}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </TabPanel>
            );
          })}
        </Tabs>
      </Stack>
    </section>
  );
}
