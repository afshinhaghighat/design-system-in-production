import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { cx } from '../internal/cx';
import { useField, useFieldControlProps } from './Field';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  size?: 'md' | 'sm';
  /** Element shown inside the start of the input, e.g. an icon or currency sign. */
  prefix?: ReactNode;
  suffix?: ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { size = 'md', prefix, suffix, className, type = 'text', ...rest },
  ref,
) {
  const props = useFieldControlProps(rest);
  return (
    <span className={cx('kiln-input', className)} data-size={size}>
      {prefix ? <span className="kiln-input__affix" aria-hidden="true">{prefix}</span> : null}
      <input ref={ref} type={type} className="kiln-input__control" {...props} />
      {suffix ? <span className="kiln-input__affix" aria-hidden="true">{suffix}</span> : null}
    </span>
  );
});

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, rows = 4, ...rest },
  ref,
) {
  const props = useFieldControlProps(rest);
  return <textarea ref={ref} rows={rows} className={cx('kiln-textarea', className)} {...props} />;
});

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  options?: SelectOption[];
  /** Adds an empty first option with this label. */
  placeholder?: string;
  size?: 'md' | 'sm';
}

/** Native select, styled. Native keeps mobile pickers and full keyboard support for free. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, placeholder, size = 'md', className, children, ...rest },
  ref,
) {
  const props = useFieldControlProps(rest);
  // With a placeholder and no value, start on the placeholder instead of the first option.
  const start =
    placeholder !== undefined && props.value === undefined && props.defaultValue === undefined
      ? { defaultValue: '' }
      : {};
  return (
    <span className={cx('kiln-select', className)} data-size={size}>
      <select ref={ref} className="kiln-select__control" {...start} {...props}>
        {placeholder !== undefined ? (
          <option value="" disabled={props.required ? true : undefined}>
            {placeholder}
          </option>
        ) : null}
        {options?.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
        {children}
      </select>
      <span className="kiln-select__chevron" aria-hidden="true" />
    </span>
  );
});

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
  description?: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, className, ...rest },
  ref,
) {
  // A checkbox may sit inside a group Field with siblings, so it takes the Field's
  // description and validity but never its id.
  const field = useField();
  const props = {
    'aria-describedby': field?.describedBy,
    'aria-invalid': field?.invalid || undefined,
    disabled: field?.disabled || undefined,
    ...rest,
  };
  return (
    <label className={cx('kiln-check', className)} data-disabled={props.disabled || undefined}>
      <input ref={ref} type="checkbox" className="kiln-check__control" {...props} />
      <span className="kiln-check__box" aria-hidden="true" />
      <span className="kiln-check__text">
        <span className="kiln-check__label">{label}</span>
        {description ? <span className="kiln-check__description">{description}</span> : null}
      </span>
    </label>
  );
});

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
}

/** A checkbox with switch semantics (role="switch"). */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, className, ...rest },
  ref,
) {
  return (
    <label className={cx('kiln-switch', className)} data-disabled={rest.disabled || undefined}>
      <input ref={ref} type="checkbox" role="switch" className="kiln-switch__control" {...rest} />
      <span className="kiln-switch__track" aria-hidden="true">
        <span className="kiln-switch__thumb" />
      </span>
      <span className="kiln-switch__label">{label}</span>
    </label>
  );
});
