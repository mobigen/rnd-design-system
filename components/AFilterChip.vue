<template>
  <button
    type="button"
    :role="radio ? 'radio' : undefined"
    :aria-pressed="!radio ? active : undefined"
    :aria-checked="radio ? active : undefined"
    :disabled="disabled"
    class="inline-flex items-center gap-1.5 h-chip px-3 rounded-full border border-solid text-xs whitespace-nowrap box-border font-sans transition-colors duration-(--duration-fast) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    :class="CHIP[variant][active ? 'on' : 'off'][disabled ? 'disabled' : 'base']"
    @click="$emit('click')"
  >
    {{ label }}
    <span
      v-if="count !== null"
      class="text-2xs [font-feature-settings:'tnum']"
      :class="
        active
          ? variant === 'solid'
            ? 'text-text-inverse opacity-80'
            : 'text-action-primary'
          : disabled
            ? 'text-text-disabled'
            : 'text-text-tertiary'
      "
      >{{ count.toLocaleString() }}</span
    >
  </button>
</template>

<script setup>
/**
 * 필터 토글 칩 — 주제/하위주제/태그/파일형식/크기/기간프리셋 등
 * "여러 값 중 하나 이상을 고르는" 필터 그룹에서 공통으로 쓰는 알약형 버튼.
 *
 * count 를 넘기면 라벨 옆에 결과 개수를 보여준다(패싯 카운트, 세 자리마다 콤마). 넘기지 않으면
 * 칩은 라벨만 표시한다 — 필터 성격에 따라 개수를 보여줄지는 호출부가 정한다.
 *
 * 기본(outline)은 고른 칩을 옅은 주 색 면으로 둔다. 여러 개가 켜져도 화면이 무겁지 않다.
 * solid 는 고른 칩을 주 색으로 꽉 채워 하나만 고르는 묶음(radio)이나 칩 수가 적은 곳에서 고른 값을 강하게 보인다.
 *
 * disabled 는 "지금 이 값을 고르면 결과가 0건이 되는" 상태를 표현한다. 배경은
 * 일반 칩과 동일하게 두고 글자만 흐리게 하는데, 배경까지 낮추면 버튼처럼 보이지
 * 않고 UI 가 깨진 것처럼 보이기 때문이다. active 와 함께 참이면 선택된 것은 알아볼 수
 * 있어야 하므로 활성 색을 유지하고 반투명하게만 한다.
 */
defineProps({
  /* outline 은 흰 면과 테두리, 고르면 옅은 주 색 면. solid 는 회색 면, 고르면 주 색으로 꽉 채운다 */
  variant: {
    type: String,
    default: 'outline',
    validator: (v) => ['outline', 'solid'].includes(v)
  },
  label: { type: String, required: true },
  count: { type: Number, default: null },
  active: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /* true 면 한 묶음에서 하나만 고르는 칩으로 보고 role="radio" 와 aria-checked 를 쓴다. 다른 칩을 끄는 일과 radiogroup 으로 감싸는 일은 호출부가 한다 */
  radio: { type: Boolean, default: false }
})
defineEmits(['click'])

// 모양, 선택, 비활성 조합마다 클래스를 한 줄로 둔다. 테두리 색이 둘 겹치면 한쪽이 무시되므로 조합마다 하나만 쓴다
const CHIP = {
  outline: {
    on: {
      base: 'bg-tone-primary-bg border-action-primary text-action-primary font-semibold cursor-pointer hover:border-action-primary-hover',
      disabled: 'bg-tone-primary-bg border-action-primary text-action-primary font-semibold opacity-50 cursor-not-allowed'
    },
    off: {
      base: 'bg-bg-surface border-border-default text-text-secondary font-medium cursor-pointer hover:bg-bg-surface-hover hover:text-text-primary',
      disabled: 'bg-bg-surface border-border-default text-text-disabled font-medium cursor-not-allowed'
    }
  },
  solid: {
    on: {
      base: 'bg-action-primary border-transparent text-text-inverse font-semibold cursor-pointer hover:bg-action-primary-hover',
      disabled: 'bg-action-primary border-transparent text-text-inverse font-semibold opacity-50 cursor-not-allowed'
    },
    off: {
      base: 'bg-bg-surface-hover border-transparent text-text-secondary font-medium cursor-pointer hover:bg-bg-surface-hover-strong hover:text-text-primary',
      disabled: 'bg-bg-surface-hover border-transparent text-text-disabled font-medium cursor-not-allowed'
    }
  }
}
</script>
