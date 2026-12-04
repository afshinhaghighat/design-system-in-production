import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tab, TabList, TabPanel, Tabs } from '../src';

function Example() {
  return (
    <Tabs defaultValue="wheel">
      <TabList aria-label="Class types">
        <Tab value="wheel">Wheel</Tab>
        <Tab value="hand">Handbuilding</Tab>
        <Tab value="glaze">Glazing</Tab>
      </TabList>
      <TabPanel value="wheel">Wheel panel</TabPanel>
      <TabPanel value="hand">Hand panel</TabPanel>
      <TabPanel value="glaze">Glaze panel</TabPanel>
    </Tabs>
  );
}

describe('Tabs', () => {
  it('connects tabs and panels', () => {
    render(<Example />);
    const tab = screen.getByRole('tab', { name: 'Wheel' });
    expect(tab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Wheel' })).toHaveTextContent('Wheel panel');
    expect(screen.queryByText('Hand panel')).not.toBeVisible();
  });

  it('moves with arrow keys, wraps, and supports Home/End', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole('tab', { name: 'Wheel' }));
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Handbuilding' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Handbuilding' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Glazing' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Wheel' })).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Glazing' })).toHaveFocus();
  });

  it('keeps only the selected tab in the tab order', () => {
    render(<Example />);
    expect(screen.getByRole('tab', { name: 'Wheel' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Glazing' })).toHaveAttribute('tabindex', '-1');
  });
});
