// @mobigen/rnd-design-system/a2ui/core 타입. 손으로 쓴 선언이다(코드에서 생성하지 않는다).
import type { Catalog, ComponentApi, MessageProcessor, SurfaceModel, FunctionImplementation } from '@a2ui/web_core'
import type { RendererToAgentMessage, AgentToRendererMessage } from '@a2ui/web_core/v1_0'

export declare const RND_CATALOG_ID: string
export declare const RND_CATALOG_META: { title: string; description: string }
export declare const RND_COMPONENT_APIS: ComponentApi[]

/** 렌더러용 rnd 카탈로그. instructions 는 에이전트용 문서(catalog.json)를 만들 때만 준다 */
export declare function createRndCatalog(options?: {
  instructions?: string
  /** openUrl 이 열 수 있는 http, https origin 목록(예: 'https://wiki.example.com'). 없으면 정책에 맞는 모든 주소 */
  allowedUrlOrigins?: string[]
}): Catalog<ComponentApi, FunctionImplementation>

/** openUrl 의 URL 보안 정책 검사. 맞으면 URL, 아니면 'URL_BLOCKED: ...' 오류를 던진다 */
export declare function checkOpenUrl(url: string, options?: { allowedOrigins?: string[] }): URL

export interface A2uiHostOptions {
  /** 렌더러 → 에이전트 메시지(action, error 등)를 받는다. 전송 방식은 호출부가 정한다 */
  send: (message: RendererToAgentMessage) => void
  /** 기본값은 rnd 카탈로그 하나 */
  catalogs?: Catalog<ComponentApi, FunctionImplementation>[]
  onSurfacesChange?: (surfaces: SurfaceModel<ComponentApi>[]) => void
  /** 보내기 전에 v1.0 스키마로 검사한다. 어긋나도 보내고 onInvalidOutbound 로 알린다. 기본 false */
  validateOutbound?: boolean
  onInvalidOutbound?: (message: unknown, issues: string[]) => void
  /** 카탈로그에 없는 컴포넌트가 든 메시지를 처리 단계에서 거절한다. 기본 false(나머지는 그리고 그 자리만 오류 표시) */
  rejectUnknownComponents?: boolean
  /** apply 로 받는 메시지 하나(문자열이면 전체)의 최대 크기(문자 수). 넘으면 RangeError. 기본 1,000,000. 0 이면 검사하지 않는다 */
  maxMessageBytes?: number
  /** 같은 surface(함수 호출 오류는 functionCallId)로 windowMs 안에 보내는 오류 수 상한. 기본 { max: 20, windowMs: 10000 }. false 면 끈다 */
  errorLimit?: { max: number; windowMs: number } | false
  /** 상한을 넘어 보내지 않은 오류를 알린다 */
  onErrorLimit?: (message: RendererToAgentMessage) => void
}

/** 에이전트로 가는 요청의 metadata 에 넣을 값 */
export interface A2uiRendererMetadata {
  a2uiRendererCapabilities: unknown
  /** sendDataModel 이 켜진 surface 가 있을 때만 들어간다 */
  a2uiRendererDataModel?: { version: string; surfaces: Record<string, unknown> }
}

export interface A2uiHost {
  processor: MessageProcessor<ComponentApi>
  surfaces: () => SurfaceModel<ComponentApi>[]
  capabilities: () => unknown
  /** sendDataModel 이 켜진 surface 들의 데이터 모델. 없으면 undefined */
  dataModel: () => { version: string; surfaces: Record<string, unknown> } | undefined
  metadata: () => A2uiRendererMetadata
  /** 메시지 하나, 배열, JSONL 문자열. 오류는 send 로도 나가며 확인용으로 돌려준다 */
  apply: (input: AgentToRendererMessage | AgentToRendererMessage[] | string) => unknown[]
  dispose: () => void
}

export declare function createA2uiHost(options: A2uiHostOptions): A2uiHost
/** 한 줄에 메시지 하나. 빈 줄은 건너뛰고, 잘못된 줄은 줄 번호와 함께 SyntaxError 를 던진다 */
export declare function parseJsonl(text: string): AgentToRendererMessage[]
export declare function validateOutboundMessage(message: unknown): { ok: boolean; issues: string[] }
