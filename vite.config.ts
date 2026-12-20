import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site → https://ettouktio.github.io/dhikr-counter/
  base: '/dhikr-counter/',
})
