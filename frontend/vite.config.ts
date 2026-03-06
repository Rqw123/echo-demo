import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5175,
    strictPort: true,
    // Disable HMR overlay / websocket to avoid issues with automated browser tools
    hmr: {
      overlay: false,
    },
  },
  preview: {
    port: 5175,
    strictPort: true,
  },
})
