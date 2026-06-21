import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://<user>.github.io/goals/ on GitHub Pages.
  base: '/goals/',
  plugins: [react()],
})
