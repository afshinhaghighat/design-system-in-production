import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Stack } from '@afshinhaghighat/kiln-react';

const meta = {
  title: 'Forms/Button',
  component: Button,
  args: { children: 'Book a class', variant: 'primary', size: 'md' },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack gap={4}>
      {(['primary', 'secondary', 'danger'] as const).map((variant) => (
        <Stack key={variant} direction="row" gap={3} align="center" wrap>
          <Button variant={variant}>{variant}</Button>
          <Button variant={variant} size="sm">
            small
          </Button>
          <Button variant={variant} disabled>
            disabled
          </Button>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Loading: Story = { args: { loading: true, children: 'Booking…' } };
