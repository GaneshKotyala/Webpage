import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('framer-motion')) return 'motion';
          if (id.includes('react-dom') || id.includes('node_modules/react/') || id.includes('react-router') || id.includes('@remix-run')) return 'react';
        },
      },
    },
  },
});
