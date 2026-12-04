import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';

// Stories import from '@afshinhaghighat/kiln-react', exactly like a consumer. The alias
// points that name at the source entry, so a story can only use what index.ts exports.
const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
  viteFinal: async (cfg) => {
    cfg.resolve ??= {};
    cfg.resolve.alias = {
      ...(cfg.resolve.alias as Record<string, string>),
      '@afshinhaghighat/kiln-react/styles.css': fileURLToPath(new URL('../src/styles.css', import.meta.url)),
      '@afshinhaghighat/kiln-react': fileURLToPath(new URL('../src/index.ts', import.meta.url)),
    };
    cfg.base = process.env.STORYBOOK_BASE ?? cfg.base;
    return cfg;
  },
};
export default config;
