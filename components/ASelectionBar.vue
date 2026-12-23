<template>
  <!-- 막대는 화면 아래에 떠서 페이지 맨 아래 내용(쪽 넘기기 등)을 가린다. 떠 있는 동안만 놓인 자리에 막대 높이만큼 빈 공간을 둬서 끝까지 스크롤하면 가려진 내용이 막대 위로 올라오게 한다 -->
  <div v-if="reserveSpace && count > 0" aria-hidden="true" class="h-20 shrink-0"></div>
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
        <!-- 흰 본문 위에서 눈에 띄도록 어두운 면(bg-inverse-strong)으로 띄운다. 이 토큰은 두 테마 모두 어두운 색이라 다크 테마에서는 지금의 떠 있는 면과 같은 밝기가 된다 -->
        <div
          class="pointer-events-auto max-w-full flex items-center gap-1 flex-wrap justify-center bg-nav-bg border border-nav-border rounded-lg py-1.5 pl-4.5 pr-1.5 shadow-elevation-3"
        >
          <div class="flex items-center gap-2.5 pr-4">
            <span
              class="inline-flex items-center justify-center min-w-5.5 h-5.5 px-1.5 rounded-full bg-text-inverse text-nav-bg text-xs font-bold [font-feature-settings:'tnum']"
              >{{ shown.toLocaleString() }}</span
            >
            <span class="text-sm text-text-inverse font-medium whitespace-nowrap">{{ label }}</span>
          </div>
          <div class="w-px h-5.5 bg-nav-border shrink-0"></div>
          <button
            v-if="clearLabel"
            type="button"
            class="inline-flex items-center h-chip px-3 rounded-md border-none bg-transparent text-sm font-medium text-nav-text cursor-pointer hover:bg-nav-bg-active hover:text-nav-text-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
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
 * 면은 상단 메뉴 막대와 같은 남색(nav 토큰)이다. 검정에 가까운 면보다 주 색과 어울리고, 목록 위에 떠 있어도 무겁지 않다.
 *
 * 액션 버튼들은 기본 슬롯으로 받는다 — "선택 해제"는 어디서 쓰든 같아 clearLabel 로 내장하지만
 * 그 다음 액션(다운로드/삭제/이동 등)은 호출부마다 다르기 때문이다.
 */
import { ref, watch } from 'vue'

const props = defineProps({
  count: { type: Number, required: true },
  label: { type: String, default: '건 선택됨' },
  /* 값이 있으면 그 문구의 "선택 해제" 버튼을 슬롯 앞에 그리고, 누르면 clear 이벤트를 낸다 */
  clearLabel: { type: String, default: '' },
  /* 참이면 막대가 떠 있는 동안 컴포넌트를 놓은 자리에 막대 높이만큼 빈 공간을 둔다. 목록 맨 아래(쪽 넘기기 뒤)에 두면 가려지는 내용이 없다 */
  reserveSpace: { type: Boolean, default: true }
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
