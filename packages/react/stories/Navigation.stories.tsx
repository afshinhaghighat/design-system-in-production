import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Breadcrumbs,
  Button,
  NavBar,
  Stack,
  Stepper,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
} from '@afshinhaghighat/kiln-react';

const meta: Meta = { title: 'Navigation/Overview' };
export default meta;

export const TopNavigation: StoryObj = {
  render: () => (
    <NavBar
      brand={<strong>Glaze &amp; Co</strong>}
      items={[
        { label: 'Classes', href: '#classes', current: true },
        { label: 'Book', href: '#book' },
        { label: 'Studio', href: '#studio' },
      ]}
      actions={<Button size="sm">Book a class</Button>}
    />
  ),
};

export const TabsUnderlineAndPill: StoryObj = {
  render: () => (
    <Stack gap={8}>
      {(['underline', 'pill'] as const).map((appearance) => (
        <Tabs key={appearance} defaultValue="wheel">
          <TabList aria-label={`Disciplines (${appearance})`} appearance={appearance}>
            <Tab value="wheel">Wheel</Tab>
            <Tab value="hand">Handbuilding</Tab>
            <Tab value="glaze">Glazing</Tab>
          </TabList>
          <TabPanel value="wheel">
            <Text>Arrow keys move between tabs. Home and End jump to the ends.</Text>
          </TabPanel>
          <TabPanel value="hand">
            <Text>Pinch, coil and slab.</Text>
          </TabPanel>
          <TabPanel value="glaze">
            <Text>Dip, layer and wax-resist.</Text>
          </TabPanel>
        </Tabs>
      ))}
    </Stack>
  ),
};

function StepperDemo() {
  const [current, setCurrent] = useState(1);
  return (
    <Stack gap={5}>
      <Breadcrumbs items={[{ label: 'Classes', href: '#' }, { label: 'Wheel 101', href: '#' }, { label: 'Book' }]} />
      <Stepper
        current={current}
        label="Booking progress"
        steps={[
          { label: 'Class & session', description: 'Pick a date' },
          { label: 'Your details', description: 'Name and email' },
          { label: 'Confirm', description: 'Review and book' },
        ]}
      />
      <Stack direction="row" gap={3}>
        <Button tone="neutral" emphasis="soft" onClick={() => setCurrent((c) => Math.max(0, c - 1))}>
          Back
        </Button>
        <Button onClick={() => setCurrent((c) => Math.min(2, c + 1))}>Next</Button>
      </Stack>
    </Stack>
  );
}

export const StepperAndBreadcrumbs: StoryObj = { render: () => <StepperDemo /> };
