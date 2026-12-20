import { reactive, inject, provide } from 'vue'

const SURFACE_STATE_KEY = Symbol('a2ui-surface-state')

// surface 하나에 딸린 렌더러 쪽 화면 상태. 데이터 모델에 두지 않는 값만 담는다.
//
// - touched: 사용자가 만진 입력. @checks 오류는 만진 뒤에만 보여 준다(입력 전부터 빨간 글자가 뜨지 않게).
// - ui: 탭 선택처럼 화면에만 필요한 값.
//
// 부모 컴포넌트가 교체되면 web_core 는 자식 노드를 새로 만든다. 노드 인스턴스에 상태를 두면 초기화되므로
// componentId 와 dataPath(템플릿 반복 위치)를 합친 키로 surface 단위에 둔다.
export function createSurfaceState(surface) {
  return {
    surface,
    touched: reactive(new Set()),
    ui: reactive(new Map())
  }
}

export function stateKey(node) {
  return node.dataPath ? `${node.componentId}@${node.dataPath}` : node.componentId
}

export function provideSurfaceState(state) {
  provide(SURFACE_STATE_KEY, state)
}

export function useSurfaceState() {
  return inject(SURFACE_STATE_KEY, null)
}
