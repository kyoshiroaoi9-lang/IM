
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, // Prevents Vite from switching to 5174 if 5173 is "busy"
    open: true,
    host: '0.0.0.0', // Exposes the server to all network interfaces
    cors: true
  }
});