import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import { useField } from './Field';

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  setValue: (value: string) => void;
  appearance: 'default' | 'card';
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options?: RadioOption[];
  orientation?: 'vertical' | 'horizontal';
  /** `card` renders each option as a selectable tile. */
  appearance?: 'default' | 'card';
}

/**
 * Native radio inputs sharing a name, so arrow keys, form submission and screen readers
 * work without extra script. Put it in `<Field as="fieldset">` for a legend and errors.
 */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  {
    name,
    value: controlled,
    defaultValue,
    onValueChange,
    options,
    orientation = 'vertical',
    appearance = 'default',
    className,
    children,
    ...rest
  },
  ref,
) {
  const autoName = useId();
  const field = useField();
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = controlled ?? uncontrolled;
  const ctx: RadioGroupContextValue = {
    name: name ?? `kiln-radio-${autoName}`,
    value,
    setValue: (next) => {
      if (controlled === undefined) setUncontrolled(next);
      onValueChange?.(next);
    },
    appearance,
    describedBy: field?.describedBy,
    invalid: field?.invalid ?? false,
    required: field?.required ?? false,
  };
  return (
    <RadioGroupContext.Provider value={ctx}>
      <div
        ref={ref}
        className={cx('kiln-radio-group', className)}
        data-orientation={orientation}
        data-appearance={appearance}
        {...rest}
      >
        {options?.map((o) => (
          <Radio key={o.value} value={o.value} label={o.label} description={o.description} disabled={o.disabled} />
        ))}
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
});

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value'> {
  value: string;
  label: ReactNode;
  description?: ReactNode;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, label, description, className, onChange, ...rest },
  ref,
) {
  const group = useContext(RadioGroupContext);
  const checked = group ? group.value === value : undefined;
  return (
    <label
      className={cx('kiln-radio', className)}
      data-appearance={group?.appearance ?? 'default'}
      data-checked={checked || undefined}
      data-disabled={rest.disabled || undefined}
    >
      <input
        {...rest}
        ref={ref}
        type="radio"
        className="kiln-radio__control"
        value={value}
        name={group?.name}
        checked={checked}
        required={group?.required || undefined}
        aria-describedby={group?.describedBy}
        aria-invalid={group?.invalid || undefined}
        onChange={(event) => {
          if (event.target.checked) group?.setValue(value);
          onChange?.(event);
        }}
      />
      <span className="kiln-radio__dot" aria-hidden="true" />
      <span className="kiln-radio__text">
        <span className="kiln-radio__label">{label}</span>
        {description ? <span className="kiln-radio__description">{description}</span> : null}
      </span>
    </label>
  );
});
