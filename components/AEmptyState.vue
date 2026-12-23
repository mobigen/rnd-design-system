<template>
  <div
    class="flex flex-col items-center rounded-md font-sans"
    :class="[size === 'sm' ? 'gap-1.5 py-5 px-3' : 'gap-4 py-12 px-6', bordered ? 'border border-dashed border-border-default' : '']"
  >
    <template v-if="icon">
      <component :is="icon" v-if="size === 'sm'" aria-hidden="true" class="text-icon-muted" :size="14" :stroke-width="1.5" />
      <!-- 겹친 카드 그림. 묶음 전체를 비스듬히 기울이고(skew) 뒤 카드를 왼쪽 위로 밀어 쌓인 서류처럼 보이게 한다.
           카드마다 그림자를 주고, 왼쪽 위로 2px 밀린 옅은 선(두께 면)을 뒤에 깔아 윗면과 옆면이 보이게 한다. 장식이라 읽지 않는다 -->
      <div v-else class="relative w-14 h-16 mt-5 mb-2 ml-6 -skew-y-12" aria-hidden="true">
        <span class="absolute inset-0 -translate-x-6 -translate-y-5">
          <span class="absolute inset-0 rounded-xl border border-border-subtle bg-bg-surface -translate-x-0.5 -translate-y-0.5" />
          <span class="absolute inset-0 rounded-xl border border-border-default bg-bg-surface shadow-elevation-1" />
        </span>
        <span class="absolute inset-0 -translate-x-3 -translate-y-2.5">
          <span class="absolute inset-0 rounded-xl border border-border-subtle bg-bg-surface -translate-x-0.5 -translate-y-0.5" />
          <span class="absolute inset-0 rounded-xl border border-border-default bg-bg-surface shadow-elevation-1" />
        </span>
        <span class="absolute inset-0">
          <span class="absolute inset-0 rounded-xl border border-border-subtle bg-bg-surface -translate-x-0.5 -translate-y-0.5" />
          <span class="absolute inset-0 rounded-xl border border-border-default bg-bg-surface grid place-items-center shadow-elevation-2">
            <component :is="icon" class="text-icon-muted" :size="24" :stroke-width="1.5" />
          </span>
        </span>
      </div>
    </template>
    <template v-if="size === 'sm'">
      <p v-if="title" class="m-0 text-sm font-medium text-text-primary text-center">{{ title }}</p>
      <p v-if="description || $slots.description" class="m-0 text-xs text-text-tertiary text-center whitespace-pre-line">
        <slot name="description">{{ description }}</slot>
      </p>
      <div v-if="$slots.default" class="flex items-center gap-2 flex-wrap justify-center pt-1">
        <slot />
      </div>
    </template>
    <template v-else>
      <div v-if="title || description || $slots.description" class="flex flex-col items-center gap-1.5">
        <p v-if="title" class="m-0 text-lg font-semibold text-text-primary text-center">{{ title }}</p>
        <p v-if="description || $slots.description" class="m-0 text-sm text-text-secondary text-center whitespace-pre-line">
          <slot name="description">{{ description }}</slot>
        </p>
      </div>
      <div v-if="$slots.default" class="flex items-center gap-2 flex-wrap justify-center pt-1">
        <slot />
      </div>
    </template>
  </div>
</template>

<script setup>
/**
 * 아이콘(겹친 카드 그림) + 안내 문구를 보여주는 빈 상태.
 *
 * 두 크기를 지원한다:
 * - sm: 짧은 설명 한 줄 위주 — 필터가 상위 조건에 잠겨 있을 때의
 *   인라인 안내처럼, 좁은 사이드바 공간에 끼워 넣는 조용한 알림용
 * - md(기본): 겹친 카드 그림 + 제목 + 설명 + (선택) 복구 액션 — 검색 결과가 0건일 때처럼
 *   화면의 주요 콘텐츠 자리를 대신 채우는 용도
 *
 * 설명 문장 안에 "조건 해제" 같은 글자 버튼을 넣으려면 description 슬롯을 쓴다.
 *
 * description 의 줄바꿈은 HTML이 아니라 실제 개행 문자로 넣는다(white-space:pre-line) —
 * 문자열 프롭으로 마크업을 주입하지 않기 위함이다.
 */
defineProps({
  icon: { type: [Object, Function], default: null },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v)
  },
  /* 점선 테두리. 본문 빈자리를 따로 구분해야 할 때만 켠다. 카드, 표 안에서는 끈다 */
  bordered: { type: Boolean, default: false }
})
</script>
