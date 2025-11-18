import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // Output directory for Netlify
  build: {
    outDir: "dist", 
  },

  // Fixes React Router on Netlify
  server: {
    host: true,
    port: 5173,
  },
})
