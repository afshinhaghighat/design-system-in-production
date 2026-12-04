import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Alert, Breadcrumbs, NavBar, Stepper } from '../src';

describe('navigation', () => {
  it('marks the current page in NavBar and toggles the menu', async () => {
    render(
      <NavBar
        brand="Glaze & Co"
        items={[
          { label: 'Classes', href: '#classes', current: true },
          { label: 'Book', href: '#book' },
        ]}
      />,
    );
    expect(screen.getByRole('link', { name: 'Classes' })).toHaveAttribute('aria-current', 'page');
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle).toHaveAccessibleName('Close menu');
  });

  it('renders the last breadcrumb as the current page', () => {
    render(<Breadcrumbs items={[{ label: 'Classes', href: '#' }, { label: 'Wheel 101' }]} />);
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByText('Wheel 101')).toHaveAttribute('aria-current', 'page');
  });

  it('announces completed and current steps', () => {
    render(<Stepper current={1} steps={[{ label: 'Class' }, { label: 'Details' }, { label: 'Confirm' }]} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('Class (completed)');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
  });

  it('uses role=alert for danger and role=status for success', () => {
    render(
      <>
        <Alert tone="danger" title="Card declined" />
        <Alert tone="success" title="Booked" />
      </>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Card declined');
    expect(screen.getByRole('status')).toHaveTextContent('Booked');
  });
});
