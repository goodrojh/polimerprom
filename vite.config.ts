import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Сайт живёт в подпапке GitHub Pages: goodrojh.github.io/polimerprom/
  // При переезде на свой домен верните base на '/'.
  base: '/polimerprom/',
})
