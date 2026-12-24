<template>
  <button
    :type="type"
    class="inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium whitespace-nowrap transition-[background-color,border-color,color,scale] duration-(--duration-fast) ease-standard focus-visible:outline-none focus-visible:ring-2! focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-text-disabled"
    :class="[
      sizeClass.height,
      iconOnly ? sizeClass.square : sizeClass.padding,
      variantClass.base,
      /* 누르는 동안 살짝 작아져 눌린 느낌을 준다. 비활성·로딩 중에는 움직이지 않는다 */
      loading ? !disabled && 'opacity-70 cursor-wait' : ['cursor-pointer enabled:active:scale-[0.97]', variantClass.interactive]
    ]"
    :disabled="disabled"
    :aria-disabled="loading && !disabled ? true : undefined"
    :aria-busy="loading ? true : undefined"
    @click="onClick"
  >
    <LoaderCircle v-if="loading" aria-hidden="true" class="animate-spin motion-reduce:animate-none shrink-0" :size="16" :stroke-width="2" />
    <!-- 정사각형 버튼에는 아이콘 하나만 들어가므로 로딩 중에는 회전 아이콘이 내용을 대신한다 -->
    <slot v-if="!(loading && iconOnly)" />
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { LoaderCircle } from '@lucide/vue'

const props = defineProps({
  /* outline 은 흰 면에 주 색 테두리와 글자다. primary 다음으로 중요한 동작에 쓴다. inverse 는 선택 막대, 메뉴 면처럼 어두운 면 위에 놓는 글자 버튼이다 */
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'outline', 'secondary', 'danger', 'ghost', 'inverse'].includes(v)
  },
  /* 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size: {
    type: String,
    default: 'xl',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  /* 참이면 클릭을 막고 라벨 앞에 회전 아이콘을 보여준다. variant 색은 유지한다 */
  loading: {
    type: Boolean,
    default: false
  },
  /* 참이면 좌우 여백 없이 높이와 같은 폭의 정사각형이 된다. 접근성 이름은 호출부가 aria-label 로 준다 */
  iconOnly: {
    type: Boolean,
    default: false
  },
  /* form 안에서 의도치 않게 제출되지 않도록 기본은 button. 제출 버튼은 type="submit" 을 명시한다 */
  type: {
    type: String,
    default: 'button',
    validator: (v) => ['button', 'submit', 'reset'].includes(v)
  }
})

const emit = defineEmits(['click'])

const SIZE = {
  sm: { height: 'h-control-sm text-sm', padding: 'px-3', square: 'w-control-sm p-0 shrink-0' },
  md: { height: 'h-control-md text-sm', padding: 'px-3', square: 'w-control-md p-0 shrink-0' },
  lg: { height: 'h-control-lg text-base', padding: 'px-4', square: 'w-control-lg p-0 shrink-0' },
  xl: { height: 'h-control-xl text-base', padding: 'px-4', square: 'w-control-xl p-0 shrink-0' }
}

/* hover·active 를 따로 둔 이유 — 로딩 중에는 버튼이 반응하는 것처럼 보이지 않도록 통째로 뺀다 */
const VARIANT = {
  primary: {
    base: 'border-none bg-action-primary text-text-inverse disabled:bg-bg-disabled',
    interactive: 'hover:bg-action-primary-hover active:bg-action-primary-active disabled:hover:bg-bg-disabled'
  },
  outline: {
    base: 'border border-action-primary bg-bg-surface text-action-primary disabled:bg-bg-disabled disabled:border-border-disabled',
    interactive: 'hover:bg-tone-primary-bg enabled:active:bg-bg-surface-selected disabled:hover:bg-bg-disabled'
  },
  secondary: {
    base: 'border border-action-secondary-border bg-action-secondary-bg text-action-secondary-text disabled:bg-bg-disabled disabled:border-border-disabled',
    interactive: 'hover:bg-bg-surface-hover enabled:active:bg-bg-surface-hover disabled:hover:bg-bg-disabled'
  },
  danger: {
    base: 'border-none bg-action-danger text-text-inverse disabled:bg-bg-disabled',
    interactive: 'enabled:hover:bg-action-danger-hover enabled:active:bg-action-danger-hover'
  },
  ghost: {
    base: 'border-none bg-transparent text-action-secondary-text',
    interactive: 'enabled:hover:bg-bg-surface-hover enabled:active:bg-bg-surface-hover'
  },
  /* 어두운 면(nav-bg) 위에서 흰 면 hover 가 튀지 않도록 메뉴 면의 활성 색을 쓴다 */
  inverse: {
    base: 'border-none bg-transparent text-nav-text',
    interactive: 'enabled:hover:bg-nav-bg-active enabled:hover:text-nav-text-active enabled:active:bg-nav-bg-active'
  }
}

const sizeClass = computed(() => SIZE[props.size] || SIZE.xl)
const variantClass = computed(() => VARIANT[props.variant] || VARIANT.primary)

/* 로딩 중에는 disabled 속성을 쓰지 않는다(disabled: 회색 스타일이 걸리지 않게). 대신 클릭을 여기서 버린다.
   preventDefault 는 type="submit" 버튼이 로딩 중에 폼을 다시 제출하지 않게 하려는 것 */
function onClick(e) {
  if (props.loading) {
    e.preventDefault()
    return
  }
  emit('click', e)
}
</script>
