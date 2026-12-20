import { shallowRef, onScopeDispose, getCurrentScope } from 'vue'
import { createA2uiHost } from '../core/host.js'

// createA2uiHost 를 Vue 에서 쓰기 위한 래퍼. surface 목록을 ref 로 내준다.
// 반환값의 surfaces 는 host 의 surfaces() 함수가 아니라 shallowRef 다.
// send 는 렌더러 → 에이전트 메시지(action, error 등)를 받는 함수다. 전송 방식(SSE, WebSocket, fetch)은 호출부가 정한다.
export function useA2uiHost({ send, catalogs, validateOutbound, onInvalidOutbound, rejectUnknownComponents } = {}) {
  const surfaces = shallowRef([])
  const host = createA2uiHost({
    send,
    catalogs,
    validateOutbound,
    onInvalidOutbound,
    rejectUnknownComponents,
    onSurfacesChange: (list) => (surfaces.value = list)
  })
  if (getCurrentScope()) onScopeDispose(() => host.dispose())
  return { ...host, surfaces }
}
