<template>
  <div
    class="demo not-prose my-5 rounded-lg border border-border-default text-base leading-normal"
    :class="[
      bare ? 'overflow-hidden bg-bg-canvas' : 'flex min-h-28 items-center justify-center bg-bg-surface p-8',
      { 'demo-frame': height }
    ]"
    :style="height ? { height } : undefined"
  >
    <ClientOnly>
      <component :is="demo" v-if="demo" />
      <p v-else class="m-0 text-sm text-text-tertiary">"{{ name }}" 예시가 아직 없습니다.</p>
    </ClientOnly>
  </div>
</template>

<script setup>
/**
 * 컴포넌트 문서에 넣는 라이브 예시. demos/<name>.vue 를 브라우저에서만 불러와 그린다.
 * name 에 하위 폴더를 넣을 수 있다(예: patterns/list).
 * bare 는 화면 전체 예시용이다. 가운데 정렬과 안쪽 여백을 빼고 페이지 바탕색을 깐다.
 * height 는 앱 전체 틀(레이아웃) 예시용이다. 예시의 min-h-screen 을 이 높이에 맞춘다(style.css 의 .demo-frame).
 */
import { computed, defineAsyncComponent } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  bare: { type: Boolean, default: false },
  height: { type: String, default: '' }
})

const modules = import.meta.glob('../demos/**/*.vue')
const demo = computed(() => {
  const loader = modules[`../demos/${props.name}.vue`]
  return loader ? defineAsyncComponent(loader) : null
})
</script>
