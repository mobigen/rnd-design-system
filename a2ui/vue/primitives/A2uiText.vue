<script setup>
import { computed } from 'vue'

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
const variant = computed(() => VARIANTS[props.variant] ?? VARIANTS.body)
</script>

<template>
  <component :is="variant.tag" class="font-sans" :class="variant.class">{{ text }}</component>
</template>
