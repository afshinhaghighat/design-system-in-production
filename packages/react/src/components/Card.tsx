import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** `raised` adds a shadow, `outline` only a border, `subtle` a tinted fill. */
  appearance?: 'outline' | 'raised' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Makes the whole card respond to hover and focus-within (use with a link or button inside). */
  interactive?: boolean;
}

export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { as: Tag = 'div', appearance = 'outline', padding = 'md', interactive, className, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={cx('kiln-card', className)}
      data-appearance={appearance}
      data-padding={padding}
      data-interactive={interactive || undefined}
      {...rest}
    />
  );
});
