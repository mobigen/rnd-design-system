<script setup>
import { computed, inject } from 'vue'
import { IN_BUTTON } from './keys.js'

// A2UI Text. 글자 크기, 굵기, 색은 디자인 시스템 토큰 유틸리티만 쓴다.
const props = defineProps({
  text: { type: String, default: '' },
  /** title: 화면 제목, heading: 묶음 제목, body: 본문, caption: 보조 설명 */
  variant: { type: String, default: 'body' }
})

const VARIANTS = {
  title: { tag: 'h2', class: 'text-2xl font-semibold text-text-primary' },
  heading: { tag: 'h3', class: 'text-lg font-semibold text-text-primary' },
  body: { tag: 'p', class: 'text-base text-text-primary' },
  caption: { tag: 'p', class: 'text-sm text-text-tertiary' }
}
// 버튼 라벨이면 버튼이 정한 글자색, 크기, 굵기를 그대로 따른다(A2uiButtonLabel)
const inButton = inject(IN_BUTTON, false)
const variant = computed(() => (inButton ? { tag: 'span', class: '' } : (VARIANTS[props.variant] ?? VARIANTS.body)))
</script>

<template>
  <component :is="variant.tag" class="font-sans" :class="variant.class">{{ text }}</component>
</template>
