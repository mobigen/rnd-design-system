import { A2uiExpressionError, createFunctionImplementation } from '@a2ui/web_core'
import { OpenUrlApi } from '@a2ui/web_core/catalogs/basic/v1'

// web_core 0.18.0 의 openUrl 은 상대 경로를 현재 페이지 주소 기준으로 풀고, 공백이나 userinfo 가 든 주소도 연다.
// v1.0 Basic Catalog 가이드의 URL 보안 정책(상대 경로 차단, 스킴 허용 목록, 공백, 역슬래시, userinfo 거절)을
// 지키도록 직접 구현한다. LLM 이 만든 주소를 그대로 여는 기능이라, 막을 수 있는 것은 여는 쪽에서 막는다.
//
// allowedOrigins 를 주면 http, https 주소는 그 origin(예: 'https://wiki.example.com')만 연다.
// 주지 않으면 정책에 맞는 모든 http, https 주소를 연다.

const SCHEMES = new Set(['https:', 'http:', 'mailto:', 'tel:'])

// 차단 사유를 담은 오류. 주소 전체 대신 스킴과 호스트만 남긴다(경로, 쿼리에 개인정보가 있을 수 있다)
function blocked(raw, reason) {
  return new A2uiExpressionError(`URL_BLOCKED: ${reason} (${redact(raw)})`, 'openUrl')
}

function redact(raw) {
  try {
    const url = new URL(raw)
    return url.protocol === 'http:' || url.protocol === 'https:' ? `${url.protocol}//${url.host}/…` : `${url.protocol}…`
  } catch {
    return '…'
  }
}

// 정책에 맞으면 URL 객체를, 아니면 차단 오류를 던진다. 테스트와 서버 검사에서도 쓰도록 따로 내보낸다
export function checkOpenUrl(raw, { allowedOrigins } = {}) {
  if (typeof raw !== 'string' || raw.length === 0) throw blocked(String(raw), '주소가 비어 있음')
  // 다듬지 않고 거절한다. 다듬어서 열면 사용자가 본 주소와 실제로 열리는 주소가 달라질 수 있다
  if (/[\s\p{Cc}\p{Cf}\\]/u.test(raw)) throw blocked(raw, '공백, 제어 문자, 역슬래시가 들어 있음')
  if (raw.startsWith('//')) throw blocked(raw, '프로토콜 상대 주소')
  if (!/^[a-z][a-z0-9+.-]*:/i.test(raw)) throw blocked(raw, '스킴이 없는 상대 주소')

  let url
  try {
    url = new URL(raw)
  } catch {
    throw blocked(raw, '주소 형식이 잘못됨')
  }
  if (!SCHEMES.has(url.protocol)) throw blocked(raw, `허용하지 않는 스킴 ${url.protocol}`)
  if (url.protocol === 'http:' || url.protocol === 'https:') {
    if (!/^https?:\/\//i.test(raw) || !url.hostname) throw blocked(raw, '호스트가 없음')
    if (url.username || url.password) throw blocked(raw, '주소에 사용자 정보가 들어 있음')
    if (allowedOrigins && !allowedOrigins.includes(url.origin)) throw blocked(raw, '허용 목록에 없는 주소')
  }
  return url
}

export function createOpenUrlImplementation({ allowedOrigins } = {}) {
  return createFunctionImplementation(OpenUrlApi, (args) => {
    const url = checkOpenUrl(args.url, { allowedOrigins })
    if (typeof window === 'undefined' || typeof window.open !== 'function') return
    window.open(url.href, '_blank', 'noopener,noreferrer')
  })
}
