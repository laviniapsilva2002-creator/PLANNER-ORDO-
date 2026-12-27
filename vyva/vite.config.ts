import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwind(), { name: 'sem-pwa', transformIndexHtml: (h: string) => (mode === 'artifact' ? h.replace(/<link rel="(icon|apple-touch-icon|manifest)"[^>]*>\n/g, '') : h) }], base: mode === 'artifact' ? './' : '/', publicDir: mode === 'artifact' ? false : 'public',
  define: { __ARTIFACT__: JSON.stringify(mode === 'artifact') },
  build: { outDir: mode === 'artifact' ? 'dist-artifact' : 'dist', target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0, rolldownOptions: { output: mode === 'artifact' ? { entryFileNames: 'assets/app.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } : {} } },
  server: { port: 5173, proxy: { '/api': 'http://localhost:8787' } },
  test: { include: ['tests/unit/**/*.test.ts'], testTimeout: 20000 },
}));
