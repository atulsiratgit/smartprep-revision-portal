import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured specifically for deployment at https://indeliblekumar.github.io/smartprep-revision-portal/
export default defineConfig({
  plugins: [react()],
  base: '/smartprep-revision-portal/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});