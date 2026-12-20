import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// 카탈로그(playground) 전용 설정. 패키지 자체는 번들하지 않고 소스(.vue · .css)를 그대로 배포한다.
// a2ui.html 은 A2UI 렌더러 확인 화면이다(PoC).
export default defineConfig({
  root: 'playground',
  plugins: [vue(), tailwindcss()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./playground/index.html', import.meta.url)),
        a2ui: fileURLToPath(new URL('./playground/a2ui.html', import.meta.url))
      }
    }
  }
})
