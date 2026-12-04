import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Button, Card, Heading, Stack, Text } from '@afshinhaghighat/kiln-react';

const meta: Meta = { title: 'Primitives/Overview' };
export default meta;

export const Typography: StoryObj = {
  render: () => (
    <Stack gap={3}>
      <Heading level={1} size="4xl">
        Get your hands muddy.
      </Heading>
      <Heading level={2}>Section heading</Heading>
      <Heading level={3}>Card heading</Heading>
      <Text size="lg">Large body copy for introductions.</Text>
      <Text>Default body copy.</Text>
      <Text size="sm" tone="muted">
        Muted helper copy.
      </Text>
      <Text size="sm" tone="accent" weight="semibold">
        Accent emphasis
      </Text>
    </Stack>
  ),
};

export const Cards: StoryObj = {
  render: () => (
    <Stack direction="row" gap={4} wrap>
      {(['outline', 'raised', 'subtle'] as const).map((appearance) => (
        <Card key={appearance} appearance={appearance} padding="lg" style={{ width: 240 }}>
          <Stack gap={2}>
            <Badge tone="accent">{appearance}</Badge>
            <Heading level={3} size="lg">
              Wheel Throwing 101
            </Heading>
            <Text size="sm" tone="muted">
              Centre, open and pull your first cylinders.
            </Text>
          </Stack>
        </Card>
      ))}
      <Card appearance="outline" padding="lg" interactive style={{ width: 240 }}>
        <Stack gap={2}>
          <Badge tone="info">interactive</Badge>
          <Text size="sm">Hover or tab into me.</Text>
          <Button size="sm" variant="secondary">
            Book
          </Button>
        </Stack>
      </Card>
    </Stack>
  ),
};

export const Badges: StoryObj = {
  render: () => (
    <Stack direction="row" gap={2} wrap>
      {(['neutral', 'accent', 'info', 'success', 'warning', 'danger'] as const).map((tone) => (
        <Badge key={tone} tone={tone}>
          {tone}
        </Badge>
      ))}
    </Stack>
  ),
};
