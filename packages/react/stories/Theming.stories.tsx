import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Button, Card, Heading, Stack, Text, Theme, type ThemeOverrides } from '@afshinhaghighat/kiln-react';

const meta: Meta = { title: 'Patterns/Product override' };
export default meta;

const holiday: ThemeOverrides = {
  'color-brand-default': '#1d5f5a',
  'color-brand-hover': '#0f3633',
  'color-brand-subtle': '#d9eeec',
  'color-brand-text': '#1d5f5a',
};

const holidayDark: ThemeOverrides = {
  'color-brand-default': '#86c4be',
  'color-brand-hover': '#d9eeec',
  'color-brand-subtle': '#0f3633',
  'color-brand-text': '#d9eeec',
};

function Sample({ title }: { title: string }) {
  return (
    <Card padding="lg" style={{ width: 280 }}>
      <Stack gap={3}>
        <Badge tone="accent">{title}</Badge>
        <Heading level={3} size="lg">
          Raku Firing Night
        </Heading>
        <Text size="sm" tone="muted">
          Same components, different semantic roles.
        </Text>
        <Button>Book</Button>
      </Stack>
    </Card>
  );
}

export const SemanticOverride: StoryObj = {
  render: () => (
    <Stack direction="row" gap={4} wrap>
      <Sample title="Default" />
      <Theme overrides={holiday} darkOverrides={holidayDark}>
        <Sample title="Holiday firing" />
      </Theme>
      {/* Locked tokens are dropped at runtime (and rejected by TypeScript): */}
      <Theme
        overrides={{ ...holiday, 'focus-ring-width': '0' } as unknown as ThemeOverrides}
        darkOverrides={holidayDark}
      >
        <Sample title="Tried to remove focus ring" />
      </Theme>
    </Stack>
  ),
};
