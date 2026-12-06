import {
  Alert,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  Field,
  Heading,
  NavBar,
  RadioGroup,
  Select,
  Stack,
  Stepper,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TextInput,
  Textarea,
  type ButtonProps,
} from '@afshinhaghighat/kiln-react';
import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { links } from '../links';
import { SectionHeader } from './SectionHeader';

function ButtonLab() {
  const [tone, setTone] = useState<NonNullable<ButtonProps['tone']>>('accent');
  const [emphasis, setEmphasis] = useState<NonNullable<ButtonProps['emphasis']>>('solid');
  const [size, setSize] = useState<NonNullable<ButtonProps['size']>>('md');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const code = `<Button tone="${tone}" emphasis="${emphasis}"${size === 'sm' ? ' size="sm"' : ''}${loading ? ' loading' : ''}${disabled ? ' disabled' : ''}>`;
  return (
    <div className="lab">
      <div className="lab__stage">
        <Button tone={tone} emphasis={emphasis} size={size} loading={loading} disabled={disabled}>
          {loading ? 'Booking…' : 'Book a class'}
        </Button>
        <pre className="code code--inline">
          <code>{code}</code>
        </pre>
      </div>
      <div className="lab__controls">
        <Field label="Tone">
          <Select
            value={tone}
            onChange={(e) => setTone(e.target.value as typeof tone)}
            options={['accent', 'neutral', 'danger'].map((v) => ({ value: v, label: v }))}
          />
        </Field>
        <Field label="Emphasis">
          <Select
            value={emphasis}
            onChange={(e) => setEmphasis(e.target.value as typeof emphasis)}
            options={['solid', 'soft', 'ghost'].map((v) => ({ value: v, label: v }))}
          />
        </Field>
        <Field as="fieldset" label="Size">
          <RadioGroup
            orientation="horizontal"
            value={size}
            onValueChange={(v) => setSize(v as typeof size)}
            options={[
              { value: 'md', label: 'Medium' },
              { value: 'sm', label: 'Small' },
            ]}
          />
        </Field>
        <Stack gap={3}>
          <Switch label="Loading" checked={loading} onChange={(e) => setLoading(e.target.checked)} />
          <Switch label="Disabled" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
        </Stack>
      </div>
    </div>
  );
}

function FormLab() {
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState('');
  const [agree, setAgree] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const errors = {
    email: submitted && !/^\S+@\S+\.\S+$/.test(email) ? 'Enter an email like name@example.com.' : undefined,
    level: submitted && !level ? 'Pick a level.' : undefined,
    agree: submitted && !agree ? 'Please accept to continue.' : undefined,
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSent(/^\S+@\S+\.\S+$/.test(email) && !!level && agree);
  };
  return (
    <form noValidate onSubmit={submit} className="lab lab--form" aria-label="Waitlist form example">
      <Stack gap={4} className="lab__stage lab__stage--form">
        {sent ? <Alert tone="success" title="You're on the list">We'll email you when Raku Night reopens.</Alert> : null}
        <Field label="Email" hint="Submit empty to see errors wire up." error={errors.email} required>
          <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Level" error={errors.level} required>
          <Select
            placeholder="Choose one"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            options={[
              { value: 'new', label: 'New to clay' },
              { value: 'some', label: 'Some experience' },
            ]}
          />
        </Field>
        <Field label="Message" hint="Optional">
          <Textarea rows={2} />
        </Field>
        <Field as="fieldset" label="Consent" error={errors.agree} required>
          <Checkbox label="Email me about this class only" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        </Field>
        <Button type="submit">Join the waitlist</Button>
      </Stack>
      <Stack gap={3} className="lab__notes">
        <Heading level={3} size="lg">
          What Field does for you
        </Heading>
        <ul className="ticks">
          <li>Generates ids and connects the label</li>
          <li>Links hint and error with aria-describedby</li>
          <li>Sets aria-invalid and required on the control</li>
          <li>Uses fieldset and legend for groups</li>
          <li>Explicit props on the control always win</li>
        </ul>
      </Stack>
    </form>
  );
}

function NavLab() {
  const [step, setStep] = useState(1);
  return (
    <Stack gap={6} className="lab lab--stack">
      <div className="nav-frame">
        <NavBar
          brand={<strong>Glaze &amp; Co</strong>}
          label="Example"
          items={[
            { label: 'Classes', href: '#components', current: true },
            { label: 'Book', href: '#components' },
            { label: 'Studio', href: '#components' },
          ]}
          actions={<Button size="sm">Book</Button>}
        />
      </div>
      <Breadcrumbs items={[{ label: 'Classes', href: '#components' }, { label: 'Wheel 101', href: '#components' }, { label: 'Book' }]} />
      <Stepper
        current={step}
        label="Example booking progress"
        steps={[
          { label: 'Class & session', description: 'Pick a date' },
          { label: 'Your details', description: 'Name and email' },
          { label: 'Confirm', description: 'Review and book' },
        ]}
      />
      <Stack direction="row" gap={3}>
        <Button tone="neutral" emphasis="soft" size="sm" leading={<ArrowLeft size={16} />} onClick={() => setStep((s) => Math.max(0, s - 1))}>
          Back
        </Button>
        <Button size="sm" trailing={<ArrowRight size={16} />} onClick={() => setStep((s) => Math.min(2, s + 1))}>
          Next
        </Button>
      </Stack>
    </Stack>
  );
}

function SurfaceLab() {
  return (
    <Stack gap={5} className="lab lab--stack">
      <div className="surface-grid">
        {(['outline', 'raised', 'subtle'] as const).map((a) => (
          <Card key={a} appearance={a} padding="md">
            <Stack gap={2}>
              <Badge tone="accent">{a}</Badge>
              <Heading level={3} size="lg">
                Carved Tiles
              </Heading>
              <Text size="sm" tone="muted">
                Roll, cut and carve a set of four relief tiles.
              </Text>
            </Stack>
          </Card>
        ))}
      </div>
      <Stack direction="row" gap={2} wrap>
        {(['neutral', 'accent', 'info', 'success', 'warning', 'danger'] as const).map((t) => (
          <Badge key={t} tone={t}>
            {t}
          </Badge>
        ))}
      </Stack>
      <Stack gap={3}>
        <Alert tone="info" title="Kilns fire on Thursdays">Pieces are ready the following Tuesday.</Alert>
        <Alert tone="warning" title="Last spot" action={<Button size="sm" emphasis="soft">Hold it</Button>}>
          Someone else may be looking at this session.
        </Alert>
        <Alert tone="danger" title="Card declined">Try another card or pay at the studio.</Alert>
      </Stack>
    </Stack>
  );
}

export function Components() {
  return (
    <section className="section" aria-labelledby="components-title" id="components">
      <SectionHeader index="03 · Components" title="Twenty components, all live" id="components-title">
        Primitives, form controls, navigation and feedback. Everything here is imported from the package entry point,
        exactly as the product does it. The full catalogue with an accessibility panel is in{' '}
        <a href={links.storybook}>Storybook</a>.
      </SectionHeader>
      <Tabs defaultValue="buttons">
        <TabList aria-label="Component groups" appearance="pill">
          <Tab value="buttons">Button</Tab>
          <Tab value="forms">Forms</Tab>
          <Tab value="nav">Navigation</Tab>
          <Tab value="surfaces">Surfaces &amp; feedback</Tab>
        </TabList>
        <TabPanel value="buttons">
          <ButtonLab />
        </TabPanel>
        <TabPanel value="forms">
          <FormLab />
        </TabPanel>
        <TabPanel value="nav">
          <NavLab />
        </TabPanel>
        <TabPanel value="surfaces">
          <SurfaceLab />
        </TabPanel>
      </Tabs>
    </section>
  );
}
