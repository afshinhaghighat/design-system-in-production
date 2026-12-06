import type { ThemeOverrides } from '@afshinhaghighat/kiln-react';

/**
 * Seasonal product override (ADR 0003). Only semantic roles can be set; TypeScript rejects
 * primitives like `color-clay-500` and locked component tokens like `focus-ring-width`.
 */
export const holidayFiring: { light: ThemeOverrides; dark: ThemeOverrides } = {
  light: {
    'color-accent-default': '#2546a8',
    'color-accent-hover': '#1a3380',
    'color-accent-subtle': '#e0e7fa',
    'color-accent-text': '#2546a8',
    'color-bg-canvas': '#f3f6fd',
  },
  dark: {
    'color-accent-default': '#93a9e8',
    'color-accent-hover': '#e0e7fa',
    'color-accent-subtle': '#0f1f4f',
    'color-accent-text': '#e0e7fa',
    'color-bg-canvas': '#0b1020',
  },
};
