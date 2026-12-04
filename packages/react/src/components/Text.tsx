import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'muted' | 'accent' | 'danger' | 'success';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
}

export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { as: Tag = 'p', size = 'md', tone = 'default', weight, className, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={cx('kiln-text', className)}
      data-size={size}
      data-tone={tone}
      data-weight={weight}
      {...rest}
    />
  );
});

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Document outline level. */
  level?: 1 | 2 | 3 | 4;
  /** Visual size, independent of level. Defaults to a size matching the level. */
  size?: 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
}

const defaultSize = { 1: '3xl', 2: '2xl', 3: 'xl', 4: 'lg' } as const;

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { level = 2, size, className, ...rest },
  ref,
) {
  const Tag = `h${level}` as const;
  return (
    <Tag ref={ref} className={cx('kiln-heading', className)} data-size={size ?? defaultSize[level]} {...rest} />
  );
});

/** Content for assistive technology only. */
export function VisuallyHidden({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx('kiln-visually-hidden', className)} {...rest} />;
}
