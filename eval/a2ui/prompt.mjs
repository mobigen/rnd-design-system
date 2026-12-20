// 평가용 에이전트 프롬프트. 시스템 프롬프트는 패키지에 들어가는 생성물(a2ui/catalog/system-prompt.md)을 그대로 쓴다.
// 과제가 쓰는 프롬프트와 평가한 프롬프트가 같아야 평가 결과를 그대로 믿을 수 있기 때문이다.
import { readFileSync } from 'node:fs'

export const SYSTEM_PROMPT = readFileSync(new URL('../../a2ui/catalog/system-prompt.md', import.meta.url), 'utf8')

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
