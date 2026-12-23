<template>
  <div class="component-gallery not-prose my-6 flex flex-col gap-10">
    <div class="flex flex-wrap items-center gap-3">
      <div class="w-72">
        <AInput v-model="query" type="search" size="md" placeholder="이름이나 설명으로 찾기" aria-label="컴포넌트 찾기" clearable />
      </div>
      <span class="text-sm text-text-tertiary" aria-live="polite">{{ shownCount }}개</span>
    </div>

    <p v-if="!shownCount" class="m-0 text-sm text-text-secondary">"{{ query }}" 에 맞는 컴포넌트가 없습니다.</p>

    <section v-for="group in groups" :key="group.category" class="flex flex-col gap-4">
      <div class="flex items-baseline gap-2">
        <h2 :id="group.id" class="m-0 border-none p-0 text-xl font-semibold text-text-primary">{{ group.category }}</h2>
        <span class="text-sm text-text-tertiary">{{ group.items.length }}</span>
      </div>
      <ul class="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 xl:grid-cols-3">
        <li
          v-for="item in group.items"
          :key="item.code"
          class="relative m-0 flex flex-col overflow-hidden rounded-xl border border-border-default bg-bg-surface transition-shadow hover:shadow-elevation-2"
        >
          <!-- 썸네일은 실제 컴포넌트를 가짜 커서가 조작하는 장면이다. 눌러 볼 수는 없고 카드 전체가 문서 링크다 -->
          <div class="h-48 border-b border-border-subtle bg-bg-canvas">
            <ClientOnly>
              <ThumbPlayer v-if="THUMBS[item.code]" :def="THUMBS[item.code]" />
              <ComponentPreview v-else :name="item.code" />
            </ClientOnly>
          </div>
          <div class="flex flex-col gap-1 px-5 py-4">
            <a
              :href="withBase(`/components/${item.code}`)"
              class="text-base font-semibold text-text-primary no-underline after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-focus-ring"
              >{{ item.text }}</a
            >
            <code class="w-fit text-xs text-text-tertiary">{{ item.code }}</code>
            <p class="m-0 mt-1 text-sm text-text-secondary">{{ item.desc }}</p>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
/**
 * All Components 페이지의 카드 목록. 분류별로 묶고, 카드 위쪽에 실제로 동작하는 컴포넌트를 보여 준다.
 * 이름과 설명은 사이드바와 같은 원본(docs/components/list.md 의 표)에서,
 * 분류는 LLM 안내 원본(ai-src/components/*.md 의 category)에서 읽어 한곳만 고치면 되게 한다.
 */
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import AInput from '../../../../components/AInput.vue'
import ComponentPreview from './ComponentPreview.vue'
import ThumbPlayer from '../thumbs/ThumbPlayer.vue'
import THUMBS from '../thumbs/defs.js'
import readme from '../../../components/list.md?raw'

const aiSources = import.meta.glob('../../../../ai-src/components/A*.md', { query: '?raw', import: 'default', eager: true })

/* 분류 순서. 화면을 만들 때 손이 가는 순서로 둔다 */
const ORDER = ['동작 실행', '값 입력', '선택', '데이터 보여 주기', '알림과 상태', '겹쳐 띄우기', '이동과 전환']

const categoryOf = Object.fromEntries(
  Object.entries(aiSources).map(([file, text]) => [file.match(/(A[A-Za-z]+)\.md$/)[1], text.match(/^category:\s*(.+)$/m)?.[1].trim()])
)

const items = readme
  .split('\n')
  .map((line) => line.match(/^\| \[(.+?)\]\(\.\/(A[A-Za-z]+)\.md\) \| (.+?) \|$/))
  .filter(Boolean)
  .map(([, text, code, desc]) => ({ text, code, desc, category: categoryOf[code] ?? '기타' }))

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items
  return items.filter((i) => [i.text, i.code, i.desc].some((s) => s.toLowerCase().includes(q)))
})
const shownCount = computed(() => filtered.value.length)

const groups = computed(() => {
  const names = [...ORDER, ...new Set(items.map((i) => i.category).filter((c) => !ORDER.includes(c)))]
  return names
    .map((category, i) => ({ category, id: `group-${i}`, items: filtered.value.filter((it) => it.category === category) }))
    .filter((g) => g.items.length)
})
</script>
