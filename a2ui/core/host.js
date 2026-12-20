import { MessageProcessor } from '@a2ui/web_core'
import { createRndCatalog } from './catalog.js'

// 에이전트 메시지를 받아 surface 상태를 관리하고, 렌더러 → 에이전트 메시지를 한 통로(send)로 내보낸다.
// 프레임워크와 무관하다. Vue 연결은 a2ui/vue/useA2uiHost.js 가 맡는다.
//
// send 로 나가는 메시지:
// - action, callAgentFunction, rendererFunctionResponse: web_core outboundListener 가 v1.0 형식으로 만든다
// - error: 메시지 처리 중 오류와 렌더링 중 오류(surface.onError) 모두 v1.0 error 형식으로 감싼다
export function createA2uiHost({ send, catalogs = [createRndCatalog()], onSurfacesChange = () => {} } = {}) {
  if (typeof send !== 'function') throw new TypeError('createA2uiHost: send 함수가 필요합니다.')

  const subscriptions = []
  // 렌더링 중 오류는 outboundListener 로 오지 않는다. surface 마다 onError 를 구독해 직접 보낸다.
  const surfaceErrorSubs = new Map()

  // 같은 오류가 여러 통로로 온다. 메시지 처리 오류는 outboundListener, surface.onError,
  // processMessagesWithErrors 반환값 세 곳에 모두 나오고, 렌더링 오류는 surface.onError 에만 나온다.
  // 같은 작업 단위(마이크로태스크) 안에서 code, surfaceId, message 가 같으면 한 번만 보낸다.
  const sentErrors = new Set()
  function sendOnce(message) {
    if (!message?.error) return send(message)
    const { code, surfaceId, message: text } = message.error
    const key = `${code}|${surfaceId}|${text}`
    if (sentErrors.has(key)) return
    if (sentErrors.size === 0) queueMicrotask(() => sentErrors.clear())
    sentErrors.add(key)
    send(message)
  }

  const processor = new MessageProcessor(catalogs, undefined, {
    outboundListener: (message) => sendOnce(message),
    unifiedOutbound: true
  })

  const surfaces = () => Array.from(processor.model.surfacesMap.values())

  subscriptions.push(
    processor.onSurfaceCreated((surface) => {
      surfaceErrorSubs.set(
        surface.id,
        surface.onError.subscribe((payload) => sendOnce({ version: '1.0', error: { ...payload, surfaceId: surface.id } }))
      )
      onSurfacesChange(surfaces())
    }),
    processor.onSurfaceDeleted((id) => {
      surfaceErrorSubs.get(id)?.unsubscribe()
      surfaceErrorSubs.delete(id)
      onSurfacesChange(surfaces())
    })
  )

  return {
    processor,
    surfaces,
    // 에이전트가 렌더러에 알릴 capabilities (지원 카탈로그 목록)
    capabilities: () => processor.getRendererCapabilities({ version: '1.0' }),
    // 메시지 하나, 배열, JSONL 문자열을 받는다. 검증 실패는 throw 하지 않는다.
    // 오류는 outboundListener 로 이미 send 되었으므로, 반환값은 호출부 확인용으로만 돌려준다.
    apply(input) {
      const messages = typeof input === 'string' ? parseJsonl(input) : input
      return processor.processMessagesWithErrors(messages)
    },
    dispose() {
      subscriptions.forEach((s) => s.unsubscribe())
      surfaceErrorSubs.forEach((s) => s.unsubscribe())
      surfaceErrorSubs.clear()
      processor.dispose()
    }
  }
}

// 한 줄에 메시지 하나(JSONL). 빈 줄은 건너뛴다. 잘못된 줄은 몇 번째 줄인지 알려 준다.
export function parseJsonl(text) {
  return text
    .split('\n')
    .map((line, index) => ({ line: line.trim(), index }))
    .filter(({ line }) => line)
    .map(({ line, index }) => {
      try {
        return JSON.parse(line)
      } catch (e) {
        throw new SyntaxError(`JSONL ${index + 1}번째 줄을 읽을 수 없습니다: ${e.message}`)
      }
    })
}
