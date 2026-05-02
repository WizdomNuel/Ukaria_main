import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return null;

            if (id.match(/node_modules[\\/](react|react-dom)[\\/]/)) {
              return 'react-vendor';
            }
            if (id.match(/node_modules[\\/](firebase|@firebase)[\\/]/)) {
              return 'firebase-vendor';
            }
            if (id.match(/node_modules[\\/](recharts)[\\/]/)) {
              return 'charts-vendor';
            }
            if (id.match(/node_modules[\\/](lucide-react)[\\/]/)) {
              return 'icons-vendor';
            }
            if (id.match(/node_modules[\\/](framer-motion)[\\/]/)) {
              return 'motion-vendor';
            }
            if (id.match(/node_modules[\\/](?:@radix-ui|@base-ui)[\\/]/)) {
              return 'ui-vendor';
            }
            if (id.match(/node_modules[\\/](?:clsx|class-variance-authority|date-fns|tailwind-merge|sonner|tw-animate-css)[\\/]/)) {
              return 'utils-vendor';
            }
            return null;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
