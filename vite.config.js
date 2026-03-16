import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base is set to '/Paws-and-Preferences/' for GitHub Pages deployment.
// Update this to match your exact GitHub repo name if different.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/Paws-and-Preferences/',
})
