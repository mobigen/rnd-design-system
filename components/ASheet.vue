<template>
  <Teleport to="body" :disabled="!mounted">
    <Transition name="sheet-scrim">
      <div v-if="modelValue" class="fixed inset-0 bg-bg-overlay-scrim z-(--z-modal)" @click="onScrimClick" />
    </Transition>
    <Transition :name="side === 'left' ? 'sheet-left' : 'sheet-right'">
      <div
        v-if="modelValue"
        ref="panel"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        :aria-label="!title && ariaLabel ? ariaLabel : undefined"
        :aria-labelledby="title ? titleId : undefined"
        :aria-describedby="description ? descId : undefined"
        class="sheet-panel fixed top-0 bottom-0 flex flex-col max-w-[calc(100vw-48px)] bg-bg-surface shadow-elevation-3 font-sans outline-none z-(--z-modal)"
        :class="side === 'left' ? 'left-0 border-r border-border-default' : 'right-0 border-l border-border-default'"
        :style="{ width }"
      >
        <div v-if="title || description || showClose" class="flex items-start gap-4 px-6 pt-5 pb-4 shrink-0 border-b border-border-default">
          <div class="min-w-0 flex-1 flex flex-col gap-1">
            <div v-if="title" :id="titleId" class="text-lg font-semibold text-text-primary">{{ title }}</div>
            <div v-if="description" :id="descId" class="text-sm text-text-tertiary">{{ description }}</div>
          </div>
          <button
            v-if="showClose"
            type="button"
            :aria-label="closeLabel"
            class="shrink-0 -mr-1 size-7 p-0 inline-flex items-center justify-center border-none bg-transparent rounded-sm text-icon-default cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            @click="close"
          >
            <X aria-hidden="true" :size="18" :stroke-width="2" />
          </button>
        </div>
        <!-- 본문만 스크롤한다. 머리말과 하단 버튼은 고정 -->
        <div class="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <div class="flex flex-col gap-4">
            <slot />
          </div>
        </div>
        <div v-if="$slots.footer" class="flex justify-end gap-2 px-6 py-4 shrink-0 border-t border-border-default">
          <slot name="footer" :close="close" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { onMounted, ref, useId } from 'vue'
import { X } from '@lucide/vue'
import { useModalFocus } from './utils/focus.js'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  /* 열리는 쪽 */
  side: {
    type: String,
    default: 'right',
    validator: (v) => ['right', 'left'].includes(v)
  },
  /* CSS 너비 값. 화면이 좁으면 화면 폭에서 48px 을 뺀 만큼까지 줄어든다 */
  width: { type: String, default: '400px' },
  ariaLabel: { type: String, default: '' },
  /* false 면 배경 클릭과 Escape 로 닫히지 않는다 */
  closable: { type: Boolean, default: true },
  showClose: { type: Boolean, default: true },
  closeLabel: { type: String, default: '닫기' }
})

const emit = defineEmits(['update:modelValue'])

/* 서버 렌더링에서는 body 가 없으므로 마운트된 뒤에만 body 로 옮긴다 */
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const panel = ref(null)
const titleId = useId()
const descId = useId()

function close() {
  emit('update:modelValue', false)
}
function onScrimClick() {
  if (props.closable) close()
}

useModalFocus(
  () => props.modelValue,
  panel,
  () => {
    if (props.closable) close()
  }
)
</script>

<style scoped>
.sheet-scrim-enter-active,
.sheet-scrim-leave-active {
  transition: opacity var(--duration-slow) var(--easing-standard);
}
.sheet-scrim-enter-from,
.sheet-scrim-leave-to {
  opacity: 0;
}
.sheet-right-enter-active,
.sheet-right-leave-active,
.sheet-left-enter-active,
.sheet-left-leave-active {
  transition: transform var(--duration-slow) var(--easing-standard);
}
.sheet-right-enter-from,
.sheet-right-leave-to {
  transform: translateX(100%);
}
.sheet-left-enter-from,
.sheet-left-leave-to {
  transform: translateX(-100%);
}
</style>
