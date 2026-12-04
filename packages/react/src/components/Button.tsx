import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` for the main action, `secondary` for everything else, `danger` for destructive actions. */
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'md' | 'sm';
  /** Shows a spinner, sets aria-busy and blocks clicks while keeping focus. */
  loading?: boolean;
  fullWidth?: boolean;
  /** Icon or element placed before the label. */
  leading?: ReactNode;
  /** Icon or element placed after the label. */
  trailing?: ReactNode;
}

const looks = {
  primary: { tone: 'accent', emphasis: 'solid' },
  secondary: { tone: 'neutral', emphasis: 'soft' },
  danger: { tone: 'danger', emphasis: 'solid' },
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    fullWidth,
    leading,
    trailing,
    type = 'button',
    className,
    children,
    onClick,
    disabled,
    ...rest
  },
  ref,
) {
  const look = looks[variant];
  return (
    <button
      ref={ref}
      type={type}
      className={cx('kiln-button', className)}
      data-tone={look.tone}
      data-emphasis={look.emphasis}
      data-size={size}
      data-full-width={fullWidth || undefined}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      disabled={disabled}
      onClick={(event) => {
        if (loading) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      {...rest}
    >
      {loading ? <span className="kiln-button__spinner" aria-hidden="true" /> : leading}
      <span className="kiln-button__label">{children}</span>
      {trailing}
    </button>
  );
});
