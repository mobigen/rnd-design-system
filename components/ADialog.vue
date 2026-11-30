<template>
  <!-- v-if 를 Teleport 에 걸어 열릴 때마다 body 끝에 붙인다 — 같은 층에서는 나중에 열린 것이 위에 온다 -->
  <Teleport v-if="modelValue" to="body">
    <!-- p-4: 패널이 화면 가장자리에 붙지 않게 하고, 패널 최대 높이(max-h-full)의 기준이 된다 -->
    <div class="fixed inset-0 p-4 bg-bg-overlay-scrim flex items-center justify-center z-(--z-modal)" @click.self="onScrimClick">
      <div
        class="relative max-h-full bg-bg-surface border border-border-default rounded-lg p-5 flex flex-col gap-6 shadow-elevation-3 font-sans outline-none"
        ref="panel"
        :style="{ width }"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        :aria-label="!title && ariaLabel ? ariaLabel : undefined"
        :aria-labelledby="title ? titleId : undefined"
        :aria-describedby="description ? descId : undefined"
      >
        <div v-if="title || description" class="flex flex-col gap-1.5 shrink-0" :class="showClose ? 'pr-8' : ''">
          <div v-if="title" :id="titleId" class="text-lg font-semibold text-text-primary">{{ title }}</div>
          <div v-if="description" :id="descId" class="text-sm text-text-tertiary">{{ description }}</div>
        </div>
        <!-- 본문이 길면 제목과 하단 버튼은 두고 여기만 스크롤한다. 스크롤 영역이 가장자리의 포커스 링을 자르지 않게 4px 넓히고 음수 마진으로 상쇄한다 -->
        <!-- 스크롤 영역과 flex 열을 나눈다 — 한 요소에 두면 넘칠 때 overflow 가 걸린 자식(표 래퍼 등)이 눌려 줄어든다 -->
        <div class="min-h-0 overflow-y-auto -m-1 p-1">
          <div class="flex flex-col gap-4">
            <slot />
          </div>
        </div>
        <div v-if="$slots.footer" class="flex justify-end gap-2 shrink-0">
          <slot name="footer" :close="close" />
        </div>
        <!-- 첫 포커스가 본문으로 가도록 DOM 에서는 맨 뒤에 둔다 -->
        <button
          v-if="showClose"
          type="button"
          :aria-label="closeLabel"
          class="absolute top-4 right-4 size-6 p-0 inline-flex items-center justify-center border-none bg-transparent rounded-sm text-icon-default cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          @click="close"
        >
          <X aria-hidden="true" :size="16" :stroke-width="2" />
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, useId } from 'vue'
import { X } from '@lucide/vue'
import { useModalFocus } from './utils/focus.js'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  width: { type: String, default: '300px' },
  /* title 이 없을 때 쓰는 접근성 이름 */
  ariaLabel: { type: String, default: '' },
  /* false 면 배경 클릭·Escape 로 닫히지 않는다(닫기 버튼과 footer 의 close 는 그대로 동작) */
  closable: { type: Boolean, default: true },
  /* 오른쪽 위 닫기(X) 버튼 표시 */
  showClose: { type: Boolean, default: false },
  /* 닫기 버튼의 접근성 이름 */
  closeLabel: { type: String, default: '닫기' }
})

const emit = defineEmits(['update:modelValue'])

const panel = ref(null)
const titleId = useId()
const descId = useId()

function close() {
  emit('update:modelValue', false)
}
function onScrimClick() {
  if (props.closable) close()
}

/* 열릴 때 포커스를 안으로 옮기고 가두며, Escape 로 닫고, 닫히면 원래 자리로 되돌린다 */
useModalFocus(
  () => props.modelValue,
  panel,
  () => {
    if (props.closable) close()
  }
)
</script>
