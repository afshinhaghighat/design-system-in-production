import {
  Alert,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Field,
  Heading,
  RadioGroup,
  Stack,
  Stepper,
  Text,
} from '@afshinhaghighat/kiln-react';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { classes, findClass, formatDate, formatDuration, formatPrice, glazes } from '../data/classes';
import { GlazeSwatchPicker } from '../product/GlazeSwatchPicker';
import { BookingForm } from './BookingForm';
import { emptyDraft, validateSession, type BookingDraft, type BookingErrors } from './validation';

const steps = [
  { label: 'Class & session', description: 'Pick a date' },
  { label: 'Your details', description: 'So we can label your pieces' },
  { label: 'Confirm', description: 'Review and book' },
];

export function BookingFlow({ initialClassId, onDone }: { initialClassId?: string; onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<BookingDraft>(() => emptyDraft(initialClassId ?? ''));
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setDraft((d) => (initialClassId && d.classId !== initialClassId ? emptyDraft(initialClassId) : d));
    setStep(0);
    setReference(null);
  }, [initialClassId]);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step, reference]);

  const chosen = findClass(draft.classId);
  const session = chosen?.sessions.find((s) => s.id === draft.sessionId);
  const needsGlaze = chosen?.discipline === 'glazing';
  const total = (chosen?.priceEur ?? 0) + (draft.apron ? 4 : 0);
  const patch = (p: Partial<BookingDraft>) => setDraft((d) => ({ ...d, ...p }));

  if (reference && chosen && session) {
    return (
      <Stack gap={5} className="glaze-flow">
        <Heading level={2} ref={headingRef} tabIndex={-1}>
          See you at the wheel, {draft.name.split(' ')[0]}!
        </Heading>
        <Alert tone="success" title={`Booking ${reference} confirmed`}>
          {chosen.title} on {formatDate(session.date)} at {session.time}. A receipt is on its way to {draft.email}.
        </Alert>
        <Stack direction="row" gap={3} wrap>
          <Button onClick={onDone}>Browse more classes</Button>
          <Button
            tone="neutral"
            emphasis="soft"
            onClick={() => {
              setDraft(emptyDraft());
              setReference(null);
              setStep(0);
            }}
          >
            Book another
          </Button>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack gap={6} className="glaze-flow">
      <Breadcrumbs items={[{ label: 'Classes', href: '#classes' }, { label: 'Book a class' }]} />
      <Stepper steps={steps} current={step} label="Booking progress" />

      {step === 0 ? (
        <Stack gap={5}>
          <Heading level={2} ref={headingRef} tabIndex={-1}>
            Choose your class
          </Heading>
          <Field as="fieldset" label="Class" error={errors.classId} required>
            <RadioGroup
              appearance="card"
              value={draft.classId}
              onValueChange={(classId) => {
                patch({ classId, sessionId: '', glaze: '' });
                setErrors({});
              }}
              options={classes.map((c) => ({
                value: c.id,
                label: c.title,
                description: `${formatPrice(c.priceEur)} · ${c.level}`,
              }))}
            />
          </Field>
          {chosen ? (
            <Field
              as="fieldset"
              label="Session"
              hint={`${formatDuration(chosen.durationMinutes)} with ${chosen.teacher}`}
              error={errors.sessionId}
              required
            >
              <RadioGroup
                appearance="card"
                value={draft.sessionId}
                onValueChange={(sessionId) => {
                  patch({ sessionId });
                  setErrors({});
                }}
                options={chosen.sessions.map((s) => ({
                  value: s.id,
                  label: `${formatDate(s.date)}, ${s.time}`,
                  description: s.spotsLeft === 0 ? 'Fully booked' : `${s.spotsLeft} ${s.spotsLeft === 1 ? 'spot' : 'spots'} left`,
                  disabled: s.spotsLeft === 0,
                }))}
              />
            </Field>
          ) : null}
          <Stack direction="row" justify="end">
            <Button
              onClick={() => {
                const next = validateSession(draft);
                setErrors(next);
                if (Object.keys(next).length === 0) setStep(1);
              }}
            >
              Continue
            </Button>
          </Stack>
        </Stack>
      ) : null}

      {step === 1 ? (
        <Stack gap={5}>
          <Heading level={2} ref={headingRef} tabIndex={-1}>
            Your details
          </Heading>
          <BookingForm
            draft={draft}
            onChange={patch}
            needsGlaze={needsGlaze}
            glazePicker={(error) => (
              <GlazeSwatchPicker glazes={glazes} value={draft.glaze} onChange={(glaze) => patch({ glaze })} error={error} />
            )}
            onBack={() => setStep(0)}
            onSubmit={() => setStep(2)}
          />
        </Stack>
      ) : null}

      {step === 2 && chosen && session ? (
        <Stack gap={5}>
          <Heading level={2} ref={headingRef} tabIndex={-1}>
            Review your booking
          </Heading>
          <Card appearance="subtle" padding="lg">
            <dl className="glaze-summary">
              <div>
                <dt>Class</dt>
                <dd>
                  {chosen.title} <Badge tone="accent">{chosen.level}</Badge>
                </dd>
              </div>
              <div>
                <dt>When</dt>
                <dd>
                  {formatDate(session.date)} at {session.time} · {formatDuration(chosen.durationMinutes)}
                </dd>
              </div>
              <div>
                <dt>Name</dt>
                <dd>{draft.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{draft.email}</dd>
              </div>
              {needsGlaze ? (
                <div>
                  <dt>Glaze</dt>
                  <dd>{glazes.find((g) => g.id === draft.glaze)?.name}</dd>
                </div>
              ) : null}
              <div>
                <dt>Extras</dt>
                <dd>{draft.apron ? 'Apron rental' : 'None'}</dd>
              </div>
              <div className="glaze-summary__total">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
          </Card>
          {session.spotsLeft === 1 ? (
            <Alert tone="warning" title="Last spot">
              Someone else may be looking at this session. Confirm now to hold it.
            </Alert>
          ) : null}
          <Text size="sm" tone="muted">
            This is a demo: no payment is taken and nothing is sent.
          </Text>
          <Stack direction="row" justify="between" gap={3}>
            <Button tone="neutral" emphasis="ghost" leading={<ArrowLeft size={16} />} onClick={() => setStep(1)}>
              Edit details
            </Button>
            <Button
              loading={submitting}
              onClick={() => {
                setSubmitting(true);
                window.setTimeout(() => {
                  setSubmitting(false);
                  setReference(`GLZ-${(1000 + draft.name.length * 37 + total).toString(36).toUpperCase()}`);
                }, 900);
              }}
            >
              {submitting ? 'Booking…' : `Confirm and pay ${formatPrice(total)}`}
            </Button>
          </Stack>
        </Stack>
      ) : null}
    </Stack>
  );
}
