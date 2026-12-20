import { defineComponent, h, shallowRef, watch, onBeforeUnmount, provide } from 'vue'
import { NodeResolver, effect, getValue } from '@a2ui/web_core'
import { A2uiNode, SURFACE_KEY } from './A2uiNode.js'

// surface 하나를 그린다. NodeResolver 가 컴포넌트 평면 목록을 트리로 풀고,
// 루트 노드가 바뀔 때(루트 도착, 교체)만 다시 그린다.
export const A2uiSurface = defineComponent({
  name: 'A2uiSurface',
  props: { surface: { type: Object, required: true } },
  setup(props) {
    const root = shallowRef()
    let cleanup
    // 자식 노드가 오류를 보고할 때 쓸 surface. 화면에서는 surface 마다 key 를 주므로 props.surface 는 바뀌지 않는다.
    provide(SURFACE_KEY, props.surface)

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

    return () => (root.value ? h(A2uiNode, { node: root.value, key: root.value.instanceId }) : null)
  }
})
