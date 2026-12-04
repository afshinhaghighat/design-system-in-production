import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import { warnOnce } from '../internal/dev';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Colour role. */
  tone?: 'accent' | 'neutral' | 'danger';
  /** Visual weight: `solid` for the main action, `soft` for secondary, `ghost` for low emphasis. */
  emphasis?: 'solid' | 'soft' | 'ghost';
  size?: 'md' | 'sm';
  /** Shows a spinner, sets aria-busy and blocks clicks while keeping focus. */
  loading?: boolean;
  fullWidth?: boolean;
  /** Icon or element placed before the label. */
  leading?: ReactNode;
  /** Icon or element placed after the label. */
  trailing?: ReactNode;
  /**
   * @deprecated Since 1.1. Use `tone` and `emphasis`; removed in 2.0.
   * Run `npx kiln-upgrade-v2` to migrate.
   */
  variant?: 'primary' | 'secondary' | 'danger';
}

const legacy = {
  primary: { tone: 'accent', emphasis: 'solid' },
  secondary: { tone: 'neutral', emphasis: 'soft' },
  danger: { tone: 'danger', emphasis: 'solid' },
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant,
    tone: toneProp,
    emphasis: emphasisProp,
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
  if (variant) {
    warnOnce('button-variant', 'Button `variant` is deprecated. Use `tone` and `emphasis` (npx kiln-upgrade-v2).');
  }
  const tone = toneProp ?? (variant ? legacy[variant].tone : 'accent');
  const emphasis = emphasisProp ?? (variant ? legacy[variant].emphasis : 'solid');
  return (
    <button
      ref={ref}
      type={type}
      className={cx('kiln-button', className)}
      data-tone={tone}
      data-emphasis={emphasis}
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
