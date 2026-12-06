import {
  Alert,
  Button,
  Checkbox,
  Field,
  Select,
  Stack,
  Switch,
  TextInput,
  Textarea,
} from '@afshinhaghighat/kiln-react';
import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, Phone } from 'lucide-react';
import { validateDetails, type BookingDraft, type BookingErrors } from './validation';

export interface BookingFormProps {
  draft: BookingDraft;
  onChange: (patch: Partial<BookingDraft>) => void;
  onSubmit: () => void;
  onBack?: () => void;
  /** Whether the chosen class needs a glaze choice. */
  needsGlaze?: boolean;
  /** Slot for the product-specific glaze picker (kept outside so this form uses Kiln only). */
  glazePicker?: (error: string | undefined) => ReactNode;
  /** Initial errors, used by stories and tests. */
  initialErrors?: BookingErrors;
}

const experienceOptions = [
  { value: 'new', label: 'Never touched clay' },
  { value: 'some', label: 'A few classes' },
  { value: 'regular', label: 'I throw regularly' },
];

const labels: Partial<Record<keyof BookingDraft, string>> = {
  name: 'Full name',
  email: 'Email',
  phone: 'Phone',
  experience: 'Experience',
  glaze: 'Glaze',
  terms: 'Studio policy',
};

/**
 * The product's representative form. It is built only from @afshinhaghighat/kiln-react
 * public exports, which `pnpm consumer:check` verifies in a clean project.
 */
export function BookingForm({
  draft,
  onChange,
  onSubmit,
  onBack,
  needsGlaze = false,
  glazePicker,
  initialErrors = {},
}: BookingFormProps) {
  const [errors, setErrors] = useState<BookingErrors>(initialErrors);
  const summaryRef = useRef<HTMLDivElement>(null);
  const errorList = Object.entries(errors) as Array<[keyof BookingDraft, string]>;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = validateDetails(draft, needsGlaze);
    setErrors(next);
    if (Object.keys(next).length === 0) onSubmit();
    else requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const set =
    <K extends keyof BookingDraft>(key: K) =>
    (value: BookingDraft[K]) => {
      onChange({ [key]: value } as Partial<BookingDraft>);
      if (errors[key]) setErrors(({ [key]: _gone, ...rest }) => rest);
    };

  return (
    <form noValidate onSubmit={submit} aria-label="Your details" className="glaze-form">
      <Stack gap={5}>
        {errorList.length > 0 ? (
          <div ref={summaryRef} tabIndex={-1} className="glaze-form__summary">
            <Alert tone="danger" title={`Please fix ${errorList.length} ${errorList.length === 1 ? 'field' : 'fields'}`}>
              <ul>
                {errorList.map(([key, message]) => (
                  <li key={key}>
                    <a href={`#field-${key}`}>{labels[key] ?? key}</a>: {message}
                  </li>
                ))}
              </ul>
            </Alert>
          </div>
        ) : null}

        <div className="glaze-form__row">
          <Field label="Full name" id="field-name" error={errors.name} required>
            <TextInput autoComplete="name" value={draft.name} onChange={(e) => set('name')(e.target.value)} />
          </Field>
          <Field label="Email" id="field-email" hint="Your receipt and reminders go here." error={errors.email} required>
            <TextInput
              type="email"
              autoComplete="email"
              inputMode="email"
              value={draft.email}
              onChange={(e) => set('email')(e.target.value)}
            />
          </Field>
        </div>

        <div className="glaze-form__row">
          <Field label="Phone" id="field-phone" hint="Optional, for last-minute changes." error={errors.phone}>
            <TextInput
              type="tel"
              autoComplete="tel"
              prefix={<Phone size={16} />}
              value={draft.phone}
              onChange={(e) => set('phone')(e.target.value)}
            />
          </Field>
          <Field label="Experience" id="field-experience" error={errors.experience} required>
            <Select
              placeholder="Choose one"
              options={experienceOptions}
              value={draft.experience}
              onChange={(e) => set('experience')(e.target.value)}
            />
          </Field>
        </div>

        {needsGlaze && glazePicker ? <div id="field-glaze">{glazePicker(errors.glaze)}</div> : null}

        <Field label="Anything we should know?" id="field-notes" hint="Allergies, access needs, a birthday…">
          <Textarea rows={3} value={draft.notes} onChange={(e) => set('notes')(e.target.value)} />
        </Field>

        <Field as="fieldset" label="Extras">
          <Checkbox
            label="Rent an apron (€4)"
            description="Clay gets everywhere. We wash them for you."
            checked={draft.apron}
            onChange={(e) => set('apron')(e.target.checked)}
          />
        </Field>

        <Switch
          label="Send me new class dates once a month"
          checked={draft.newsletter}
          onChange={(e) => set('newsletter')(e.target.checked)}
        />

        <Field as="fieldset" label="Studio policy" id="field-terms" error={errors.terms} required>
          <Checkbox
            label="I accept the studio policy"
            description="Free cancellation up to 48 hours before the class."
            checked={draft.terms}
            onChange={(e) => set('terms')(e.target.checked)}
          />
        </Field>

        <Stack direction="row" gap={3} justify="between" className="glaze-form__actions">
          {onBack ? (
            <Button tone="neutral" emphasis="ghost" leading={<ArrowLeft size={16} />} onClick={onBack}>
              Back
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit">Review booking</Button>
        </Stack>
      </Stack>
    </form>
  );
}
