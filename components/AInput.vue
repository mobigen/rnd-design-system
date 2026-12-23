<template>
  <div class="flex flex-col gap-1.5 font-sans" :class="$attrs.class" :style="$attrs.style">
    <label v-if="label" :for="inputId" class="text-base font-medium" :class="disabled ? 'text-text-disabled' : 'text-text-primary'">
      {{ label }}
      <!-- 별표는 시각 표시일 뿐이다. 보조기기에는 입력 요소의 required 속성으로 전달된다 -->
      <span v-if="required" aria-hidden="true" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
    </label>
    <div class="relative flex items-center">
      <Search
        v-if="search"
        aria-hidden="true"
        class="absolute text-icon-default pointer-events-none"
        :class="filled ? 'left-3' : 'left-2.5'"
        :size="16"
        :stroke-width="2"
      />
      <input
        ref="inputEl"
        v-bind="inputAttrs()"
        class="w-full border text-text-primary box-border outline-none transition-colors duration-(--duration-fast) disabled:bg-bg-disabled disabled:text-text-disabled disabled:cursor-not-allowed"
        :class="[
          sizeClass,
          filled ? 'rounded-lg' : 'rounded-md',
          filled ? (search ? 'pl-9.5' : 'pl-3') : search ? 'pl-8.5' : 'pl-2.5',
          showClear ? 'pr-9' : filled ? 'pr-3' : 'pr-2.5',
          error
            ? 'bg-bg-surface border-status-danger-text ring-2! ring-status-danger-bg'
            : filled
              ? // 채운 모양은 테두리 없이 회색 면으로 두고, 포커스하면 흰 면과 테두리로 바뀌어 입력 중임을 보인다
                'bg-bg-surface-hover border-transparent hover:bg-bg-surface-hover-strong focus:bg-bg-surface focus:border-focus-ring! focus:ring-2! focus:ring-focus-ring-subtle'
              : 'bg-bg-surface border-border-default focus:border-focus-ring! focus:ring-2! focus:ring-focus-ring-subtle'
        ]"
        :id="inputId"
        :aria-label="ariaLabel || undefined"
        :type="type"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="describedBy()"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required || undefined"
        @input="$emit('update:modelValue', $event.target.value)"
      />
      <button
        v-if="showClear"
        type="button"
        :aria-label="clearLabel"
        class="absolute right-1.5 inline-flex items-center justify-center w-6 h-6 p-0 border-none rounded-sm bg-transparent text-icon-muted cursor-pointer hover:bg-bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
        @click="clear"
      >
        <X aria-hidden="true" :size="14" :stroke-width="2" />
      </button>
    </div>
    <span v-if="error" :id="errorId" class="text-xs text-status-danger-text">{{ error }}</span>
    <span v-else-if="hint" :id="hintId" class="text-xs text-text-tertiary">{{ hint }}</span>
  </div>
</template>

<script setup>
import { ref, computed, useAttrs, useId } from 'vue'
import { Search, X } from '@lucide/vue'

/* name·autocomplete·maxlength 같은 속성이 루트 div 가 아니라 실제 input 에 붙도록 직접 나눠서 건넨다 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  /* label 없이 쓸 때의 접근성 이름 */
  ariaLabel: { type: String, default: '' },
  /* 지정하지 않으면 자동 생성된다 */
  id: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  error: { type: String, default: '' },
  /* 오류가 없을 때 입력 아래에 보이는 도움말 */
  hint: { type: String, default: '' },
  search: { type: Boolean, default: false },
  /* 참이면 값이 있을 때 오른쪽에 지우기 버튼이 생긴다 */
  clearable: { type: Boolean, default: false },
  /* 지우기 버튼의 접근성 이름 */
  clearLabel: { type: String, default: '입력 지우기' },
  /* 참이면 라벨 뒤에 별표를 붙이고 입력 요소에 required 를 건다 */
  required: { type: Boolean, default: false },
  type: { type: String, default: 'text' },
  /* outline 은 테두리, filled 는 회색으로 채운 모양. filled 는 검색창처럼 화면 위쪽에 홀로 놓이는 입력에 쓴다 */
  variant: {
    type: String,
    default: 'outline',
    validator: (v) => ['outline', 'filled'].includes(v)
  },
  /* 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size: {
    type: String,
    default: 'xl',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  }
})

const emit = defineEmits(['update:modelValue', 'clear'])

const SIZE_CLASS = {
  sm: 'h-control-sm text-sm',
  md: 'h-control-md text-sm',
  lg: 'h-control-lg text-base',
  xl: 'h-control-xl text-base'
}
const sizeClass = computed(() => SIZE_CLASS[props.size] || SIZE_CLASS.xl)
const filled = computed(() => props.variant === 'filled')

const attrs = useAttrs()
const autoId = useId()
const inputId = computed(() => props.id || autoId)
const errorId = computed(() => `${inputId.value}-error`)
const hintId = computed(() => `${inputId.value}-hint`)

/* attrs 는 반응형이 아니라서 computed 로 두면 갱신되지 않는다. 렌더링할 때마다 계산한다 */
function inputAttrs() {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
}

/* 호출부가 넘긴 aria-describedby 를 지우지 않고 오류·도움말 id 를 덧붙인다 */
function describedBy() {
  const own = props.error ? errorId.value : props.hint ? hintId.value : ''
  return [attrs['aria-describedby'], own].filter(Boolean).join(' ') || undefined
}

const inputEl = ref(null)

const showClear = computed(() => props.clearable && !!props.modelValue && !props.disabled)

/* 값을 비우고 입력으로 포커스를 돌려 바로 다시 입력할 수 있게 한다 */
function clear() {
  emit('update:modelValue', '')
  emit('clear')
  inputEl.value?.focus()
}

defineExpose({
  focus: () => inputEl.value?.focus(),
  blur: () => inputEl.value?.blur(),
  select: () => inputEl.value?.select()
})
</script>
