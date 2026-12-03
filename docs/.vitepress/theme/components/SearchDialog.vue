<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="fixed inset-0 z-(--z-modal) flex items-start justify-center px-4 pt-[12vh] bg-bg-overlay-scrim font-sans"
      @click.self="close"
    >
      <div
        ref="panel"
        role="dialog"
        aria-modal="true"
        aria-label="문서 검색"
        class="flex flex-col w-full max-w-[600px] max-h-[70vh] rounded-xl border border-border-default bg-bg-surface shadow-elevation-3 overflow-hidden"
      >
        <div class="flex items-center gap-3 px-4 border-b border-border-default">
          <Search aria-hidden="true" class="shrink-0 text-icon-muted" :size="18" :stroke-width="2" />
          <input
            ref="input"
            v-model="query"
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-label="검색어"
            :aria-controls="listId"
            :aria-activedescendant="results[active] ? `${listId}-${active}` : undefined"
            placeholder="컴포넌트, 토큰, 문서 내용 검색"
            class="flex-1 min-w-0 h-14 border-none! bg-transparent text-md text-text-primary outline-none placeholder:text-text-tertiary"
            @keydown.down.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.enter.prevent="go(results[active])"
          />
          <kbd class="shrink-0 px-1.5 py-0.5 rounded-sm border border-border-default bg-bg-canvas text-2xs text-text-tertiary">Esc</kbd>
        </div>

        <ul v-if="results.length" :id="listId" ref="list" role="listbox" class="m-0 p-2 list-none overflow-y-auto">
          <li
            v-for="(r, i) in results"
            :id="`${listId}-${i}`"
            :key="r.id"
            role="option"
            :aria-selected="active === i"
            class="flex flex-col gap-0.5 px-3 py-2.5 rounded-md cursor-pointer"
            :class="active === i ? 'bg-bg-surface-selected' : ''"
            @mouseenter="active = i"
            @click="go(r)"
          >
            <span class="text-base font-medium" :class="active === i ? 'text-action-primary' : 'text-text-primary'">{{
              r.titles[0] ?? r.title
            }}</span>
            <span v-if="r.titles.length" class="text-xs text-text-tertiary truncate">{{
              [...r.titles.slice(1), r.title].join(' › ')
            }}</span>
          </li>
        </ul>
        <p v-else class="m-0 px-4 py-8 text-center text-sm text-text-tertiary" role="status">
          {{ status }}
        </p>

        <div class="flex items-center gap-4 px-4 py-2.5 border-t border-border-default bg-bg-canvas text-2xs text-text-tertiary">
          <span>↑↓ 이동</span>
          <span>Enter 열기</span>
          <span class="ml-auto">{{ results.length ? `${results.length}건` : '' }}</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
/**
 * 문서 전체 검색. VitePress 가 빌드 때 만드는 로컬 검색 색인(@localSearchIndex)을 처음 열 때 불러와
 * MiniSearch 로 검색한다. 서버 없이 브라우저 안에서만 동작한다.
 */
import { ref, shallowRef, computed, watch, nextTick, useId } from 'vue'
import { useRouter } from 'vitepress'
import { Search } from '@lucide/vue'
import MiniSearch from 'minisearch'
import { useModalFocus } from '../../../../components/utils/focus.js'

const props = defineProps({ modelValue: { type: Boolean, default: false } })
const emit = defineEmits(['update:modelValue'])

const router = useRouter()
const panel = ref(null)
const input = ref(null)
const list = ref(null)
const listId = useId()
const query = ref('')
const active = ref(0)
const index = shallowRef(null)
const loadError = ref(false)

function close() {
  emit('update:modelValue', false)
}
useModalFocus(() => props.modelValue, panel, close)

async function loadIndex() {
  if (index.value || loadError.value) return
  try {
    const loaders = (await import('@localSearchIndex')).default
    const json = (await loaders.root?.())?.default
    if (!json) throw new Error('검색 색인이 비어 있음')
    index.value = MiniSearch.loadJSON(json, {
      fields: ['title', 'titles', 'text'],
      storeFields: ['title', 'titles'],
      searchOptions: { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } }
    })
  } catch (e) {
    loadError.value = true
    console.error('[search] 색인을 불러오지 못했습니다', e)
  }
}

watch(
  () => props.modelValue,
  (open) => {
    if (!open) return
    query.value = ''
    active.value = 0
    loadIndex()
    nextTick(() => input.value?.focus())
  }
)

const results = computed(() => {
  const q = query.value.trim()
  if (!q || !index.value) return []
  return index.value.search(q).slice(0, 12)
})
watch(results, () => {
  active.value = 0
})

const status = computed(() => {
  if (loadError.value) return '검색 색인을 불러오지 못했습니다.'
  if (!index.value) return '검색 색인을 불러오는 중입니다.'
  if (!query.value.trim()) return '검색어를 입력하세요.'
  return `"${query.value.trim()}" 에 대한 결과가 없습니다.`
})

function move(delta) {
  const n = results.value.length
  if (!n) return
  active.value = (active.value + delta + n) % n
  nextTick(() => list.value?.children[active.value]?.scrollIntoView({ block: 'nearest' }))
}

function go(result) {
  if (!result) return
  close()
  /* 검색 색인의 id 에 이미 base 경로가 들어 있어 withBase 를 다시 붙이지 않는다 */
  router.go(result.id)
}
</script>
