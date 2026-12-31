import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages base path. Override with VITE_BASE when repo name differs.
const base = process.env.VITE_BASE ?? '/document-scanner/';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          opencv: ['pdfjs-dist'],
          pdf: ['pdf-lib', 'pako'],
        },
      },
    },
  },
  worker: { format: 'es' },
  optimizeDeps: { exclude: ['opencv.js'] },
});
