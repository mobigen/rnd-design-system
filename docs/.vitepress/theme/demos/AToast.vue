<script setup>
/* 화면 오른쪽 아래에서 올라오는 토스트. 위치·쌓기·자동 닫힘은 AToast 가 아니라 쓰는 쪽에서 만든다 */
import { ref } from 'vue'
import AToast from '../../../../components/AToast.vue'
import AButton from '../../../../components/AButton.vue'

const DURATION = 4000
const toasts = ref([])
let seq = 0

const samples = [
  { variant: 'success', title: '저장했습니다', description: '변경한 설정이 바로 적용됩니다.' },
  { variant: 'default', title: '파일을 휴지통으로 옮겼습니다', actionLabel: '실행 취소' },
  { variant: 'danger', title: '업로드에 실패했습니다', description: '네트워크 연결을 확인해 주세요.' }
]

function show() {
  const toast = { id: ++seq, ...samples[seq % samples.length] }
  toasts.value.push(toast)
  setTimeout(() => dismiss(toast.id), DURATION)
}

function dismiss(id) {
  toasts.value = toasts.value.filter((t) => t.id !== id)
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <AButton variant="secondary" @click="show">토스트 띄우기</AButton>
    <span class="text-sm text-text-tertiary">화면 오른쪽 아래에서 올라오고 4초 뒤에 사라집니다. 여러 번 누르면 위로 쌓입니다.</span>
    <Teleport to="body">
      <TransitionGroup
        tag="div"
        class="pointer-events-none fixed right-6 bottom-6 z-(--z-modal) flex max-w-[calc(100vw-3rem)] flex-col items-end gap-3"
        enter-active-class="transition-[opacity,transform] duration-(--duration-slow) ease-standard"
        leave-active-class="transition-[opacity,transform] duration-(--duration-base) ease-standard"
        move-class="transition-transform duration-(--duration-base) ease-standard"
        enter-from-class="translate-y-4 opacity-0"
        leave-to-class="translate-y-2 opacity-0"
      >
        <AToast
          v-for="t in toasts"
          :key="t.id"
          class="pointer-events-auto max-w-full"
          closable
          :variant="t.variant"
          :title="t.title"
          :description="t.description"
          :action-label="t.actionLabel"
          @action="dismiss(t.id)"
          @close="dismiss(t.id)"
        />
      </TransitionGroup>
    </Teleport>
  </div>
</template>
