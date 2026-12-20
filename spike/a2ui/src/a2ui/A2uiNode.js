import { defineComponent, h, reactive, inject, watch } from 'vue'
import { ASkeleton } from '../../../../components/index.js'
import { useSignal } from './signals.js'
import { registry } from './registry.js'

export const SURFACE_KEY = Symbol('a2ui-surface')

// 같은 surface 에서 같은 오류를 두 번 보내지 않는다
const reported = new WeakMap()
function reportOnce(surface, key, payload) {
  if (!surface) return
  let seen = reported.get(surface)
  if (!seen) reported.set(surface, (seen = new Set()))
  if (seen.has(key)) return
  seen.add(key)
  void surface.dispatchError(payload)
}

// 해석된 노드 하나를 그린다. 노드의 props signal 을 구독하므로, 바인딩 값이 바뀌면 이 노드만 다시 그린다.
export const A2uiNode = defineComponent({
  name: 'A2uiNode',
  props: { node: { type: Object, required: true } },
  setup(props) {
    const surface = inject(SURFACE_KEY, null)
    const resolved = useSignal(() => props.node.props)
    // 탭 선택처럼 데이터 모델에 두지 않는 화면 상태
    const local = reactive({})
    const renderChild = (child) => h(A2uiNode, { node: child, key: child.instanceId })

    // 카탈로그에 없는 타입은 web_core 가 UNKNOWN_COMPONENT_TYPE 으로 surface.onError 에 알린다.
    // 렌더러가 따로 알릴 것은 "카탈로그에는 있는데 Vue 매핑이 없는" 경우뿐이다(카탈로그와 레지스트리 불일치).
    watch(
      () => props.node,
      (node) => {
        if (node.state === 'resolved' && !registry[node.type]) {
          reportOnce(surface, `impl:${node.componentId}`, {
            code: 'CATALOG_ERROR',
            message: `컴포넌트 '${node.componentId}' 의 타입 '${node.type}' 을 그릴 Vue 구현이 없습니다.`
          })
        }
      },
      { immediate: true }
    )

    return () => {
      const node = props.node
      const render = registry[node.type]
      // unknown-type 노드도 isPlaceholder 가 참이므로 대기 상태보다 먼저 확인한다
      if (node.state === 'unknown-type' || (node.state === 'resolved' && !render)) {
        return h('div', { class: 'text-sm text-status-danger-text' }, `지원하지 않는 컴포넌트: ${node.type}`)
      }
      // 아직 도착하지 않은 자식(점진 렌더링)
      if (node.state === 'pending' || node.isPlaceholder) return h(ASkeleton, { class: 'h-control-md w-full' })
      if (!resolved.value) return null
      return h('div', { 'data-a2ui-id': node.id, class: 'contents' }, [render(resolved.value, renderChild, local)])
    }
  }
})
