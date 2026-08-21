import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
import svgr from 'vite-plugin-svgr';
export default defineConfig({
  plugins: [tailwindcss(), svgr()],

  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});
