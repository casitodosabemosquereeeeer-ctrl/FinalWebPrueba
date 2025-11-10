import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// opcional para analizar bundle:
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  base: '/FinalWebPrueba/',
  plugins: [
    react(),
    // visualizer({ filename: 'dist/stats.html', open: false })
  ],
  build: {
    // sube el umbral si solo quieres quitar la advertencia
    chunkSizeWarningLimit: 1000, // en KB (ej. 1000 KB = 1 MB)
    rollupOptions: {
      output: {
        // ejemplo simple de separación de vendor
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('firebase')) return 'vendor_firebase';
            if (id.includes('react')) return 'vendor_react';
            return 'vendor';
          }
        }
      }
    }
  }
});
