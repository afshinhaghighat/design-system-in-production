import { Card, Heading, Stack, Text } from '@afshinhaghighat/kiln-react';
import { file } from '../links';
import { SectionHeader } from './SectionHeader';

const columns = [
  {
    title: 'Constraints',
    items: [
      'One small team owns both the system and the first product, so the system must not slow the product down.',
      'No component may ship without a consumer using it from the public entry point.',
      'Accessibility is a release blocker, not a backlog item: WCAG 2.1 AA.',
      'Products need seasonal branding without forking components.',
    ],
  },
  {
    title: 'Changes',
    items: [
      'Split tokens and components into two packages, versioned together with Changesets (ADR 0001, 0002).',
      'Put component CSS in a cascade layer so product CSS wins without !important.',
      'Opened semantic roles for overrides and locked component tokens (ADR 0003).',
      'Renamed brand → accent and moved Button to tone + emphasis, with a deprecation release and a codemod.',
    ],
  },
  {
    title: 'Evidence',
    items: [
      'axe found the 1.0 accent button at 4.26:1. Moving accent to clay-600 raised it to 5.94:1 (v1.1.1).',
      '0 axe violations across catalogue, booking form with errors, and dark holiday mode, on desktop and phone.',
      'CI packs the packages, installs them in a clean project and renders the booking form from public exports.',
      'The 2.0 upgrade goes from 5 type errors to 0 with the shipped codemod.',
    ],
  },
];

const adrs = [
  ['0001', 'Monorepo with separate token and component packages', 'docs/adr/0001-monorepo-packages.md'],
  ['0002', 'Fixed versioning with Changesets', 'docs/adr/0002-versioning-with-changesets.md'],
  ['0003', 'Products override semantic tokens only', 'docs/adr/0003-semantic-overrides-only.md'],
  ['0004', 'Product-specific components stay in the product', 'docs/adr/0004-product-specific-components.md'],
  ['0005', 'Breaking release: brand → accent, variant → tone', 'docs/adr/0005-v2-breaking-changes.md'],
];

export function CaseStudy() {
  return (
    <section className="section" aria-labelledby="case-title" id="case-study">
      <SectionHeader index="07 · Case study" title="What we started with, what changed, and how we know" id="case-title" />
      <div className="case">
        {columns.map((c, i) => (
          <Card key={c.title} padding="lg" appearance={i === 2 ? 'raised' : 'outline'} className="case__col">
            <Stack gap={4}>
              <Heading level={3} size="xl">
                {c.title}
              </Heading>
              <ol className="case__list">
                {c.items.map((item) => (
                  <li key={item}>
                    <Text size="sm">{item}</Text>
                  </li>
                ))}
              </ol>
            </Stack>
          </Card>
        ))}
      </div>
      <Stack gap={3} className="adrs">
        <Heading level={3} size="lg">
          Architecture decision records
        </Heading>
        <ul>
          {adrs.map(([n, title, path]) => (
            <li key={n}>
              <a href={file(path!)}>
                <span className="adr-num">ADR {n}</span> {title}
              </a>
            </li>
          ))}
        </ul>
      </Stack>
    </section>
  );
}
