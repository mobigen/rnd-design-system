/*
 * LLM용 화면 예시 문서 ai/patterns/*.md 를 만든다.
 *
 *   node scripts/build-ai-patterns.mjs          생성
 *   node scripts/build-ai-patterns.mjs --check  생성 결과가 저장된 파일과 같은지 검사 (파일 변경 없음)
 *
 * 합치는 원본
 *   ai-src/patterns/<이름>.md                         사람이 쓰는 안내 (쓰는 경우, 화면 구성, 규칙, 흔한 실수)
 *   docs/.vitepress/theme/demos/patterns/<이름>.vue   문서 사이트에서 실제로 그려 보는 예시 코드
 *
 * 코드를 문서 사이트 데모에서 가져오는 이유: 예시 코드가 실제로 동작하는지 사이트에서 늘 확인되게 하기 위해서다.
 * 문서에만 적어 두면 컴포넌트가 바뀌어도 아무도 모르게 틀린 예시가 남는다.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'ai-src/patterns')
const DEMOS = join(ROOT, 'docs/.vitepress/theme/demos/patterns')
const OUT = join(ROOT, 'ai/patterns')
const CHECK = process.argv.includes('--check')

const SECTIONS = ['쓰는 경우', '화면 구성', '규칙', '흔한 실수']
// 과제 프로젝트에 그대로 옮겨도 동작하도록 import 할 수 있는 곳을 제한한다
const ALLOWED_IMPORTS = ['vue', '@lucide/vue', '@mobigen/rnd-design-system']
const HEADER = '<!-- 생성 파일: npm run build:ai. 원본은 ai-src/patterns, docs/.vitepress/theme/demos/patterns -->'

const problems = []
const read = (p) => readFileSync(p, 'utf8')
const keys = existsSync(SRC)
  ? readdirSync(SRC)
      .filter((f) => f.endsWith('.md'))
      .map((f) => f.slice(0, -3))
      .sort()
  : []
const demoKeys = existsSync(DEMOS)
  ? readdirSync(DEMOS)
      .filter((f) => f.endsWith('.vue'))
      .map((f) => f.slice(0, -4))
  : []
for (const k of demoKeys) if (!keys.includes(k)) problems.push(`${k}: ai-src/patterns/${k}.md 가 없다`)

function parse(key) {
  const meta = {}
  const body = {}
  let current = null
  for (const line of read(join(SRC, key + '.md')).split('\n')) {
    const h = line.match(/^## (.+)$/)
    if (h) {
      current = h[1].trim()
      if (!SECTIONS.includes(current)) problems.push(`${key}: 알 수 없는 제목 "## ${current}"`)
      body[current] = []
      continue
    }
    if (current) body[current].push(line)
    else {
      const kv = line.match(/^([a-z]+):\s*(.*)$/)
      if (kv) meta[kv[1]] = kv[2].trim()
    }
  }
  if (!meta.title) problems.push(`${key}: title 이 없다`)
  if (!meta.summary) problems.push(`${key}: summary 가 없다`)
  for (const s of SECTIONS) if (!body[s]?.some((l) => l.trim())) problems.push(`${key}: "## ${s}" 내용이 없다`)
  return { meta, body }
}

const files = {}
const index = []
for (const key of keys) {
  const { meta, body } = parse(key)
  const demo = join(DEMOS, key + '.vue')
  if (!existsSync(demo)) {
    problems.push(`${key}: docs/.vitepress/theme/demos/patterns/${key}.vue 가 없다`)
    continue
  }
  const code = read(demo).replace(/\n+$/, '')
  for (const m of code.matchAll(/from '([^']+)'/g)) {
    if (!ALLOWED_IMPORTS.includes(m[1])) problems.push(`${key}.vue: '${m[1]}' 는 import 할 수 없다 (${ALLOWED_IMPORTS.join(', ')} 만)`)
  }
  files[key + '.md'] = [
    HEADER,
    '',
    `# ${meta.title}`,
    '',
    `${meta.summary}의 기준 예시다. 새 화면은 이 구성과 코드에서 시작하고, 데이터와 문구만 바꾼다.`,
    '',
    ...SECTIONS.flatMap((s) => [`## ${s}`, '', ...body[s].join('\n').trim().split('\n'), '']),
    '## 코드',
    '',
    '예시 데이터는 서버에서 받은 값으로 바꾼다. 문서 사이트의 같은 이름 페이지(`/patterns/' +
      key +
      '`)에서 실제로 그려진 모습을 볼 수 있다.',
    '',
    '```vue',
    code,
    '```',
    ''
  ].join('\n')
  index.push({ key, ...meta })
}

files['README.md'] = [
  HEADER,
  '',
  '# 화면 예시',
  '',
  '화면 유형별 기준 예시다. 페이지를 새로 만들 때 가장 가까운 예시를 먼저 읽고, 그 구성과 코드에서 시작한다. 컴포넌트 하나의 사용법은 `../components/` 에 있다.',
  '',
  '| 예시 | 쓰는 화면 |',
  '| --- | --- |',
  ...index.map((i) => `| [${i.title}](${i.key}.md) | ${i.summary} |`),
  '',
  '맞는 예시가 없으면 가장 가까운 예시의 페이지 헤더와 영역 구성을 따르고, 나머지는 `../choosing.md` 로 고른다.',
  ''
].join('\n')

if (problems.length) {
  console.error('[build-ai-patterns] 원본을 고쳐야 한다\n' + problems.map((p) => '  - ' + p).join('\n'))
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
    console.error('[build-ai-patterns] ai/patterns 가 원본과 다르다. npm run build:ai 를 실행한다\n  ' + stale.join('\n  '))
    process.exit(1)
  }
  console.log(`[build-ai-patterns] ai/patterns 일치 (${keys.length}개)`)
} else {
  rmSync(OUT, { recursive: true, force: true })
  mkdirSync(OUT, { recursive: true })
  for (const [f, body] of Object.entries(files)) writeFileSync(join(OUT, f), body)
  console.log(`[build-ai-patterns] ai/patterns 생성 (${keys.length}개 + README)`)
}
