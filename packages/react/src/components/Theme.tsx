import { semanticTokenNames, type SemanticTokenName } from '@afshinhaghighat/kiln-tokens';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import { warnOnce } from '../internal/dev';

/** Values for semantic roles. Primitive and component tokens are intentionally not accepted. */
export type ThemeOverrides = Partial<Record<SemanticTokenName, string>>;

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeProps extends HTMLAttributes<HTMLDivElement> {
  /** Colour mode for this subtree. `system` follows the OS setting. */
  mode?: ThemeMode;
  /** Semantic token overrides applied in every mode. */
  overrides?: ThemeOverrides;
  /** Extra overrides applied only when `mode` is `dark`. */
  darkOverrides?: ThemeOverrides;
}

const allowed = new Set<string>(semanticTokenNames);

/**
 * Turn overrides into CSS custom properties. Unknown or locked token names are dropped
 * (and reported in development) so a product cannot reach into component internals.
 */
export function overridesToStyle(overrides: ThemeOverrides = {}): Record<string, string> {
  const style: Record<string, string> = {};
  for (const [name, value] of Object.entries(overrides)) {
    if (value === undefined) continue;
    if (!allowed.has(name)) {
      warnOnce(`override:${name}`, `"${name}" is not a semantic token and cannot be overridden. See ADR 0003.`);
      continue;
    }
    style[`--kiln-${name}`] = value;
  }
  return style;
}

/**
 * Render a CSS rule for overrides, for server-rendered pages or a product stylesheet.
 * `themeToCss('.holiday', { 'color-accent-default': '#2f8a83' })`
 */
export function themeToCss(selector: string, overrides: ThemeOverrides): string {
  const body = Object.entries(overridesToStyle(overrides))
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .join('\n');
  return `${selector} {\n${body}\n}`;
}

/** Scope a colour mode and semantic overrides to a subtree. */
export const Theme = forwardRef<HTMLDivElement, ThemeProps>(function Theme(
  { mode = 'system', overrides, darkOverrides, className, style, children, ...rest },
  ref,
) {
  const vars = overridesToStyle(overrides);
  const darkVars = mode === 'dark' ? overridesToStyle(darkOverrides) : {};
  return (
    <div
      ref={ref}
      data-kiln-theme={mode === 'system' ? undefined : mode}
      className={cx('kiln-theme', className)}
      style={{ ...vars, ...darkVars, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </div>
  );
});
