import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // relative paths, so the built site also works from a sub-folder (for example GitHub Pages)
  base: './',
  plugins: [react()],
})
