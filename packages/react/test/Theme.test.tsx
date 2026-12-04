import { render, screen } from '@testing-library/react';
import { Theme, themeToCss, type ThemeOverrides } from '../src';

describe('Theme', () => {
  it('applies semantic overrides as CSS variables', () => {
    render(
      <Theme mode="dark" overrides={{ 'color-accent-default': '#2f8a83' }} data-testid="scope">
        x
      </Theme>,
    );
    const scope = screen.getByTestId('scope');
    expect(scope).toHaveAttribute('data-kiln-theme', 'dark');
    expect(scope.style.getPropertyValue('--kiln-color-accent-default')).toBe('#2f8a83');
  });

  it('drops locked tokens and warns', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const sneaky = { 'focus-ring-width': '0px', 'color-clay-500': 'red' } as unknown as ThemeOverrides;
    render(
      <Theme overrides={sneaky} data-testid="scope">
        x
      </Theme>,
    );
    const scope = screen.getByTestId('scope');
    expect(scope.style.getPropertyValue('--kiln-focus-ring-width')).toBe('');
    expect(scope.style.getPropertyValue('--kiln-color-clay-500')).toBe('');
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('focus-ring-width'));
    warn.mockRestore();
  });

  it('does not set data-kiln-theme in system mode', () => {
    render(<Theme data-testid="scope">x</Theme>);
    expect(screen.getByTestId('scope')).not.toHaveAttribute('data-kiln-theme');
  });

  it('lets a nested Theme inherit dark mode for darkOverrides', () => {
    render(
      <Theme mode="dark">
        <Theme
          data-testid="inner"
          overrides={{ 'color-accent-default': '#1d5f5a' }}
          darkOverrides={{ 'color-accent-default': '#86c4be' }}
        >
          x
        </Theme>
      </Theme>,
    );
    const inner = screen.getByTestId('inner');
    expect(inner).not.toHaveAttribute('data-kiln-theme');
    expect(inner.style.getPropertyValue('--kiln-color-accent-default')).toBe('#86c4be');
  });

  it('prints CSS for server-rendered overrides', () => {
    expect(themeToCss('.holiday', { 'color-accent-default': '#2f8a83' })).toBe(
      '.holiday {\n  --kiln-color-accent-default: #2f8a83;\n}',
    );
  });
});
