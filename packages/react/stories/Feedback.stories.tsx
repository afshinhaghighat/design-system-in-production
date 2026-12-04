import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, Button, Stack } from '@afshinhaghighat/kiln-react';

const meta: Meta = { title: 'Feedback/Alert' };
export default meta;

export const Tones: StoryObj = {
  render: () => (
    <Stack gap={3} style={{ maxWidth: 560 }}>
      <Alert tone="info" title="Kilns fire on Thursdays">Pieces are ready to collect the following Tuesday.</Alert>
      <Alert tone="success" title="Booking GLZ-1A4 confirmed">A receipt is on its way.</Alert>
      <Alert tone="warning" title="Last spot" action={<Button size="sm">Hold it</Button>}>
        Someone else may be looking at this session.
      </Alert>
      <Alert tone="danger" title="Please fix 2 fields">Email and studio policy need your attention.</Alert>
    </Stack>
  ),
};
