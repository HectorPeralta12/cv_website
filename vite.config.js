import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Shown in the footer as "last updated".
process.env.VITE_BUILD_DATE = new Date().toISOString().slice(0, 10)

export default defineConfig({
  // Served from https://hectorperalta12.github.io/cv_website/
  base: '/cv_website/',
  plugins: [
    react(),
    tailwindcss()
  ]
})
