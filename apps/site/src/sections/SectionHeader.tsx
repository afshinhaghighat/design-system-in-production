import { Heading, Stack, Text } from '@afshinhaghighat/kiln-react';
import type { ReactNode } from 'react';

export function SectionHeader({ index, title, children, id }: { index: string; title: ReactNode; children?: ReactNode; id: string }) {
  return (
    <Stack gap={3} className="section-header">
      <span className="eyebrow">
        <span>{index}</span>
      </span>
      <Heading level={2} size="3xl" id={id}>
        {title}
      </Heading>
      {children ? (
        <Text size="lg" tone="muted" className="section-header__lede">
          {children}
        </Text>
      ) : null}
    </Stack>
  );
}
