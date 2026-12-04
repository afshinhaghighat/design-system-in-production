import type { ThemeOverrides } from '@afshinhaghighat/kiln-react';

/**
 * Seasonal product override (ADR 0003). Only semantic roles can be set; TypeScript rejects
 * primitives like `color-clay-500` and locked component tokens like `focus-ring-width`.
 */
export const holidayFiring: { light: ThemeOverrides; dark: ThemeOverrides } = {
  light: {
    'color-accent-default': '#1d5f5a',
    'color-accent-hover': '#0f3633',
    'color-accent-subtle': '#d9eeec',
    'color-accent-text': '#1d5f5a',
    'color-bg-canvas': '#f4f8f6',
  },
  dark: {
    'color-accent-default': '#86c4be',
    'color-accent-hover': '#d9eeec',
    'color-accent-subtle': '#0f3633',
    'color-accent-text': '#d9eeec',
    'color-bg-canvas': '#0e1514',
  },
};
