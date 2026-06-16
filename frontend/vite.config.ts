import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 42022,
    proxy: {
      '/api': {
        target: 'http://localhost:42023',
        changeOrigin: true,
      },
    },
  },
});
