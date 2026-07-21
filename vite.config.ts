import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  server: {
    host: true,        // 👈 IMPORTANT for phone / ngrok access
    port: 5175,
    
  },
});