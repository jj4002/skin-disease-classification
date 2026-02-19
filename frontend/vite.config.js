import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  
  // Định nghĩa global constants
  define: {
    // Fallback cho process.env nếu cần
    'process.env': {},
    
    // Global constants
    __DEV__: true,
  },
  
  // Server configuration
  server: {
    port: 5173,
    host: true,
  },
  
  // Environment variables
  envPrefix: 'VITE_',
})
