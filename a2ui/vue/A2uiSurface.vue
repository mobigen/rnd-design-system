<script setup>
import { shallowRef, watch, onBeforeUnmount } from 'vue'
import { NodeResolver, effect, getValue } from '@a2ui/web_core'
import { A2uiNode } from './A2uiNode.js'
import { createSurfaceState, provideSurfaceState } from './surfaceState.js'

// surface 하나를 그린다. NodeResolver 가 컴포넌트 평면 목록을 노드 트리로 풀고,
// 루트 노드가 바뀔 때(루트 도착, 교체)만 다시 그린다. 그 아래는 노드마다 따로 갱신된다.
// surface 가 바뀌면 화면 상태도 새로 만들어야 하므로, 호출부는 surface.id 를 key 로 준다.
const props = defineProps({
  surface: { type: Object, required: true }
})

provideSurfaceState(createSurfaceState(props.surface))

const root = shallowRef()
let cleanup

watch(
  () => props.surface,
  (surface) => {
    cleanup?.()
    const resolver = new NodeResolver(surface, surface.defaultCatalog)
    const stop = effect(() => {
      root.value = getValue(resolver.rootNode)
    })
    cleanup = () => {
      stop()
      resolver.dispose()
    }
  },
  { immediate: true }
)
onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div class="font-sans" :data-a2ui-surface="surface.id">
    <A2uiNode v-if="root" :key="root.instanceId" :node="root" />
  </div>
</template>
