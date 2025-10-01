import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:9494',
        changeOrigin: true,
        secure: false,
        ws: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
    cors: true,
    port: 5173,
  },
  build: {
    sourcemap: false, // Disable source maps in production build
  },
  css: {
    devSourcemap: false, // Disable CSS source maps in development
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
