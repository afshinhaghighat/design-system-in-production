import { Badge, Button, Card, Heading, Stack, Switch, Text, Theme, type ThemeOverrides } from '@afshinhaghighat/kiln-react';
import { useEffect, useRef, useState } from 'react';
import { CircleCheck, Lock } from 'lucide-react';
import { file } from '../links';
import { SectionHeader } from './SectionHeader';

const holiday: ThemeOverrides = {
  'color-accent-default': '#2546a8',
  'color-accent-hover': '#1a3380',
  'color-accent-subtle': '#e0e7fa',
  'color-accent-text': '#2546a8',
};

const holidayDark: ThemeOverrides = {
  'color-accent-default': '#93a9e8',
  'color-accent-hover': '#e0e7fa',
  'color-accent-subtle': '#0f1f4f',
  'color-accent-text': '#e0e7fa',
};

const sneaky = { ...holiday, 'focus-ring-width': '0px', 'control-height': '1.5rem' } as unknown as ThemeOverrides;

function Specimen({ label }: { label: string }) {
  return (
    <Card padding="md" appearance="outline">
      <Stack gap={3}>
        <Badge tone="accent">{label}</Badge>
        <Heading level={3} size="lg">
          Raku Firing Night
        </Heading>
        <Button>Book · €96</Button>
      </Stack>
    </Card>
  );
}

export function Override() {
  const [on, setOn] = useState(true);
  const [attempt, setAttempt] = useState(false);
  const probe = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState({ ring: '', height: '' });
  useEffect(() => {
    const el = probe.current;
    if (!el) return;
    const s = getComputedStyle(el);
    setMeasured({
      ring: s.getPropertyValue('--kiln-focus-ring-width').trim(),
      height: s.getPropertyValue('--kiln-control-height').trim(),
    });
  }, [attempt]);

  return (
    <section className="section" aria-labelledby="override-title">
      <SectionHeader index="04 · Product overrides" title="Where a product may bend the system, and where it can't" id="override-title">
        Glaze &amp; Co runs a seasonal “Holiday firing” look. It overrides semantic roles through{' '}
        <code>&lt;Theme overrides&gt;</code>. Component tokens such as the focus ring and control height are locked
        (ADR 0003), and the one product-only control lives in the product (ADR 0004).
      </SectionHeader>
      <div className="override">
        <Card appearance="subtle" padding="lg">
          <Stack gap={4}>
            <Stack direction="row" justify="between" align="center" wrap gap={3}>
              <Heading level={3} size="xl">
                <CircleCheck className="override__icon" size={22} aria-hidden="true" /> Allowed: semantic roles
              </Heading>
              <Switch label="Holiday firing" checked={on} onChange={(e) => setOn(e.target.checked)} />
            </Stack>
            <div className="override__pair">
              <Specimen label="Default" />
              <Theme overrides={on ? holiday : undefined} darkOverrides={on ? holidayDark : undefined}>
                <Specimen label={on ? 'Holiday firing' : 'Override off'} />
              </Theme>
            </div>
            <pre className="code">
              <code>{`import type { ThemeOverrides } from '@afshinhaghighat/kiln-react';

const holiday: ThemeOverrides = {
  'color-accent-default': '#2546a8',
  'color-accent-subtle': '#e0e7fa',
};

<Theme overrides={holiday} darkOverrides={holidayDark}>…</Theme>`}</code>
            </pre>
          </Stack>
        </Card>
        <Card appearance="subtle" padding="lg">
          <Stack gap={4}>
            <Stack direction="row" justify="between" align="center" wrap gap={3}>
              <Heading level={3} size="xl">
                <Lock className="override__icon" size={22} aria-hidden="true" /> Locked: component tokens
              </Heading>
              <Switch label="Try to override" checked={attempt} onChange={(e) => setAttempt(e.target.checked)} />
            </Stack>
            <Theme overrides={attempt ? sneaky : undefined} darkOverrides={attempt ? holidayDark : undefined} ref={probe}>
              <Specimen label={attempt ? 'Override attempted' : 'Untouched'} />
            </Theme>
            <dl className="measure">
              <div>
                <dt>--kiln-focus-ring-width</dt>
                <dd>{measured.ring || '…'}</dd>
              </div>
              <div>
                <dt>--kiln-control-height</dt>
                <dd>{measured.height || '…'}</dd>
              </div>
            </dl>
            <pre className="code">
              <code>{`<Theme overrides={{ 'focus-ring-width': '0px' }} />
//                   ^ TS2353: 'focus-ring-width' does not exist
//                     in type ThemeOverrides
// At runtime the key is dropped with a console warning.`}</code>
            </pre>
          </Stack>
        </Card>
        <Card appearance="subtle" padding="lg" className="override__wide">
          <div className="override__swatch">
            <Stack gap={3}>
              <Heading level={3} size="xl">
                Product-only: the glaze swatch picker
              </Heading>
              <Text tone="muted">
                Only the glazing class needs colour swatches, so Kiln doesn&apos;t get a SwatchPicker. The product composes
                one from <code>Field</code>, <code>RadioGroup</code> and <code>Radio</code>, so labels, errors and arrow
                keys stay Kiln&apos;s job. The limit: <code>Radio</code> forwards native props to its input, so the swatch
                colour sits on a wrapper the product owns. If a second product needs it, it gets promoted.
              </Text>
              <Text size="sm">
                <a href={file('apps/glaze-studio/src/product/GlazeSwatchPicker.tsx')}>GlazeSwatchPicker.tsx</a> ·{' '}
                <a href={file('docs/adr/0004-product-specific-components.md')}>ADR 0004</a>
              </Text>
            </Stack>
            <div className="glaze-dots" aria-hidden="true">
              {['#9cc5b0', '#2b2523', '#a9bfd8', '#2546a8', '#3f7a4a', '#aab2a5'].map((c, i) => (
                <span key={c} style={{ background: c }} data-selected={i === 0 || undefined} />
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
