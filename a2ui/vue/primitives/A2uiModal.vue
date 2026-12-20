<script setup>
import { ref } from 'vue'
import ADialog from '../../../components/ADialog.vue'

// A2UI Modal. 화면에는 trigger 만 보이고, trigger 를 누르면 content 를 ADialog 로 띄운다.
// 스펙은 Modal 이 trigger 의 누름을 가로챈다고 한다. 캡처 단계에서 클릭을 멈춰 trigger 버튼의 action 은 보내지 않는다.
// 키보드(Enter, Space)로 누른 버튼도 click 이벤트를 내므로 같은 경로로 열린다.
defineOptions({ inheritAttrs: false })

defineProps({
  /** 창 제목. 해석된 글이다 */
  title: { type: String, default: '' },
  /** 제목이 없을 때의 접근성 이름(@accessibility.label) */
  ariaLabel: { type: String, default: '' }
})

const open = ref(false)

function intercept(event) {
  event.stopPropagation()
  event.preventDefault()
  open.value = true
}
</script>

<template>
  <div class="contents" @click.capture="intercept"><slot name="trigger" /></div>
  <!-- 스펙은 닫는 수단을 요구한다. 배경 클릭, Escape 에 더해 보이는 닫기 버튼을 둔다.
       기본 너비(300px)는 확인 문구용이라 자세한 내용에는 좁아 ADialog 문서 예시의 넓은 창 너비를 쓴다 -->
  <ADialog v-model="open" :title="title" :aria-label="title ? undefined : ariaLabel || undefined" show-close width="480px">
    <slot name="content" />
  </ADialog>
</template>
