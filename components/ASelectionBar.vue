<template>
  <Teleport to="body">
    <!-- Tailwind v4 의 translate-* 는 transform 이 아니라 translate 속성을 쓰므로 그 속성을 전환한다 -->
    <Transition
      appear
      enter-from-class="opacity-0 translate-y-2"
      enter-active-class="transition-[opacity,translate] duration-(--duration-base) ease-standard"
      leave-active-class="transition-[opacity,translate] duration-(--duration-base) ease-standard"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div
        v-if="count > 0"
        role="status"
        class="fixed bottom-6 inset-x-0 z-(--z-toolbar) flex justify-center px-4 pointer-events-none font-sans"
      >
        <!-- 강조색(짙은 남색) 버튼이 묻히지 않도록 막대는 밝은 면으로 두고, 그림자와 테두리로 화면에서 띄운다 -->
        <div
          class="pointer-events-auto max-w-full flex items-center gap-1 flex-wrap justify-center bg-bg-elevated-2 border border-border-default rounded-lg py-1.5 pl-4.5 pr-1.5 shadow-elevation-3"
        >
          <div class="flex items-center gap-2.5 pr-4">
            <span
              class="inline-flex items-center justify-center min-w-5.5 h-5.5 px-1.5 rounded-full bg-action-primary text-text-inverse text-xs font-bold [font-feature-settings:'tnum']"
              >{{ shown.toLocaleString() }}</span
            >
            <span class="text-sm text-text-primary font-medium whitespace-nowrap">{{ label }}</span>
          </div>
          <div class="w-px h-5.5 bg-border-default shrink-0"></div>
          <button
            v-if="clearLabel"
            type="button"
            class="inline-flex items-center h-chip px-3 rounded-md border-none bg-transparent text-sm font-medium text-text-secondary cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            @click="$emit('clear')"
          >
            {{ clearLabel }}
          </button>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
/**
 * 목록에서 여러 항목을 선택했을 때 화면 하단 중앙에 떠서 개수와 일괄 액션을
 * 보여주는 툴바. count 가 0 이면 렌더링하지 않는다.
 *
 * body 로 teleport 한다 — 등장 애니메이션이 남긴 transform 이 부모 트리 어딘가에
 * 있으면 fixed 의 containing block 을 가로채 뷰포트 기준 고정이 깨지기 때문에,
 * 항상 그 문제에서 안전하도록 컴포넌트 자체가 body 밖으로 나간다.
 *
 * 액션 버튼들은 기본 슬롯으로 받는다 — "선택 해제"는 어디서 쓰든 같아 clearLabel 로 내장하지만
 * 그 다음 액션(다운로드/삭제/이동 등)은 호출부마다 다르기 때문이다.
 */
import { ref, watch } from 'vue'

const props = defineProps({
  count: { type: Number, required: true },
  label: { type: String, default: '건 선택됨' },
  /* 값이 있으면 그 문구의 "선택 해제" 버튼을 슬롯 앞에 그리고, 누르면 clear 이벤트를 낸다 */
  clearLabel: { type: String, default: '' }
})

defineEmits(['clear'])

/* 사라지는 전환 동안 배지에 0 이 비치지 않도록 마지막 0 이 아닌 값을 보여준다 */
const shown = ref(props.count)
watch(
  () => props.count,
  (value) => {
    if (value > 0) shown.value = value
  }
)
</script>
