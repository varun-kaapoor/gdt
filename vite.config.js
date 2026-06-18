import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    proxy: {
      '/floodgate': {
        target: 'https://floodgate.g.apple.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/floodgate/, ''),
      },
    },
  },
})
