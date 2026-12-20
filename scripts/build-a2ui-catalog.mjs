/*
 * 에이전트에 줄 A2UI 카탈로그 문서 a2ui/catalog/catalog.json 을 만든다.
 *
 *   node scripts/build-a2ui-catalog.mjs          생성
 *   node scripts/build-a2ui-catalog.mjs --check  생성 결과가 저장된 파일과 같은지 검사 (파일 변경 없음)
 *
 * 합치는 원본
 *   a2ui/core/catalog.js           컴포넌트 스키마(zod), 카탈로그 ID, 머리 정보
 *   a2ui/catalog/instructions.md   에이전트 LLM 이 지킬 작성 규칙 (catalog.json 의 instructions)
 *
 * 생성한 문서는 web_core Catalog.fromJson 으로 다시 읽어 같은 문서가 나오는지 확인한다.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { Catalog } from '@a2ui/web_core'
import { createRndCatalog } from '../a2ui/core/catalog.js'

const CHECK = process.argv.includes('--check')
const root = fileURLToPath(new URL('..', import.meta.url))
const OUT = `${root}a2ui/catalog/catalog.json`
const INSTRUCTIONS = `${root}a2ui/catalog/instructions.md`

const instructions = readFileSync(INSTRUCTIONS, 'utf8').trim()
const doc = createRndCatalog({ instructions }).toJson()

// fromJson 으로 다시 읽어도 같은 문서가 나와야 에이전트 쪽(다른 언어 구현 포함)이 같은 카탈로그로 이해한다
const roundTrip = Catalog.fromJson(JSON.parse(JSON.stringify(doc))).toJson()
if (JSON.stringify(roundTrip) !== JSON.stringify(doc)) {
  console.error('catalog.json 을 Catalog.fromJson 으로 다시 읽은 결과가 다릅니다.')
  process.exit(1)
}

const text = `${JSON.stringify(doc, null, 2)}\n`

if (CHECK) {
  const saved = existsSync(OUT) ? readFileSync(OUT, 'utf8') : ''
  if (saved !== text) {
    console.error('a2ui/catalog/catalog.json 이 원본과 다릅니다. npm run build:a2ui 를 실행하세요.')
    process.exit(1)
  }
  console.log(`A2UI 카탈로그: 최신 (컴포넌트 ${Object.keys(doc.components).length}종, 함수 ${Object.keys(doc.functions).length}종)`)
} else {
  writeFileSync(OUT, text)
  console.log(`a2ui/catalog/catalog.json 생성 (컴포넌트 ${Object.keys(doc.components).length}종)`)
}
