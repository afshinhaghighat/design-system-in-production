import { Field, RadioGroup, Radio } from '@afshinhaghighat/kiln-react';
import type { CSSProperties } from 'react';
import type { GlazeColor } from '../data/classes';

/**
 * Product-specific component (ADR 0004). Kiln has no colour-swatch control, and one product
 * needing it is not enough to add it to the system. It is composed from public Kiln parts
 * (Field + RadioGroup + Radio) so labelling, errors and keyboard support stay Kiln's job;
 * only the visual swatch is product CSS, scoped under `.glaze-swatches`.
 */
export function GlazeSwatchPicker({
  glazes,
  value,
  onChange,
  error,
}: {
  glazes: GlazeColor[];
  value: string;
  onChange: (id: string) => void;
  error?: string;
}) {
  return (
    <Field as="fieldset" label="Glaze for your pieces" hint="You can change it on the night." error={error} required>
      <RadioGroup
        className="glaze-swatches"
        orientation="horizontal"
        value={value}
        onValueChange={onChange}
        name="glaze"
      >
        {glazes.map((g) => (
          // Radio forwards native props to the <input>, so the swatch colour is set on a
          // wrapper the product owns. That is the documented limit of this override.
          <span key={g.id} className="glaze-swatch" style={{ '--swatch': g.hex } as CSSProperties}>
            <Radio value={g.id} label={g.name} />
          </span>
        ))}
      </RadioGroup>
    </Field>
  );
}
