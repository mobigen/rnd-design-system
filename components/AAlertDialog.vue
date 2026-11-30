<template>
  <!-- v-if 를 Teleport 에 걸어 열릴 때마다 body 끝에 붙인다 — 같은 층에서는 나중에 열린 것이 위에 온다 -->
  <Teleport v-if="modelValue" to="body">
    <!-- p-4: 패널이 화면 가장자리에 붙지 않게 하고, 패널 최대 높이(max-h-full)의 기준이 된다 -->
    <div class="fixed inset-0 p-4 bg-bg-overlay-scrim flex items-center justify-center z-(--z-modal)">
      <div
        class="max-h-full bg-bg-surface border border-border-default rounded-lg p-5 flex flex-col gap-6 shadow-elevation-3 font-sans outline-none"
        ref="panel"
        :style="{ width }"
        role="alertdialog"
        aria-modal="true"
        tabindex="-1"
        :aria-labelledby="titleId"
        :aria-describedby="descId"
      >
        <div class="flex flex-col gap-4 min-h-0">
          <div :id="titleId" class="text-lg font-semibold text-text-primary shrink-0">{{ title }}</div>
          <!-- 본문이 길면 제목과 버튼은 두고 여기만 스크롤한다. 스크롤 영역이 가장자리의 포커스 링을 자르지 않게 4px 넓히고 음수 마진으로 상쇄한다 -->
          <div class="min-h-0 overflow-y-auto -m-1 p-1">
            <div class="flex flex-col gap-4">
              <div :id="descId" class="text-sm text-text-tertiary">{{ description }}</div>
              <div v-if="$slots.default" class="text-sm text-text-primary">
                <slot />
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-end gap-2 shrink-0">
          <AButton variant="secondary" @click="cancel">{{ cancelText }}</AButton>
          <AButton :variant="confirmVariant" @click="confirm">{{ confirmText }}</AButton>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, useId } from 'vue'
import AButton from './AButton.vue'
import { useModalFocus } from './utils/focus.js'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: 'Are you absolutely sure?' },
  description: { type: String, default: 'This action cannot be undone.' },
  cancelText: { type: String, default: 'Cancel' },
  confirmText: { type: String, default: 'Continue' },
  /* 대화상자 너비(CSS 값) */
  width: { type: String, default: '380px' },
  /* 확인 버튼의 AButton variant. 삭제처럼 위험한 동작에는 danger */
  confirmVariant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'danger'].includes(v)
  }
})

const emit = defineEmits(['update:modelValue', 'cancel', 'confirm'])

const panel = ref(null)
const titleId = useId()
const descId = useId()

function cancel() {
  emit('update:modelValue', false)
  emit('cancel')
}
function confirm() {
  emit('update:modelValue', false)
  emit('confirm')
}

/* 첫 포커스는 취소 버튼(파괴적 동작이 기본 선택이 되지 않게), Escape 는 취소로 처리한다 */
useModalFocus(() => props.modelValue, panel, cancel)
</script>
