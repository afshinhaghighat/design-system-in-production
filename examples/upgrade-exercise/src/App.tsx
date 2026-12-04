// Written against Kiln 1.x. `pnpm upgrade:exercise` installs the current packages,
// shows the type errors 2.0 produces, runs the codemod and type-checks again.
import '@afshinhaghighat/kiln-tokens/tokens.css';
import '@afshinhaghighat/kiln-react/styles.css';
import './gift-card.css';
import { cssVar } from '@afshinhaghighat/kiln-tokens';
import { Button, Card, Field, Heading, Stack, TextInput, Theme } from '@afshinhaghighat/kiln-react';

export function GiftCard() {
  return (
    <Theme overrides={{ 'color-brand-default': '#7b3e28' }}>
      <Card className="gift-card" padding="lg">
        <Stack gap={4}>
          <Heading level={2} style={{ color: cssVar('color-brand-text') }}>
            Give a class
          </Heading>
          <Field label="Recipient email" required>
            <TextInput type="email" />
          </Field>
          <Stack direction="row" gap={3}>
            <Button variant="primary" type="submit">
              Buy voucher
            </Button>
            <Button variant="secondary">Preview</Button>
            <Button variant="danger" size="sm">
              Clear
            </Button>
          </Stack>
        </Stack>
      </Card>
    </Theme>
  );
}
