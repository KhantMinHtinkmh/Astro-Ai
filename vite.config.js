import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@swisseph') || id.includes('/src/engine/')) return 'engine';
          if (id.includes('pdfjs-dist')) return 'pdf';
          if (id.includes('qrcode')) return 'qr';
          if (id.includes('/screens/tarot')) return 'tarot';
        },
      },
    },
  },
  worker: { format: 'es' },
});
