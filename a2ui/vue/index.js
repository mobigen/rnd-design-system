// Vue 진입점(@mobigen/rnd-design-system/a2ui). @a2ui/web_core 가 크므로(gzip 약 110KB)
// 쓰는 화면에서만 동적 import 로 가져온다. 사용법은 a2ui/README.md 에 있다.
export { default as A2uiSurface } from './A2uiSurface.vue'
export { A2uiNode } from './A2uiNode.js'
export { useA2uiHost } from './useA2uiHost.js'
export { registry } from './registry.js'
export * from '../core/index.js'
