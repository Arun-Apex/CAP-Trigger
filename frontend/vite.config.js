import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: true,              // Allows access from external IPs
    port: 5173,              // Optional, default is 5173
    proxy: {
      '/api': 'http://localhost:3100'
    }
  }
})
