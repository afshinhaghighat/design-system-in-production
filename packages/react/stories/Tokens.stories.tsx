import type { Meta, StoryObj } from '@storybook/react-vite';
import { tokenMeta, tokens, type TokenName } from '@afshinhaghighat/kiln-tokens';
import { Badge, Heading, Stack, Text } from '@afshinhaghighat/kiln-react';

const names = Object.keys(tokens) as TokenName[];

function Swatches({ tier, prefix }: { tier: 'primitive' | 'semantic'; prefix: string }) {
  const list = names.filter((n) => tokenMeta[n].tier === tier && n.startsWith(prefix));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(11rem, 1fr))', gap: '0.75rem' }}>
      {list.map((n) => (
        <div key={n} style={{ border: '1px solid var(--kiln-color-border-default)', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ height: 56, background: `var(--kiln-${n})` }} />
          <div style={{ padding: '0.5rem 0.75rem' }}>
            <Text size="xs" weight="semibold">
              {n}
            </Text>
            <Text size="xs" tone="muted">
              {tokenMeta[n].ref ? `→ ${tokenMeta[n].ref}` : tokens[n]}
            </Text>
          </div>
        </div>
      ))}
    </div>
  );
}

const meta: Meta = { title: 'Foundations/Tokens' };
export default meta;

export const SemanticColors: StoryObj = {
  render: () => (
    <Stack gap={4}>
      <Heading level={2}>Semantic colour roles</Heading>
      <Text tone="muted">What components and products use. Switch Mode to see the dark mapping.</Text>
      <Swatches tier="semantic" prefix="color-" />
    </Stack>
  ),
};

export const PrimitivePalette: StoryObj = {
  render: () => (
    <Stack gap={4}>
      <Heading level={2}>Primitive palette</Heading>
      <Text tone="muted">Raw values. Never used directly by components or products.</Text>
      <Swatches tier="primitive" prefix="color-" />
    </Stack>
  ),
};

export const Scale: StoryObj = {
  render: () => (
    <Stack gap={4}>
      <Heading level={2}>Spacing & radius</Heading>
      {names
        .filter((n) => n.startsWith('space-'))
        .map((n) => (
          <Stack key={n} direction="row" align="center" gap={3}>
            <Badge>{n}</Badge>
            <div style={{ width: `var(--kiln-${n})`, height: 12, background: 'var(--kiln-color-accent-default)', borderRadius: 3 }} />
            <Text size="xs" tone="muted">
              {tokens[n]}
            </Text>
          </Stack>
        ))}
    </Stack>
  ),
};
