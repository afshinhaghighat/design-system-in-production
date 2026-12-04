import '@afshinhaghighat/kiln-tokens/tokens.css';
import '@afshinhaghighat/kiln-react/styles.css';
import './preview.css';
import type { Preview } from '@storybook/react-vite';
import { Theme } from '@afshinhaghighat/kiln-react';

const preview: Preview = {
  globalTypes: {
    mode: {
      description: 'Kiln colour mode',
      toolbar: {
        title: 'Mode',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { mode: 'light' },
  decorators: [
    (Story, context) => (
      <Theme mode={context.globals.mode as 'light' | 'dark'} className="sb-kiln-frame">
        <Story />
      </Theme>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    a11y: { test: 'error' },
    options: { storySort: { order: ['Introduction', 'Foundations', 'Primitives', 'Forms', 'Navigation', 'Feedback', 'Patterns'] } },
  },
};
export default preview;
