/*
 * 에이전트에 줄 A2UI 문서 두 개를 만든다.
 *   a2ui/catalog/catalog.json       카탈로그 문서(작성 규칙 포함)
 *   a2ui/catalog/system-prompt.md   에이전트 시스템 프롬프트 = 메시지 형식 요약 + catalog.json 전체
 *
 *   node scripts/build-a2ui-catalog.mjs          생성
 *   node scripts/build-a2ui-catalog.mjs --check  생성 결과가 저장된 파일과 같은지 검사 (파일 변경 없음)
 *
 * 합치는 원본
 *   a2ui/core/catalog.js           컴포넌트 스키마(zod), 카탈로그 ID, 머리 정보
 *   a2ui/catalog/instructions.md   에이전트 LLM 이 지킬 작성 규칙 (catalog.json 의 instructions)
 *   a2ui/catalog/protocol.md       메시지 형식과 값 표현 요약. {{catalogId}} 는 카탈로그 ID 로 바뀐다
 *   a2ui/catalog/examples.js       작성 예시. 시스템 프롬프트 끝에 jsonl 블록으로 붙는다
 *
 * protocol.md 가 따로 있는 이유: catalog.json 의 $ref 가 가리키는 공통 타입 문서(common_types.json)는
 * web_core 안에만 있어 에이전트가 볼 수 없다. 4단계 평가는 이 요약을 함께 넣어 진행했다.
 *
 * 생성한 문서는 web_core Catalog.fromJson 으로 다시 읽어 같은 문서가 나오는지 확인한다.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { Catalog } from '@a2ui/web_core'
import { createRndCatalog } from '../a2ui/core/catalog.js'
import { examples } from '../a2ui/catalog/examples.js'

const CHECK = process.argv.includes('--check')
const root = fileURLToPath(new URL('..', import.meta.url))
const OUT = `${root}a2ui/catalog/catalog.json`
const INSTRUCTIONS = `${root}a2ui/catalog/instructions.md`
const PROTOCOL = `${root}a2ui/catalog/protocol.md`
const PROMPT_OUT = `${root}a2ui/catalog/system-prompt.md`

const instructions = readFileSync(INSTRUCTIONS, 'utf8').trim()
const doc = createRndCatalog({ instructions }).toJson()

// fromJson 으로 다시 읽어도 같은 문서가 나와야 에이전트 쪽(다른 언어 구현 포함)이 같은 카탈로그로 이해한다
const roundTrip = Catalog.fromJson(JSON.parse(JSON.stringify(doc))).toJson()
if (JSON.stringify(roundTrip) !== JSON.stringify(doc)) {
  console.error('catalog.json 을 Catalog.fromJson 으로 다시 읽은 결과가 다릅니다.')
  process.exit(1)
}

const text = `${JSON.stringify(doc, null, 2)}\n`
// 예시는 형식 규칙만으로 전하기 어려운 것(화면 구성, 액션 context, 이어지는 수정)을 보여 준다
const exampleText = [
  '\n## 작성 예시\n',
  '아래는 요청과 그에 맞는 답이다. 형식과 규칙을 보여 주려는 것이며, 내용을 그대로 옮기지 않는다.\n',
  ...examples.map((example, i) =>
    [
      `\n### 예시 ${i + 1}. ${example.title}\n`,
      ...example.turns.map(
        (turn) => `\n요청: ${turn.input}\n\n\`\`\`jsonl\n${turn.output.map((m) => JSON.stringify(m)).join('\n')}\n\`\`\`\n`
      )
    ].join('')
  )
].join('')
const prompt = readFileSync(PROTOCOL, 'utf8').replaceAll('{{catalogId}}', doc.catalogId) + text + exampleText

if (CHECK) {
  for (const [file, expected] of [
    [OUT, text],
    [PROMPT_OUT, prompt]
  ]) {
    const saved = existsSync(file) ? readFileSync(file, 'utf8') : ''
    if (saved !== expected) {
      console.error(`${file.slice(root.length)} 이 원본과 다릅니다. npm run build:a2ui 를 실행하세요.`)
      process.exit(1)
    }
  }
  console.log(`A2UI 카탈로그: 최신 (컴포넌트 ${Object.keys(doc.components).length}종, 함수 ${Object.keys(doc.functions).length}종)`)
} else {
  writeFileSync(OUT, text)
  writeFileSync(PROMPT_OUT, prompt)
  console.log(`a2ui/catalog/catalog.json, system-prompt.md 생성 (컴포넌트 ${Object.keys(doc.components).length}종)`)
}
