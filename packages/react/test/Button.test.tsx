import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Button } from '../src';

describe('Button', () => {
  it('defaults to a solid accent button of type="button"', () => {
    render(<Button>Book</Button>);
    const button = screen.getByRole('button', { name: 'Book' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-tone', 'accent');
    expect(button).toHaveAttribute('data-emphasis', 'solid');
  });

  it('forwards refs and native attributes', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} type="submit" form="booking" tone="danger" emphasis="ghost">
        Cancel booking
      </Button>,
    );
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current).toHaveAttribute('form', 'booking');
    expect(ref.current).toHaveAttribute('data-tone', 'danger');
  });

  it('blocks clicks while loading but stays focusable', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Saving' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).not.toBeDisabled();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('still accepts the deprecated variant prop and warns once', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(
      <>
        <Button variant="secondary">Preview</Button>
        <Button variant="danger">Clear</Button>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Preview' })).toHaveAttribute('data-tone', 'neutral');
    expect(screen.getByRole('button', { name: 'Preview' })).toHaveAttribute('data-emphasis', 'soft');
    expect(screen.getByRole('button', { name: 'Clear' })).toHaveAttribute('data-tone', 'danger');
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
