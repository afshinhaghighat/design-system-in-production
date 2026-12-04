import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Button,
  Checkbox,
  Field,
  RadioGroup,
  Select,
  Stack,
  Switch,
  TextInput,
  Textarea,
} from '@afshinhaghighat/kiln-react';

const meta: Meta = { title: 'Forms/Fields' };
export default meta;

export const TextFields: StoryObj = {
  render: () => (
    <Stack gap={5} style={{ maxWidth: 420 }}>
      <Field label="Full name" required>
        <TextInput autoComplete="name" placeholder="Mara Lind" />
      </Field>
      <Field label="Email" hint="Your receipt goes here." error="Enter an email like name@example.com." required>
        <TextInput type="email" defaultValue="mara@" />
      </Field>
      <Field label="Price" hint="With prefix and suffix slots.">
        <TextInput prefix="€" suffix="per class" defaultValue="68" />
      </Field>
      <Field label="Disabled" disabled>
        <TextInput defaultValue="Read only" />
      </Field>
      <Field label="Notes" hint="Allergies, access needs…">
        <Textarea />
      </Field>
    </Stack>
  ),
};

export const Choices: StoryObj = {
  render: () => (
    <Stack gap={6} style={{ maxWidth: 560 }}>
      <Field label="Experience" required>
        <Select
          placeholder="Choose one"
          options={[
            { value: 'new', label: 'Never touched clay' },
            { value: 'some', label: 'A few classes' },
          ]}
        />
      </Field>
      <Field as="fieldset" label="Session" hint="Radio group, vertical">
        <RadioGroup
          defaultValue="am"
          options={[
            { value: 'am', label: 'Saturday morning', description: '10:00 · 4 spots left' },
            { value: 'pm', label: 'Tuesday evening', description: '18:30 · 1 spot left' },
            { value: 'full', label: 'Friday', description: 'Fully booked', disabled: true },
          ]}
        />
      </Field>
      <Field as="fieldset" label="Class" hint="Card appearance" error="Choose a class to continue.">
        <RadioGroup
          appearance="card"
          options={[
            { value: 'wheel', label: 'Wheel 101', description: '€68' },
            { value: 'hand', label: 'Handbuilding', description: '€52' },
            { value: 'glaze', label: 'Glaze Lab', description: '€38' },
          ]}
        />
      </Field>
      <Field as="fieldset" label="Extras">
        <Checkbox label="Rent an apron" description="We wash them for you." defaultChecked />
        <Checkbox label="Take-home tool kit" />
      </Field>
      <Switch label="Send me new class dates" defaultChecked />
    </Stack>
  ),
};

function ValidatingForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && !email.includes('@') ? 'Enter a valid email.' : undefined;
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      style={{ maxWidth: 380 }}
    >
      <Stack gap={4}>
        <Field label="Email" error={error} required>
          <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Button type="submit">Join the waitlist</Button>
      </Stack>
    </form>
  );
}

export const Validation: StoryObj = { render: () => <ValidatingForm /> };
