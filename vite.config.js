import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Local development only: serves the site at http://localhost:5173 (see docs section 6).
  server: { host: 'localhost', port: 5173, strictPort: true, open: false },
  build: { chunkSizeWarningLimit: 1200 },
});
