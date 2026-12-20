// A2UI 4단계: 시나리오 10개를 Claude API 로 생성해 eval/a2ui/outputs/<run>/ 에 jsonl 로 저장한다.
// 채점은 scripts/eval-a2ui.mjs 가 따로 한다. 생성과 채점을 나눠 같은 출력을 여러 번 채점할 수 있게 했다.
//
// 인증: ANTHROPIC_API_KEY 환경 변수 또는 `ant auth login` 프로필. 키를 코드나 파일에 넣지 않는다.
// SDK 는 저장소 의존성에 넣지 않았다. 평가할 때만 `npm i --no-save @anthropic-ai/sdk` 로 설치한다.
//
// 사용: node scripts/eval-a2ui-generate.mjs [run 이름] [시나리오 id ...]
// 비용 주의: 시나리오마다 카탈로그 전체(약 1만 토큰)를 보낸다. 시스템 프롬프트는 캐시한다.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { scenarios } from '../eval/a2ui/scenarios.mjs'
import { SYSTEM_PROMPT, userMessage, extractJsonl } from '../eval/a2ui/prompt.mjs'

const MODEL = process.env.A2UI_EVAL_MODEL ?? 'claude-opus-5-5'
const [run = `${MODEL}-${new Date().toISOString().slice(0, 10)}`, ...only] = process.argv.slice(2)
const outDir = new URL(`../eval/a2ui/outputs/${run}/`, import.meta.url).pathname

let Anthropic
try {
  Anthropic = (await import('@anthropic-ai/sdk')).default
} catch {
  console.error('@anthropic-ai/sdk 가 없습니다. npm i --no-save @anthropic-ai/sdk 후 다시 실행하세요.')
  process.exit(1)
}
const client = new Anthropic()
mkdirSync(outDir, { recursive: true })

const targets = only.length ? scenarios.filter((s) => only.includes(s.id)) : scenarios
const meta = { model: MODEL, run, startedAt: new Date().toISOString(), results: [] }

for (const scenario of targets) {
  process.stdout.write(`${scenario.id} ... `)
  try {
    const message = await client.beta.messages
      .stream({
        model: MODEL,
        max_tokens: 64000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'high' },
        // 안전 분류기가 거절하면 서버가 다른 모델로 다시 돌린다. 어떤 모델이 답했는지는 meta.json 에 남긴다.
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
        messages: [{ role: 'user', content: userMessage(scenario) }]
      })
      .finalMessage()

    const text = message.content
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('\n')
    const result = { id: scenario.id, stopReason: message.stop_reason, servedBy: message.model, usage: message.usage }
    if (message.stop_reason === 'refusal' || message.stop_reason === 'max_tokens') {
      result.error = `stop_reason=${message.stop_reason}`
    } else {
      writeFileSync(join(outDir, `${scenario.id}.jsonl`), extractJsonl(text))
    }
    writeFileSync(join(outDir, `${scenario.id}.raw.txt`), text)
    meta.results.push(result)
    console.log(result.error ?? 'ok')
  } catch (error) {
    // 인증, 한도, 네트워크 오류는 그 시나리오만 실패로 남기고 다음으로 간다
    const status = error instanceof Anthropic.APIError ? error.status : undefined
    meta.results.push({ id: scenario.id, error: `${status ?? ''} ${error.message}`.trim() })
    console.log(`실패: ${error.message}`)
  }
}

writeFileSync(join(outDir, 'meta.json'), JSON.stringify(meta, null, 2) + '\n')
console.log(`\n저장: ${outDir}\n채점: node scripts/eval-a2ui.mjs eval/a2ui/outputs/${run}`)
