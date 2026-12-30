import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const apiTarget = process.env.VITE_API_PROXY ?? 'http://localhost:3000';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'render-revision',
      apply: 'build',
      transformIndexHtml() {
        const revision = process.env.RENDER_GIT_COMMIT;
        if (!revision || !/^[a-f0-9]{40}$/i.test(revision)) return [];
        return [{ tag: 'meta', attrs: { name: 'deploy-commit', content: revision } }];
      },
    },
  ],
  server: {
    port: 5173,
    // Mismo enrutado que Caddy en producción: la API local atiende /api y los health checks.
    proxy: {
      '/api': apiTarget,
      '/healthz': apiTarget,
      '/readyz': apiTarget,
    },
  },
  build: {
    sourcemap: false,
  },
  test: {
    environment: 'jsdom',
  },
});
