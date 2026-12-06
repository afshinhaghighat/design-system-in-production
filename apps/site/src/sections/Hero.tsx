import { Badge, Button, Heading, Stack, Text } from '@afshinhaghighat/kiln-react';
import { tokens } from '@afshinhaghighat/kiln-tokens';
import { latestVersion, releases } from '../changelog';
import { links } from '../links';
import { ArrowUpRight } from 'lucide-react';

const stats = [
  { value: '2', label: 'versioned packages' },
  { value: '20', label: 'components' },
  { value: String(Object.keys(tokens).length), label: 'design tokens' },
  { value: String(releases.length), label: 'releases' },
  { value: '0', label: 'axe violations' },
];

export function Hero() {
  return (
    <header className="hero">
      <div className="hero__inner">
        <Stack gap={5} className="hero__copy">
          <Stack direction="row" gap={2} wrap>
            <Badge tone="accent">Case study</Badge>
            <Badge>kiln-react v{latestVersion}</Badge>
          </Stack>
          <Heading level={1} size="4xl" className="hero__title">
            A design system is only real <em>once a product ships on it.</em>
          </Heading>
          <Text size="lg" tone="muted" className="hero__lede">
            Kiln is a small React design system released alongside Glaze &amp; Co, a pottery studio booking app that
            installs it like any outside team would. This page follows one feature from token to page, shows every
            component live, and walks through a real breaking release.
          </Text>
          <Stack direction="row" gap={3} wrap>
            <Button onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}>
              Follow a token to the page
            </Button>
            <a className="cta-link" data-emphasis="soft" href={links.product}>
              Open the product <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="cta-link" href={links.storybook}>
              Storybook <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Stack>
        </Stack>
        <div className="hero__kiln" aria-hidden="true">
          <div className="hero__layer" data-layer="page">
            <span>page</span>Glaze &amp; Co
          </div>
          <div className="hero__layer" data-layer="component">
            <span>component</span>&lt;Button tone="accent"&gt;
          </div>
          <div className="hero__layer" data-layer="semantic">
            <span>semantic</span>color-accent-default
          </div>
          <div className="hero__layer" data-layer="primitive">
            <span>primitive</span>color-clay-600
          </div>
        </div>
      </div>
      <dl className="hero__stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
