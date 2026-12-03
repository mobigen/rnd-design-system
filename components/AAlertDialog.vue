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
          <!-- 처리 중에는 취소로 닫혀 결과를 놓치지 않게 취소 버튼을 막는다 -->
          <AButton variant="secondary" :disabled="loading" @click="cancel">{{ cancelText }}</AButton>
          <AButton :variant="confirmVariant" :loading="loading" @click="confirm">{{ confirmText }}</AButton>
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
  title: { type: String, default: '정말 진행할까요?' },
  description: { type: String, default: '이 작업은 되돌릴 수 없습니다.' },
  cancelText: { type: String, default: '취소' },
  confirmText: { type: String, default: '계속' },
  /* 대화상자 너비(CSS 값) */
  width: { type: String, default: '380px' },
  /* 확인 버튼의 AButton variant. 삭제처럼 위험한 동작에는 danger */
  confirmVariant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'danger'].includes(v)
  },
  /* 참이면 확인 버튼이 처리 중 모양이 되고 취소 버튼과 Escape 닫기를 막는다. 처리가 끝날 때까지 창을 열어 두려는 것 */
  loading: { type: Boolean, default: false },
  /* false 면 확인 시 confirm 만 보내고 닫지 않는다. 비동기 처리가 끝난 뒤 호출부가 v-model 을 false 로 바꿔 닫는다 */
  closeOnConfirm: { type: Boolean, default: true }
})

const emit = defineEmits(['update:modelValue', 'cancel', 'confirm'])

const panel = ref(null)
const titleId = useId()
const descId = useId()

function cancel() {
  if (props.loading) return
  emit('update:modelValue', false)
  emit('cancel')
}
function confirm() {
  /* AButton 이 로딩 중 클릭을 버려 보통은 여기 오지 않는다. 그 동작에만 기대지 않고 처리가 두 번 시작되지 않게 막는다 */
  if (props.loading) return
  if (props.closeOnConfirm) emit('update:modelValue', false)
  emit('confirm')
}

/* 첫 포커스는 취소 버튼(파괴적 동작이 기본 선택이 되지 않게), Escape 는 취소로 처리한다(처리 중에는 cancel 이 무시한다) */
useModalFocus(() => props.modelValue, panel, cancel)
</script>
