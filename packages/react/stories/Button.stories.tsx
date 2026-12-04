import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Stack } from '@afshinhaghighat/kiln-react';

const meta = {
  title: 'Forms/Button',
  component: Button,
  args: { children: 'Book a class', tone: 'accent', emphasis: 'solid', size: 'md' },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Matrix: Story = {
  render: () => (
    <Stack gap={4}>
      {(['accent', 'neutral', 'danger'] as const).map((tone) => (
        <Stack key={tone} direction="row" gap={3} align="center" wrap>
          {(['solid', 'soft', 'ghost'] as const).map((emphasis) => (
            <Button key={emphasis} tone={tone} emphasis={emphasis}>
              {tone} {emphasis}
            </Button>
          ))}
          <Button tone={tone} size="sm">
            small
          </Button>
          <Button tone={tone} disabled>
            disabled
          </Button>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Loading: Story = { args: { loading: true, children: 'Booking…' } };
