import {
  createContext,
  forwardRef,
  useContext,
  useId,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import { CircleAlertIcon } from '../internal/icons';

interface FieldContextValue {
  controlId: string;
  labelId: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

/** Read the surrounding Field's ids and state. Returns null outside a Field. */
export function useField(): FieldContextValue | null {
  return useContext(FieldContext);
}

export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: ReactNode;
  /** Helper text shown under the control. */
  hint?: ReactNode;
  /** Error message. When set the control is marked aria-invalid and described by it. */
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  /** Use `fieldset` for groups (radio groups, checkbox lists). */
  as?: 'div' | 'fieldset';
  /** Explicit id for the control (or for the fieldset when `as="fieldset"`); generated otherwise. */
  id?: string;
  children: ReactNode;
}

/**
 * Wires label, hint and error to the control inside it: ids, aria-describedby, aria-invalid
 * and required state all come from here, so controls stay accessible by default.
 */
export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(
  { label, hint, error, required = false, disabled = false, as = 'div', id, className, children, ...rest },
  ref,
) {
  const auto = useId();
  const controlId = id ?? `kiln-${auto}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const labelId = `${controlId}-label`;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  const value: FieldContextValue = {
    controlId,
    labelId,
    describedBy,
    invalid: Boolean(error),
    required,
    disabled,
  };
  const marker = required ? (
    <span className="kiln-field__required" aria-hidden="true">
      *
    </span>
  ) : null;

  const content = (
    <>
      {as === 'fieldset' ? (
        <legend id={labelId} className="kiln-field__label">
          {label}
          {marker}
        </legend>
      ) : (
        <label id={labelId} htmlFor={controlId} className="kiln-field__label">
          {label}
          {marker}
        </label>
      )}
      {hint ? (
        <p id={hintId} className="kiln-field__hint">
          {hint}
        </p>
      ) : null}
      <FieldContext.Provider value={value}>{children}</FieldContext.Provider>
      {error ? (
        <p id={errorId} className="kiln-field__error">
          <CircleAlertIcon className="kiln-field__error-icon" size={16} />
          {error}
        </p>
      ) : null}
    </>
  );

  if (as === 'fieldset') {
    return (
      <fieldset
        ref={ref as never}
        id={controlId}
        className={cx('kiln-field', className)}
        data-invalid={value.invalid || undefined}
        disabled={disabled}
        aria-describedby={describedBy}
        {...(rest as HTMLAttributes<HTMLFieldSetElement>)}
      >
        {content}
      </fieldset>
    );
  }
  return (
    <div ref={ref} className={cx('kiln-field', className)} data-invalid={value.invalid || undefined} {...rest}>
      {content}
    </div>
  );
});

/** Props a control should spread to connect to its Field. Explicit props win. */
export function useFieldControlProps<T extends Record<string, unknown>>(props: T) {
  const field = useField();
  if (!field) return props;
  return {
    id: field.controlId,
    'aria-describedby': field.describedBy,
    'aria-invalid': field.invalid || undefined,
    required: field.required || undefined,
    disabled: field.disabled || undefined,
    ...props,
  };
}
