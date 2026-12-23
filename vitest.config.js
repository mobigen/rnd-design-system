import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

// 컴포넌트 동작 테스트 설정. vite.config.js 는 A2UI 확인 화면(playground) 전용이라 따로 둔다.
// 스타일은 검사하지 않으므로 Tailwind 플러그인은 넣지 않는다.
export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
    setupFiles: ['tests/setup.js']
  }
})
