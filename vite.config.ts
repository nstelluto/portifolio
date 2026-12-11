import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps assets working on GitHub Pages (subpath) and on Vercel/Netlify (root)
export default defineConfig({
  plugins: [react()],
  base: './',
})
