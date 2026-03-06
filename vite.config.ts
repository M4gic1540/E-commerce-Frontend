import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  publicDir: path.resolve(__dirname, 'app/public'),
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // Pre-bundle heavy deps so the dev server doesn't resolve them on the fly
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router',
      'lucide-react',
      '@radix-ui/react-slot',
      'class-variance-authority',
      'clsx',
      'tailwind-merge',
      'sonner',
    ],
  },

  build: {
    target: 'es2020',
    cssMinify: true,
    minify: 'esbuild',
    // Prevent heavy lazy-loaded chunks from being modulepreloaded on every page
    modulePreload: {
      resolveDependencies: (_filename, deps) => {
        return deps.filter((d) => !d.includes('vendor-charts'));
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // React core — always needed
          'vendor-react': ['react', 'react-dom', 'react-router'],
          // Charts — heavy, only loaded when analytics page is visited
          'vendor-charts': ['recharts'],
          // Icons — tree-shaken
          'vendor-icons': ['lucide-react'],
          // NOTE: Radix UI NOT in manual chunks — Vite splits naturally per-route
        },
      },
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
