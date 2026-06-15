import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /<repo-name>/, so assets must be
  // referenced relative to that subfolder.
  base: '/Weather-Report/',
})
