export interface BookingDraft {
  classId: string;
  sessionId: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  glaze: string;
  notes: string;
  apron: boolean;
  newsletter: boolean;
  terms: boolean;
}

export type BookingErrors = Partial<Record<keyof BookingDraft, string>>;

export const emptyDraft = (classId = '', sessionId = ''): BookingDraft => ({
  classId,
  sessionId,
  name: '',
  email: '',
  phone: '',
  experience: '',
  glaze: '',
  notes: '',
  apron: false,
  newsletter: false,
  terms: false,
});

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSession(draft: BookingDraft): BookingErrors {
  const errors: BookingErrors = {};
  if (!draft.classId) errors.classId = 'Choose a class to continue.';
  if (!draft.sessionId) errors.sessionId = 'Pick one of the open sessions.';
  return errors;
}

export function validateDetails(draft: BookingDraft, needsGlaze: boolean): BookingErrors {
  const errors: BookingErrors = {};
  if (draft.name.trim().length < 2) errors.name = 'Tell us your name so we can label your pieces.';
  if (!EMAIL.test(draft.email.trim())) errors.email = 'Enter an email like name@example.com.';
  if (draft.phone && !/^[+\d][\d\s-]{6,}$/.test(draft.phone.trim())) {
    errors.phone = 'Use digits, spaces or dashes, e.g. +353 1 555 0100.';
  }
  if (!draft.experience) errors.experience = 'Pick your experience so the teacher can plan.';
  if (needsGlaze && !draft.glaze) errors.glaze = 'Choose a glaze for your pieces.';
  if (!draft.terms) errors.terms = 'Please accept the studio policy.';
  return errors;
}
