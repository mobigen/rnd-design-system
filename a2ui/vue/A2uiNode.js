import { defineComponent, h, watch } from 'vue'
import { ASkeleton } from '../../components/index.js'
import { useSignal } from './signals.js'
import { registry } from './registry.js'
import { useSurfaceState, stateKey } from './surfaceState.js'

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
    const state = useSurfaceState()
    const resolved = useSignal(() => props.node.props)
    const renderChild = (child) => h(A2uiNode, { node: child, key: child.instanceId })

    // 카탈로그에 없는 타입은 web_core 가 UNKNOWN_COMPONENT_TYPE 으로 surface.onError 에 알린다.
    // 렌더러가 따로 알릴 것은 "카탈로그에는 있는데 Vue 구현이 없는" 경우뿐이다(카탈로그와 레지스트리 불일치).
    watch(
      () => props.node,
      (node) => {
        if (node.state === 'resolved' && !registry[node.type]) {
          reportOnce(state?.surface, `impl:${node.componentId}`, {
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
        return h('div', { class: 'text-sm text-status-danger-text', role: 'note' }, `표시할 수 없는 항목입니다 (${node.type})`)
      }
      // 아직 도착하지 않은 자식(점진 렌더링). 대기 중 노드의 type 은 'Placeholder' 라 실제 종류를 알 수 없다.
      // 그래서 종류별 크기 대신 입력 칸 높이 한 가지로 그린다. ASkeleton 은 보조기기에 감춰지므로
      // 감싸는 영역에 aria-busy 와 숨김 문구를 둔다(ai/components/ASkeleton.md 규칙).
      if (node.state === 'pending' || node.isPlaceholder) {
        return h('div', { 'aria-busy': 'true', 'data-a2ui-pending': node.componentId }, [
          h(ASkeleton, { variant: 'rect', width: '100%', height: 'var(--control-height-md)' }),
          h('span', { class: 'sr-only' }, '불러오는 중')
        ])
      }
      if (!resolved.value) return null
      const vnode = render(resolved.value, { renderChild, key: stateKey(node), state, node })
      // weight 는 Row, Column 안에서 남는 공간을 나누는 비율이다(기본 카탈로그 공통 속성, CSS flex-grow 와 같다).
      // 간격이나 색이 아닌 배치 비율이라 토큰이 없어 인라인 style 로 준다.
      const weight = resolved.value.weight
      return typeof weight === 'number' && weight > 0
        ? h('div', { class: 'min-w-0', style: { flexGrow: weight, flexBasis: 0 } }, [vnode])
        : vnode
    }
  }
})
