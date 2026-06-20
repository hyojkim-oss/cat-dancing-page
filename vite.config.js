import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages는 상대 경로가 필요하므로 base를 './'로 설정
  base: './',
  plugins: [react()],
})
