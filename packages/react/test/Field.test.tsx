import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox, Field, Radio, RadioGroup, Select, TextInput, Textarea } from '../src';

describe('Field', () => {
  it('labels the control and links hint and error', () => {
    render(
      <Field label="Email" hint="We send the receipt here" error="Enter a valid email" required>
        <TextInput type="email" />
      </Field>,
    );
    const input = screen.getByLabelText(/Email/);
    expect(input).toBeRequired();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter a valid email We send the receipt here');
  });

  it('lets explicit props win over field wiring', () => {
    render(
      <Field label="Name" id="name-field">
        <TextInput aria-describedby="custom" />
      </Field>,
    );
    const input = screen.getByLabelText('Name');
    expect(input).toHaveAttribute('id', 'name-field');
    expect(input).toHaveAttribute('aria-describedby', 'custom');
  });

  it('works for Select and Textarea', () => {
    render(
      <>
        <Field label="Class">
          <Select placeholder="Choose" options={[{ value: 'wheel', label: 'Wheel throwing' }]} />
        </Field>
        <Field label="Notes" hint="Optional">
          <Textarea />
        </Field>
      </>,
    );
    expect(screen.getByLabelText('Class')).toHaveDisplayValue('Choose');
    expect(screen.getByLabelText('Notes')).toHaveAccessibleDescription('Optional');
  });

  it('renders groups as a fieldset with a legend', () => {
    render(
      <Field as="fieldset" label="Session" error="Pick a session">
        <RadioGroup options={[{ value: 'am', label: 'Morning' }, { value: 'pm', label: 'Evening' }]} />
      </Field>,
    );
    expect(screen.getByRole('group', { name: 'Session' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Morning' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('never gives sibling checkboxes the same id', () => {
    render(
      <Field as="fieldset" label="Extras">
        <Checkbox label="Apron" />
        <Checkbox label="Tools" />
      </Field>,
    );
    const [a, b] = screen.getAllByRole('checkbox');
    expect(a?.id || 'none').not.toBe(b?.id || 'other');
  });
});

describe('RadioGroup', () => {
  it('supports uncontrolled and reports changes', async () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup aria-label="Level" defaultValue="new" onValueChange={onValueChange}>
        <Radio value="new" label="New to clay" />
        <Radio value="some" label="Some experience" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: 'New to clay' })).toBeChecked();
    await userEvent.click(screen.getByText('Some experience'));
    expect(screen.getByRole('radio', { name: 'Some experience' })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith('some');
  });
});

describe('Select', () => {
  it('starts on the placeholder even when required', () => {
    render(
      <Field label="Experience" required>
        <Select placeholder="Choose one" options={[{ value: 'new', label: 'New' }]} />
      </Field>,
    );
    expect(screen.getByLabelText(/Experience/)).toHaveDisplayValue('Choose one');
  });
});
