import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          icons: ['lucide-react'],
          'science-catalog': [
            './src/data/ingredientsCatalog',
            './src/data/catalog/preservativesAndAcids',
            './src/data/catalog/phosphatesAndTextures',
            './src/data/catalog/colorsSweetenersIngredients'
          ]
        }
      }
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/tests/setup.ts'],
    include: ['src/tests/**/*.test.{ts,tsx}']
  }
});
