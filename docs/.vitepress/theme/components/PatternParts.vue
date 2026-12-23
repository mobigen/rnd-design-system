<template>
  <!-- 화면 예시에 쓰인 컴포넌트를 칩으로 보여 준다. 누르면 그 컴포넌트 문서로 간다 -->
  <nav v-if="parts.length" class="pattern-parts" aria-label="이 화면에 쓰인 컴포넌트">
    <span class="pattern-parts__label">쓰인 컴포넌트 {{ parts.length }}</span>
    <ul>
      <li v-for="p in parts" :key="p.code">
        <a :href="withBase(`/components/${p.code}`)">{{ p.text }}</a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import readme from '../../../components/list.md?raw'

const props = defineProps({
  /* demos/patterns 아래 파일 이름(확장자 없이) */
  name: { type: String, required: true }
})

/* 목록을 따로 적어 두면 예시 코드와 어긋나므로, 예시 파일의 import 문에서 바로 뽑는다 */
const sources = import.meta.glob('../demos/patterns/*.vue', { query: '?raw', import: 'default', eager: true })

const labelOf = Object.fromEntries(
  readme
    .split('\n')
    .map((line) => line.match(/^\| \[(.+?)\]\(\.\/(A[A-Za-z]+)\.md\) \|/))
    .filter(Boolean)
    .map(([, text, code]) => [code, text])
)

const parts = computed(() => {
  const src = sources[`../demos/patterns/${props.name}.vue`] ?? ''
  const m = src.match(/import\s*\{([^}]+)\}\s*from\s*'@mobigen\/rnd-design-system'/)
  if (!m) return []
  return m[1]
    .split(',')
    .map((s) => s.trim())
    .filter((code) => labelOf[code])
    .map((code) => ({ code, text: labelOf[code] }))
})
</script>

<style scoped>
.pattern-parts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin: 20px 0 0;
}
.pattern-parts__label {
  font-size: 13px;
  color: var(--color-text-secondary);
}
.pattern-parts ul {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pattern-parts li {
  margin: 0;
}
.pattern-parts a {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--color-border-default);
  border-radius: 9999px;
  font-size: 13px;
  color: var(--color-text-primary);
  text-decoration: none;
  transition:
    border-color 0.15s,
    color 0.15s;
}
.pattern-parts a:hover {
  border-color: var(--color-action-primary);
  color: var(--color-action-primary);
}
.pattern-parts a:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
</style>
