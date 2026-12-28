import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.js',
      name: 'UiKit',
      formats: ['iife'],
      fileName: () => 'ui-kit.js',
    },
    cssCodeSplit: false,
    copyPublicDir: false,
    rollupOptions: {
      output: { assetFileNames: 'ui-kit.[ext]' },
    },
  },
});
