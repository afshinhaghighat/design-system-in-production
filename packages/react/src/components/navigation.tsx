import { forwardRef, useState, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import { CheckIcon } from '../internal/icons';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  tone?: 'accent' | 'neutral';
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { tone = 'accent', className, ...rest },
  ref,
) {
  return <a ref={ref} className={cx('kiln-link', className)} data-tone={tone} {...rest} />;
});

export interface NavItem {
  label: ReactNode;
  href: string;
  /** Marks the item as the current page (aria-current="page"). */
  current?: boolean;
}

export interface NavBarProps extends HTMLAttributes<HTMLElement> {
  brand: ReactNode;
  items: NavItem[];
  /** Trailing slot for buttons or a theme toggle. */
  actions?: ReactNode;
  /** Accessible name for the navigation landmark. */
  label?: string;
}

/** Top navigation. Collapses behind a disclosure button on narrow screens. */
export const NavBar = forwardRef<HTMLElement, NavBarProps>(function NavBar(
  { brand, items, actions, label = 'Main', className, ...rest },
  ref,
) {
  const [open, setOpen] = useState(false);
  return (
    <header ref={ref} className={cx('kiln-navbar', className)} data-open={open || undefined} {...rest}>
      <div className="kiln-navbar__brand">{brand}</div>
      <button
        type="button"
        className="kiln-navbar__toggle"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" />
      </button>
      <nav aria-label={label} className="kiln-navbar__nav">
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={item.current ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {actions ? <div className="kiln-navbar__actions">{actions}</div> : null}
      </nav>
    </header>
  );
});

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /** The last item is rendered as the current page. */
  items: Array<{ label: ReactNode; href?: string }>;
}

export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(function Breadcrumbs(
  { items, className, ...rest },
  ref,
) {
  return (
    <nav ref={ref} aria-label="Breadcrumb" className={cx('kiln-breadcrumbs', className)} {...rest}>
      <ol>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i}>
              {last || !item.href ? (
                <span aria-current={last ? 'page' : undefined}>{item.label}</span>
              ) : (
                <a href={item.href}>{item.label}</a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  steps: Array<{ label: ReactNode; description?: ReactNode }>;
  /** Zero-based index of the current step. */
  current: number;
  /** Accessible name, e.g. "Booking progress". */
  label?: string;
}

/** Progress through a multi-step flow. Completed steps are announced as such. */
export const Stepper = forwardRef<HTMLOListElement, StepperProps>(function Stepper(
  { steps, current, label = 'Progress', className, ...rest },
  ref,
) {
  return (
    <ol ref={ref} aria-label={label} className={cx('kiln-stepper', className)} {...rest}>
      {steps.map((step, i) => {
        const state = i < current ? 'complete' : i === current ? 'current' : 'upcoming';
        return (
          <li key={i} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="kiln-stepper__marker" aria-hidden="true">
              {state === 'complete' ? <CheckIcon size={16} strokeWidth={2.5} /> : i + 1}
            </span>
            <span className="kiln-stepper__text">
              <span className="kiln-stepper__label">
                {step.label}
                {state === 'complete' ? <span className="kiln-visually-hidden"> (completed)</span> : null}
              </span>
              {step.description ? <span className="kiln-stepper__description">{step.description}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
});
