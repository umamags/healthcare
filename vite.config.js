import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/healthcare/',
  server: {
    port: 5173,
    // In development, /healthcare/backend/* goes to the PHP server started by `npm run backend:dev`
    proxy: {
      '/healthcare/backend': {
        target: 'http://localhost:8000',
        rewrite: (path) => path.replace(/^\/healthcare/, ''),
      },
    },
  }
})
