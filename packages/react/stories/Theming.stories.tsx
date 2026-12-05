import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Button, Card, Heading, Stack, Text, Theme, type ThemeOverrides } from '@afshinhaghighat/kiln-react';

const meta: Meta = { title: 'Patterns/Product override' };
export default meta;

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
