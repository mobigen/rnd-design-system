import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// 카탈로그(playground) 전용 설정. 패키지 자체는 번들하지 않고 소스(.vue · .css)를 그대로 배포한다.
export default defineConfig({
  root: 'playground',
  plugins: [vue(), tailwindcss()],
  build: { outDir: '../dist', emptyOutDir: true }
})
