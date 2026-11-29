import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const pagesBase = process.env.GITHUB_PAGES_BASE;
const base = process.env.GITHUB_PAGES === 'true'
  ? (pagesBase || '/MAP132STUDIOS/')
  : '/';

export default defineConfig({
  base,
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.js',
    exclude: ['e2e/**', 'node_modules/**', 'dist/**']
  }
});
