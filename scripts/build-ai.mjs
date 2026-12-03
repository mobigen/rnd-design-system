/*
 * LLM용 컴포넌트 문서 ai/components/*.md 를 만든다.
 *
 *   node scripts/build-ai.mjs          생성
 *   node scripts/build-ai.mjs --check  생성 결과가 저장된 파일과 같은지 검사 (파일 변경 없음)
 *
 * 합치는 원본
 *   ai-src/components/A*.md   사람이 쓰는 판단 규칙 (분류, 관련, 쓰는 경우, 쓰지 않는 경우, 규칙)
 *   docs/components/A*.md     설명 첫 문단, Code 예시, Notes
 *   types/index.d.ts          props, 이벤트, 슬롯, ref 메서드 타입과 그 안에서 쓰는 Rnd* 타입
 *   BACKLOG.md                컴포넌트 이름이 들어간 개선 목록 행 (알려진 한계)
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'ai-src/components')
const DOCS = join(ROOT, 'docs/components')
const OUT = join(ROOT, 'ai/components')
const CHECK = process.argv.includes('--check')

/* 분류 이름과 순서. ai/choosing.md 의 표 제목과 같게 둔다 */
const CATEGORIES = ['동작 실행', '값 입력', '선택', '이동과 전환', '겹쳐 띄우기', '알림과 상태', '데이터 보여 주기']
const SECTIONS = ['쓰는 경우', '쓰지 않는 경우', '규칙']

const problems = []
const read = (p) => readFileSync(p, 'utf8')
const names = readdirSync(join(ROOT, 'components'))
  .filter((f) => /^A[A-Za-z]+\.vue$/.test(f))
  .map((f) => f.replace('.vue', ''))
  .sort()

/* ai-src: 맨 위 "키: 값" 줄들과 "## 제목" 아래 목록 */
function parseGuide(name) {
  const file = join(SRC, name + '.md')
  if (!existsSync(file)) {
    problems.push(`${name}: ai-src/components/${name}.md 가 없다`)
    return null
  }
  const meta = {}
  const sections = {}
  let current = null
  for (const line of read(file).split('\n')) {
    const h = line.match(/^## (.+)$/)
    if (h) {
      current = h[1].trim()
      if (!SECTIONS.includes(current)) problems.push(`${name}: 알 수 없는 제목 "## ${current}"`)
      sections[current] = []
      continue
    }
    if (current) {
      if (line.startsWith('- ')) sections[current].push(line.slice(2).trim())
      else if (/^\s+\S/.test(line) && sections[current].length) sections[current][sections[current].length - 1] += ' ' + line.trim()
      continue
    }
    const kv = line.match(/^([a-z]+):\s*(.*)$/)
    if (kv) meta[kv[1]] = kv[2].trim()
  }
  if (!CATEGORIES.includes(meta.category))
    problems.push(`${name}: category "${meta.category ?? ''}" 는 ${CATEGORIES.join(', ')} 중 하나여야 한다`)
  for (const s of SECTIONS) if (!sections[s]?.length) problems.push(`${name}: "## ${s}" 항목이 없다`)
  const related = (meta.related ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  for (const r of related) if (!names.includes(r)) problems.push(`${name}: related 의 ${r} 는 없는 컴포넌트다`)
  return { category: meta.category, related, sections }
}

/* docs: 첫 설명 문단, 섹션별 본문 */
function parseDoc(name) {
  const text = read(join(DOCS, name + '.md'))
  const title = text.match(/^# (.+)$/m)?.[1].trim() ?? name
  const intro = text.split('\n## ')[0].split('\n').slice(1).join('\n').trim()
  const section = (h) => {
    const m = text.match(new RegExp(`\\n## ${h}\\n([\\s\\S]*?)(?=\\n## |$)`))
    return m ? m[1].trim() : ''
  }
  return { title, intro, code: section('Code'), notes: section('Notes') }
}

/* types: 컴포넌트의 인터페이스 4개와, 그 안에서 쓰는 Rnd* 타입 */
const dts = read(join(ROOT, 'types/index.d.ts'))
const block = (re) => dts.match(re)?.[0]
function typesOf(name) {
  const parts = []
  for (const kind of ['Props', 'Emits', 'Slots', 'Exposed']) {
    const b = block(new RegExp(`export interface ${name}${kind} \\{[\\s\\S]*?\\n\\}`))
    if (b && !/\{\s*\}$/.test(b)) parts.push(b.replace('export ', ''))
  }
  const body = parts.join('\n\n')
  const shared = []
  const seen = new Set()
  const collect = (src) => {
    for (const [, t] of src.matchAll(/\b(Rnd(?!Component\b)[A-Za-z]+)\b/g)) {
      if (seen.has(t)) continue
      seen.add(t)
      const def = block(new RegExp(`(?:/\\*\\*[^\\n]*\\*/\\n)?export (?:interface ${t} \\{[\\s\\S]*?\\n\\}|type ${t} = [^\\n]+)`))
      if (!def) continue
      shared.push(def.replace('export ', ''))
      collect(def)
    }
  }
  collect(body)
  return [body, ...shared].filter(Boolean).join('\n\n')
}

/* BACKLOG: 첫 열에 컴포넌트 이름이 들어간 행 */
const backlog = read(join(ROOT, 'BACKLOG.md'))
  .split('\n')
  .filter((l) => l.startsWith('| A'))
  .map((l) => l.split('|').map((c) => c.trim()))
const limitsOf = (name) => backlog.filter((c) => new RegExp(`\\b${name}\\b`).test(c[1])).map((c) => c[2])

const list = (items) => items.map((i) => `- ${i}`).join('\n')
const HEADER = '<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->'

const files = {}
const index = []
for (const name of names) {
  const guide = parseGuide(name)
  if (!guide) continue
  const doc = parseDoc(name)
  const limits = limitsOf(name)
  const out = [
    HEADER,
    '',
    `# ${name}`,
    '',
    doc.intro,
    '',
    `- 분류: ${guide.category}`,
    guide.related.length ? `- 관련: ${guide.related.map((r) => `[${r}](${r}.md)`).join(', ')}` : '',
    '',
    ...SECTIONS.flatMap((s) => [`## ${s}`, '', list(guide.sections[s]), '']),
    '## 타입',
    '',
    '```ts',
    typesOf(name),
    '```',
    '',
    doc.code ? ['## 예시', '', doc.code, ''].join('\n') : '',
    doc.notes ? ['## 참고', '', doc.notes, ''].join('\n') : '',
    limits.length ? ['## 알려진 한계', '', list(limits), ''].join('\n') : ''
  ]
    .filter((l, i, a) => !(l === '' && a[i - 1] === ''))
    .join('\n')
    .replace(/\n+$/, '\n')
  files[name + '.md'] = out
  index.push({ name, title: doc.title, category: guide.category, use: guide.sections['쓰는 경우'][0] })
}

files['README.md'] = [
  HEADER,
  '',
  '# 컴포넌트',
  '',
  '컴포넌트마다 파일이 하나다. 쓸 컴포넌트의 파일을 열어 "쓰지 않는 경우" 와 "규칙" 을 먼저 읽는다.',
  '',
  ...CATEGORIES.flatMap((c) => {
    const rows = index.filter((i) => i.category === c)
    if (!rows.length) return []
    return [`## ${c}`, '', '| 컴포넌트 | 대표 상황 |', '| --- | --- |', ...rows.map((r) => `| [${r.name}](${r.name}.md) | ${r.use} |`), '']
  })
].join('\n')

if (problems.length) {
  console.error('[build-ai] 원본을 고쳐야 한다\n' + problems.map((p) => '  - ' + p).join('\n'))
  process.exit(1)
}

if (CHECK) {
  const stale = []
  for (const [f, body] of Object.entries(files)) {
    const p = join(OUT, f)
    if (!existsSync(p) || read(p) !== body) stale.push(f)
  }
  if (existsSync(OUT)) for (const f of readdirSync(OUT)) if (!files[f]) stale.push(f + ' (원본 없음)')
  if (stale.length) {
    console.error('[build-ai] ai/components 가 원본과 다르다. npm run build:ai 를 실행한다\n  ' + stale.join('\n  '))
    process.exit(1)
  }
  console.log(`[build-ai] ai/components 일치 (${names.length}개)`)
} else {
  rmSync(OUT, { recursive: true, force: true })
  mkdirSync(OUT, { recursive: true })
  for (const [f, body] of Object.entries(files)) writeFileSync(join(OUT, f), body)
  console.log(`[build-ai] ai/components 생성 (${names.length}개 + README)`)
}
