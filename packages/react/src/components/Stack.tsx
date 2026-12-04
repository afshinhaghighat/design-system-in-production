import { forwardRef, type CSSProperties, type ElementType, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';

type Space = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;

export interface StackProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  direction?: 'column' | 'row';
  gap?: Space;
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean;
}

/** One-dimensional layout primitive. Spacing comes from the `space` token scale only. */
export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  { as: Tag = 'div', direction = 'column', gap = 4, align, justify, wrap, className, style, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={cx('kiln-stack', className)}
      data-direction={direction}
      data-align={align}
      data-justify={justify}
      data-wrap={wrap || undefined}
      style={{ '--kiln-stack-gap': `var(--kiln-space-${gap})`, ...style } as CSSProperties}
      {...rest}
    />
  );
});
