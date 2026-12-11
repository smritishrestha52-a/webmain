import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The built site is copied to the parent week14/ folder for GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: '/webmain/week14/',
  build: { outDir: '..', emptyOutDir: false, assetsDir: 'assets' }
});
