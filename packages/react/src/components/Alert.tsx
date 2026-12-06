import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import { CircleCheckIcon, CircleXIcon, InfoIcon, TriangleAlertIcon } from '../internal/icons';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: ReactNode;
  /** Optional trailing slot, e.g. a button. */
  action?: ReactNode;
}

const icons = { info: InfoIcon, success: CircleCheckIcon, warning: TriangleAlertIcon, danger: CircleXIcon } as const;

/**
 * Inline status message. `danger` and `warning` use role="alert" so they are announced;
 * `info` and `success` use role="status".
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { tone = 'info', title, action, className, children, ...rest },
  ref,
) {
  const Icon = icons[tone];
  return (
    <div
      ref={ref}
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      className={cx('kiln-alert', className)}
      data-tone={tone}
      {...rest}
    >
      <span className="kiln-alert__icon" aria-hidden="true">
        <Icon size={20} />
      </span>
      <div className="kiln-alert__body">
        {title ? <p className="kiln-alert__title">{title}</p> : null}
        {children ? <div className="kiln-alert__text">{children}</div> : null}
      </div>
      {action ? <div className="kiln-alert__action">{action}</div> : null}
    </div>
  );
});
