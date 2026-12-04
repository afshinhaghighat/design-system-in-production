import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { BookingForm } from '../src/booking/BookingForm';
import { emptyDraft, validateDetails, validateSession, type BookingDraft } from '../src/booking/validation';

describe('booking validation', () => {
  it('requires a class and a session', () => {
    expect(validateSession(emptyDraft())).toEqual({
      classId: expect.any(String),
      sessionId: expect.any(String),
    });
  });

  it('only asks for a glaze when the class needs one', () => {
    const draft: BookingDraft = { ...emptyDraft('wheel-101', 'w101-a'), name: 'Mara', email: 'm@x.io', experience: 'new', terms: true };
    expect(validateDetails(draft, false)).toEqual({});
    expect(validateDetails(draft, true)).toHaveProperty('glaze');
  });

  it('accepts an optional phone but rejects letters', () => {
    const draft: BookingDraft = { ...emptyDraft(), name: 'Mara', email: 'm@x.io', experience: 'new', terms: true };
    expect(validateDetails({ ...draft, phone: '+353 1 555 0100' }, false)).toEqual({});
    expect(validateDetails({ ...draft, phone: 'call me' }, false)).toHaveProperty('phone');
  });
});

function Harness({ onSubmit }: { onSubmit: () => void }) {
  const [draft, setDraft] = useState(emptyDraft('wheel-101', 'w101-a'));
  return <BookingForm draft={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} onSubmit={onSubmit} />;
}

describe('BookingForm', () => {
  it('summarises errors, then submits once fixed', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<Harness onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: 'Review booking' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Please fix 4 fields');
    expect(screen.getByLabelText(/Full name/)).toHaveAttribute('aria-invalid', 'true');

    await user.type(screen.getByLabelText(/Full name/), 'Mara Lind');
    await user.type(screen.getByLabelText(/Email/), 'mara@example.com');
    await user.selectOptions(screen.getByLabelText(/Experience/), 'some');
    await user.click(screen.getByText('I accept the studio policy'));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Review booking' }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});
