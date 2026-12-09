import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    /* listen on every interface so a phone on the same network can open it */
    host: true,
    port: 5178,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 5178,
    strictPort: true,
  },
})
