import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// A2UI Vue 렌더러 스파이크. 루트 저장소의 vue, tailwind 플러그인을 그대로 쓴다.
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  // 디자인 시스템 폰트(styles/fonts)를 스파이크 폴더 밖에서 읽는다
  server: { fs: { allow: ['../..'] } },
  build: { outDir: 'dist', emptyOutDir: true, reportCompressedSize: true }
})
