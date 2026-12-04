import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// GLAZE_BASE lets the Pages build mount the product under /product/.
export default defineConfig({
  base: process.env.GLAZE_BASE ?? '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./test/setup.ts'],
  },
});
