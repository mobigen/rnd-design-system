import { MessageProcessor, RELAXED_VALIDATION } from '@a2ui/web_core'
import { RendererToAgentMessageSchema } from '@a2ui/web_core/v1_0'
import { createRndCatalog } from './catalog.js'

// 에이전트 메시지를 받아 surface 상태를 관리하고, 렌더러 → 에이전트 메시지를 한 통로(send)로 내보낸다.
// 프레임워크와 무관하다. Vue 연결은 a2ui/vue/useA2uiHost.js 가 맡는다.
//
// send 로 나가는 메시지:
// - action, callAgentFunction, rendererFunctionResponse: web_core outboundListener 가 v1.0 형식으로 만든다
// - error: 메시지 처리 중 오류와 렌더링 중 오류(surface.onError) 모두 v1.0 error 형식으로 감싼다
//
// validateOutbound 를 켜면 보내기 전에 v1.0 renderer → agent 스키마로 검사한다. 개발 중 확인용이다.
// 검사에 실패해도 메시지는 그대로 보낸다. 렌더러가 조용히 버리면 에이전트 쪽에서 원인을 찾기 더 어렵기 때문이다.
//
// rejectUnknownComponents 를 켜면 카탈로그에 없는 컴포넌트가 든 메시지를 처리 단계에서 통째로 거절하고
// VALIDATION_FAILED 를 바로 보낸다. 끄면(기본) 나머지는 그리고 그 자리만 "표시할 수 없는 항목"으로 두며,
// UNKNOWN_COMPONENT_TYPE 은 화면에 그릴 때 나간다. 사용자에게 화면을 먼저 보여 주는 쪽을 기본으로 했다.
// 점진 렌더링(아직 오지 않은 자식 참조)과 고아 컴포넌트는 어느 쪽이든 허용한다.
export function createA2uiHost({
  rejectUnknownComponents = false,
  send,
  catalogs = [createRndCatalog()],
  onSurfacesChange = () => {},
  validateOutbound = false,
  onInvalidOutbound = (message, issues) => console.warn('[a2ui] v1.0 스키마에 맞지 않는 송신 메시지', message, issues)
} = {}) {
  if (typeof send !== 'function') throw new TypeError('createA2uiHost: send 함수가 필요합니다.')

  function deliver(message) {
    if (validateOutbound) {
      const result = validateOutboundMessage(message)
      if (!result.ok) onInvalidOutbound(message, result.issues)
    }
    send(message)
  }

  const subscriptions = []
  // 렌더링 중 오류는 outboundListener 로 오지 않는다. surface 마다 onError 를 구독해 직접 보낸다.
  const surfaceErrorSubs = new Map()

  // 같은 오류가 여러 통로로 온다. 메시지 처리 오류는 outboundListener, surface.onError,
  // processMessagesWithErrors 반환값 세 곳에 모두 나오고, 렌더링 오류는 surface.onError 에만 나온다.
  // 같은 작업 단위(마이크로태스크) 안에서 code, surfaceId, message 가 같으면 한 번만 보낸다.
  //
  // 통로마다 모양이 다르다. outboundListener 의 VALIDATION_FAILED 에는 v1.0 이 요구하는 path 가 없고
  // (details 만 있다), surface.onError 쪽에는 path 가 있다. 그래서 바로 보내지 않고 작업 단위가 끝날 때
  // 같은 오류 중 v1.0 스키마에 맞는 것을 골라 보낸다. 맞는 것이 없으면 처음 온 것을 보낸다.
  // 이 때문에 오류는 action 과 달리 마이크로태스크 하나만큼 늦게 나간다.
  const pendingErrors = new Map()
  function sendOnce(message) {
    if (!message?.error) return deliver(message)
    const { code, surfaceId, message: text } = message.error
    const key = `${code}|${surfaceId}|${text}`
    const current = pendingErrors.get(key)
    if (current && (current.valid || !validateOutboundMessage(message).ok)) return
    if (pendingErrors.size === 0) queueMicrotask(flushErrors)
    pendingErrors.set(key, { message, valid: validateOutboundMessage(message).ok })
  }
  function flushErrors() {
    const list = [...pendingErrors.values()]
    pendingErrors.clear()
    for (const { message } of list) deliver(message)
  }

  const processor = new MessageProcessor(catalogs, undefined, {
    outboundListener: (message) => sendOnce(message),
    unifiedOutbound: true,
    validationConfig: { ...RELAXED_VALIDATION, allowUnknownElements: !rejectUnknownComponents }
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
      const list = Array.isArray(messages) ? messages : [messages]
      // 앞 메시지가 만든 surface 의 데이터를 다음 메시지 변환에 써야 하므로 하나씩 처리한다
      return list.flatMap((message) =>
        processor.processMessagesWithErrors([liftNestedUpdate(message, (id) => processor.model.surfacesMap.get(id))])
      )
    },
    dispose() {
      subscriptions.forEach((s) => s.unsubscribe())
      surfaceErrorSubs.forEach((s) => s.unsubscribe())
      surfaceErrorSubs.clear()
      processor.dispose()
    }
  }
}

// web_core 0.18.0 은 updateDataModel 이 배열, 객체 안쪽(/projects/1/progress)을 고치면 데이터를 제자리에서 바꾼다.
// 상위 경로(/projects)에 묶인 컴포넌트는 이전 값과 새 값이 같은 객체라 바뀌지 않은 것으로 보고 다시 그리지 않는다.
// 그래서 안쪽 경로 수정은 맨 위 경로 값을 복사해 고친 뒤 통째로 바꾸는 메시지로 바꿔 처리한다.
// 값이 없는 수정(삭제), 이스케이프가 든 경로, 아직 없는 surface 나 값은 원래 메시지 그대로 둔다.
function liftNestedUpdate(message, findSurface) {
  const update = message?.updateDataModel
  if (!update || typeof update.path !== 'string' || !('value' in update) || update.path.includes('~')) return message
  const keys = update.path.split('/').filter(Boolean)
  if (keys.length < 2) return message
  const surface = findSurface(update.surfaceId)
  const top = `/${keys[0]}`
  const current = surface?.dataModel.get(top)
  if (current === null || typeof current !== 'object') return message
  const next = structuredClone(current)
  let cursor = next
  for (const key of keys.slice(1, -1)) {
    if (cursor[key] === null || typeof cursor[key] !== 'object') return message
    cursor = cursor[key]
  }
  cursor[keys.at(-1)] = update.value
  return { ...message, updateDataModel: { ...update, path: top, value: next } }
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

// v1.0 renderer → agent 메시지 스키마 검사. issues 는 '경로: 문구' 문자열 배열이다.
export function validateOutboundMessage(message) {
  const result = RendererToAgentMessageSchema.safeParse(message)
  if (result.success) return { ok: true, issues: [] }
  return { ok: false, issues: result.error.issues.map((i) => `${i.path.join('/') || '(root)'}: ${i.message}`) }
}
