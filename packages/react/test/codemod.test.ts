// @ts-expect-error plain ESM script without types
import { transform } from '../bin/kiln-upgrade-v2.mjs';

describe('kiln-upgrade-v2 codemod', () => {
  it('maps every Button variant', () => {
    const { output } = transform(
      `<Button variant="primary">A</Button><Button size="sm" variant='secondary'>B</Button><Button variant={"danger"}>C</Button>`,
    );
    expect(output).toBe(
      `<Button tone="accent">A</Button><Button size="sm" tone="neutral" emphasis="soft">B</Button><Button tone="danger">C</Button>`,
    );
  });

  it('renames brand tokens in CSS, cssVar calls and override keys', () => {
    const { output } = transform(
      `.x { color: var(--kiln-color-brand-text); }\ncssVar('color-brand-default');\nconst o = { "color-brand-hover": "#000" };`,
    );
    expect(output).toContain('var(--kiln-color-accent-text)');
    expect(output).toContain("cssVar('color-accent-default')");
    expect(output).toContain('"color-accent-hover"');
  });

  it('leaves other components alone and reports dynamic variants', () => {
    const { output, notes } = transform(`<Alert variant="primary" /><Button variant={kind}>x</Button>`);
    expect(output).toContain('<Alert variant="primary" />');
    expect(notes[0]).toMatch(/dynamic Button variant/);
  });
});
