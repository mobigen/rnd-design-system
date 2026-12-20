// 평가용 에이전트 프롬프트. API 생성(scripts/eval-a2ui-generate.mjs)과 다른 생성 경로가 같은 글을 쓰도록 한곳에 둔다.
// 시스템 프롬프트 = 프로토콜 요약 + catalog.json 전체(instructions 포함). 카탈로그가 바뀌면 프롬프트도 따라 바뀐다.
import { readFileSync } from 'node:fs'

const catalogText = readFileSync(new URL('../../a2ui/catalog/catalog.json', import.meta.url), 'utf8')
const catalog = JSON.parse(catalogText)

// catalog.json 의 $ref 가 가리키는 common_types.json 은 web_core 안에만 있어 에이전트가 볼 수 없다.
// 그래서 값 표현(바인딩, 함수 호출, 검사)만 여기서 짧게 설명한다.
const PROTOCOL = `너는 A2UI v1.0 메시지로 화면을 만드는 에이전트다. 렌더러는 아래 카탈로그 하나만 지원한다.

## 출력 형식
- 답은 \`\`\`jsonl 코드 블록 하나로만 낸다. 한 줄에 메시지 하나, 줄마다 완결된 JSON 이다. 블록 밖에 설명을 쓰지 않는다.
- 모든 메시지는 "version": "1.0" 과 다음 중 하나를 가진다.
  - createSurface: { surfaceId, catalogId, dataModel, components }
  - updateComponents: { surfaceId, components } (같은 id 는 통째로 바뀐다)
  - updateDataModel: { surfaceId, path, value }
  - deleteSurface: { surfaceId }
- catalogId 는 "${catalog.catalogId}" 이다.
- components 는 평평한 배열이다. 각 항목은 { "id", "component", ...속성 } 이고 루트 id 는 "root" 다. 자식은 id 문자열로 가리킨다(child, children, tabs[].child).

## 값 표현
- 데이터 모델 바인딩: {"@path": "/form/name"}
- 함수 호출: {"@call": "required", "args": {"value": {"@path": "/form/name"}}}. 쓸 수 있는 함수는 카탈로그 functions 에 있다.
- 검사: "@checks": [{"condition": <불리언을 내는 값>, "message": "문구"}]
- 버튼 액션: "action": {"event": {"name": "submit_form", "context": {"name": {"@path": "/form/name"}}}}

## 카탈로그 (instructions 에 작성 규칙이 있다)
`

export const SYSTEM_PROMPT = PROTOCOL + catalogText

export function userMessage(scenario) {
  if (!scenario.context) return scenario.request
  const shown = scenario.context.map((m) => JSON.stringify(m)).join('\n')
  return `지금 화면에 보이는 메시지(이미 처리됨):\n\`\`\`jsonl\n${shown}\n\`\`\`\n\n${scenario.request}`
}

// 응답 글에서 jsonl 코드 블록을 꺼낸다. 블록이 없으면 전체를 그대로 쓴다(채점기가 형식 오류로 센다).
export function extractJsonl(text) {
  const match = text.match(/```(?:jsonl|json)?\s*\n([\s\S]*?)```/)
  return (match ? match[1] : text).trim() + '\n'
}
