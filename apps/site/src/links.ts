// On GitHub Pages the product and Storybook are published next to this site.
const base = import.meta.env.BASE_URL;
export const links = {
  product: `${base}product/`,
  storybook: `${base}storybook/`,
  repo: 'https://github.com/afshinhaghighat/design-system-in-production',
  docs: 'https://github.com/afshinhaghighat/design-system-in-production/tree/main/docs',
  author: 'https://afshin.dev',
};
export const file = (path: string) => `${links.repo}/blob/main/${path}`;
