import { Badge, Button, Card, Field, Heading, Stack, Switch, Text, TextInput, Theme } from '@afshinhaghighat/kiln-react';
import { darkTokens, tokens } from '@afshinhaghighat/kiln-tokens';
import { useState } from 'react';
import { contrast } from '../contrast';
import { file } from '../links';
import { SectionHeader } from './SectionHeader';

const steps = [
  {
    tier: 'Primitive',
    name: 'color-clay-600',
    where: 'packages/tokens/src/primitives.json',
    code: `"clay": { "600": { "$value": "#9a4f31" } }`,
    note: 'A raw value with no meaning. Nothing outside the tokens package reads it.',
  },
  {
    tier: 'Semantic',
    name: 'color-accent-default',
    where: 'packages/tokens/src/semantic.json',
    code: `"accent": { "default": { "$value": "{color.clay.600}", "$dark": "{color.clay.400}" } }`,
    note: 'A role. This is the layer products are allowed to override.',
  },
  {
    tier: 'Component',
    name: '.kiln-button[data-tone="accent"]',
    where: 'packages/react/src/styles.css',
    code: `--_bg: var(--kiln-color-accent-default);\nbackground: var(--_bg);`,
    note: 'Components read semantic roles and locked component tokens, inside @layer kiln.components.',
  },
  {
    tier: 'Page',
    name: 'Glaze & Co · Confirm booking',
    where: 'apps/glaze-studio/src/booking/BookingFlow.tsx',
    code: `<Button loading={submitting}>Confirm and pay €42</Button>`,
    note: 'The product never names a colour. It names an intent.',
  },
];

export function Journey() {
  const [active, setActive] = useState(1);
  const [dark, setDark] = useState(false);
  const [accent, setAccent] = useState('');
  const base = dark ? darkTokens['color-accent-default'] : tokens['color-accent-default'];
  const on = dark ? darkTokens['color-accent-on'] : tokens['color-accent-on'];
  const shown = /^#[0-9a-f]{6}$/i.test(accent) ? accent : base;
  const ratio = contrast(shown, on);
  const overrides = shown !== base ? { 'color-accent-default': shown, 'color-accent-hover': shown } : undefined;

  return (
    <section className="section" aria-labelledby="journey-title" id="journey">
      <SectionHeader index="01 · From token to page" title="Follow one colour all the way down" id="journey-title">
        Every value on the product&apos;s booking button comes from one chain. Click a layer to see where it lives,
        then try your own accent and watch the contrast check react.
      </SectionHeader>

      <div className="journey">
        <ol className="journey__chain">
          {steps.map((step, i) => (
            <li key={step.tier}>
              <button
                type="button"
                className="journey__step"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                <span className="journey__tier">{step.tier}</span>
                <span className="journey__name">{step.name}</span>
              </button>
            </li>
          ))}
        </ol>

        <Card appearance="raised" padding="lg" className="journey__detail">
          <Stack gap={3}>
            <Stack direction="row" gap={2} align="center" wrap>
              <Badge tone="accent">{steps[active]!.tier}</Badge>
              <a className="code-path" href={file(steps[active]!.where)}>
                {steps[active]!.where}
              </a>
            </Stack>
            <pre className="code">
              <code>{steps[active]!.code}</code>
            </pre>
            <Text size="sm" tone="muted">
              {steps[active]!.note}
            </Text>
          </Stack>
        </Card>

        <div className="journey__lab">
          <Theme mode={dark ? 'dark' : 'light'} overrides={overrides} className="journey__preview">
            <Card padding="lg" appearance="outline">
              <Stack gap={3}>
                <Text size="xs" tone="muted" weight="semibold">
                  REVIEW YOUR BOOKING
                </Text>
                <Heading level={3} size="xl">
                  Glaze Lab · Tue 15 Dec
                </Heading>
                <Text size="sm" tone="muted">
                  Celadon glaze, apron rental. Total €42.
                </Text>
                <Button fullWidth>Confirm and pay €42</Button>
                <Button fullWidth emphasis="soft">
                  Edit details
                </Button>
              </Stack>
            </Card>
          </Theme>
          <Stack gap={4} className="journey__controls">
            <Field label="Try an accent" hint={`Default is ${base} (${dark ? 'clay-400' : 'clay-600'}).`}>
              <TextInput
                value={accent}
                placeholder={base}
                onChange={(e) => setAccent(e.target.value.trim())}
                prefix={<span className="swatch-dot" style={{ background: shown }} />}
                spellCheck={false}
              />
            </Field>
            <Stack direction="row" gap={2} wrap>
              {['#b8643f', '#1d5f5a', '#5b3fa8', '#d9a400'].map((c) => (
                <button
                  key={c}
                  type="button"
                  className="swatch-button"
                  style={{ background: c }}
                  aria-label={`Use ${c}`}
                  onClick={() => setAccent(c)}
                />
              ))}
              <Button size="sm" emphasis="ghost" tone="neutral" onClick={() => setAccent('')}>
                Reset
              </Button>
            </Stack>
            <Switch label="Dark mode" checked={dark} onChange={(e) => setDark(e.target.checked)} />
            <div className="contrast" data-pass={ratio >= 4.5 || undefined}>
              <span className="contrast__ratio">{ratio.toFixed(2)}:1</span>
              <span>
                {ratio >= 4.5 ? 'Passes WCAG AA for button text' : 'Fails WCAG AA (needs 4.5:1)'}
                {shown.toLowerCase() === '#b8643f' && !dark ? ' · the original 1.0 accent' : ''}
              </span>
            </div>
          </Stack>
        </div>
      </div>
    </section>
  );
}
