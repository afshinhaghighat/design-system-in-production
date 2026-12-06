import { RadioGroup, Stack, Text } from '@afshinhaghighat/kiln-react';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { links } from '../links';
import { SectionHeader } from './SectionHeader';

const views = {
  desktop: { width: '100%', label: 'Desktop' },
  mobile: { width: '390px', label: 'Phone' },
} as const;

export function Product() {
  const [view, setView] = useState<keyof typeof views>('desktop');
  return (
    <section className="section" aria-labelledby="product-title" id="product">
      <SectionHeader index="05 · The product" title="Glaze & Co, running on Kiln" id="product-title">
        A seeded pottery studio with a catalogue, a three-step booking flow, validation with an error summary, a dark
        mode and the holiday override. It installs the packages through their public exports only, which CI proves by
        rendering its booking form in a clean project.
      </SectionHeader>
      <Stack gap={4}>
        <Stack direction="row" justify="between" align="center" wrap gap={3}>
          <RadioGroup
            aria-label="Preview size"
            role="radiogroup"
            orientation="horizontal"
            value={view}
            onValueChange={(v) => setView(v as keyof typeof views)}
            options={Object.entries(views).map(([value, v]) => ({ value, label: v.label }))}
          />
          <Text size="sm">
            <a className="inline-icon-link" href={links.product}>
              Open full screen <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </Text>
        </Stack>
        <div className="browser">
          <div className="browser__bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <code>glaze-and-co.example/classes</code>
          </div>
          <div className="browser__viewport">
            <iframe
              title="Glaze & Co product demo"
              src={links.product}
              style={{ width: views[view].width }}
            />
          </div>
        </div>
      </Stack>
    </section>
  );
}
