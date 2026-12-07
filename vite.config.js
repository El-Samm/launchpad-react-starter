import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // On GitHub Pages the site lives at https://<user>.github.io/<repo-name>/.
  // The deploy workflow sets BASE_PATH to "/<repo-name>/". Locally it is "/".
  base: process.env.BASE_PATH || '/',
})
