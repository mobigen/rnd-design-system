<template>
  <div class="flex flex-col rounded-lg border border-border-default bg-bg-canvas overflow-hidden font-sans">
    <div class="flex items-center gap-2 h-10 pl-4 pr-1.5 border-b border-border-default bg-bg-surface">
      <span class="min-w-0 flex-1 truncate text-sm font-medium text-text-secondary">{{ title || language }}</span>
      <span v-if="title && language" class="shrink-0 text-xs text-text-tertiary">{{ language }}</span>
      <button
        v-if="copyable"
        type="button"
        :aria-label="copied ? copiedLabel : copyLabel"
        class="shrink-0 inline-flex items-center justify-center w-7 h-7 p-0 border-none rounded-sm bg-transparent cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-focus-ring"
        :class="copied ? 'text-status-success-text' : 'text-icon-default'"
        @click="copy"
      >
        <Check v-if="copied" aria-hidden="true" :size="16" :stroke-width="2" />
        <Copy v-else aria-hidden="true" :size="16" :stroke-width="2" />
      </button>
    </div>
    <!-- 긴 줄은 접지 않고 가로로 스크롤한다. 키보드로도 스크롤할 수 있게 tabindex 를 준다 -->
    <pre
      tabindex="0"
      class="m-0 py-3 overflow-auto text-sm leading-relaxed font-mono text-text-primary outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
      :style="{ maxHeight }"
      :aria-label="title || language || undefined"
    ><code class="grid min-w-max"><span v-for="(line, i) in lines" :key="i" class="flex pr-4"><span
      v-if="lineNumbers"
      aria-hidden="true"
      class="sticky left-0 shrink-0 w-10 pr-3 text-right text-text-disabled bg-bg-canvas select-none tabular-nums"
    >{{ i + 1 }}</span><span :class="lineNumbers ? 'pl-1' : 'pl-4'">{{ line || ' ' }}</span></span></code></pre>
    <span class="sr-only" aria-live="polite">{{ copied ? copiedLabel : '' }}</span>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { Check, Copy } from '@lucide/vue'

const props = defineProps({
  code: { type: String, default: '' },
  /* 머리줄에 보이는 언어 이름 (예: json, sql) */
  language: { type: String, default: '' },
  /* 머리줄 제목. 없으면 language 를 보인다 */
  title: { type: String, default: '' },
  lineNumbers: { type: Boolean, default: false },
  copyable: { type: Boolean, default: true },
  /* CSS 높이 값. 넘치면 세로로 스크롤한다 */
  maxHeight: { type: String, default: 'none' },
  copyLabel: { type: String, default: '코드 복사' },
  copiedLabel: { type: String, default: '복사됨' }
})

const emit = defineEmits(['copy'])

/* 끝의 빈 줄 하나는 지워 마지막에 빈 줄 번호가 생기지 않게 한다 */
const lines = computed(() => props.code.replace(/\n$/, '').split('\n'))

const copied = ref(false)
let timer = null

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
  } catch {
    /* 보안 연결이 아니어서 clipboard API 가 막힌 환경 */
    const area = document.createElement('textarea')
    area.value = props.code
    area.setAttribute('readonly', '')
    area.style.cssText = 'position:fixed;opacity:0'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    area.remove()
  }
  copied.value = true
  emit('copy', props.code)
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2000)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>
