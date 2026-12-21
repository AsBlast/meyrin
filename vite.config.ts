import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  plugins: mode === 'test' ? [] : [reactRouter()],
  build: { sourcemap: false, assetsInlineLimit: 0 },
  server: { port: 5173 },
}));
