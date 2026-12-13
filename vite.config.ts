import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project sites live under /<repository-name>/.
// Local development keeps the root path for convenience.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/archimedes-class/' : '/',
})
