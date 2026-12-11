import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/webmain/week14/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        reactSource: 'vite.html',
      },
    },
  },
});
