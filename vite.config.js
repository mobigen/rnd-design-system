import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// A2UI 확인 화면(playground) 전용 설정. 패키지 자체는 번들하지 않고 소스(.vue · .css)를 그대로 배포한다.
// 컴포넌트와 토큰은 문서 사이트(npm run docs:dev)에서 본다.
export default defineConfig({
  root: 'playground',
  plugins: [vue(), tailwindcss()],
  build: {
    outDir: '../dist',
    emptyOutDir: true
  }
})
