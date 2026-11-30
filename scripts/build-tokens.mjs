// tokens/*.json(원본) → styles/tokens.css, styles/theme.css, figma/tokens.json, docs/tokens.md
// 사용: npm run build:tokens   (검사만: npm run check:tokens)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const checkOnly = process.argv.includes('--check')

// 출력 순서. 새 토큰 파일을 추가하면 여기에도 등록한다.
const FILES = [
  'colors',
  'typography',
  'spacing',
  'sizing',
  'radius',
  'border',
  'shadow',
  'grid-breakpoint',
  'iconography',
  'z-index',
  'motion',
  'data-viz',
  'density',
  'data-table'
]
const GENERATED = '/* 자동 생성 파일 — 직접 수정 금지. tokens/*.json 을 고친 뒤 `npm run build:tokens` 실행 */\n'
const NAME_RE = /^[a-z][a-z0-9-]*$/
const REF_RE = /^\{([a-z0-9-]+)\}$/

function fail(message) {
  console.error(`[build-tokens] ${message}`)
  process.exit(1)
}

function readJson(rel) {
  const file = path.join(root, rel)
  if (!fs.existsSync(file)) fail(`파일 없음: ${rel}`)
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (e) {
    fail(`JSON 파싱 실패: ${rel} — ${e.message}`)
  }
}

/* ------------------------------------------------------------ 읽기 · 검증 */

const sets = FILES.map((name) => ({ name, ...readJson(`tokens/${name}.json`) }))
const theme = readJson('tokens/_tailwind.json')

const unregistered = fs
  .readdirSync(path.join(root, 'tokens'))
  .filter((f) => f.endsWith('.json') && !f.startsWith('_') && !FILES.includes(f.replace('.json', '')))
if (unregistered.length) fail(`FILES 목록에 등록되지 않은 토큰 파일: ${unregistered.join(', ')}`)

const base = new Map() // name → { value, file }
for (const set of sets) {
  if (!set.tokens || typeof set.tokens !== 'object') fail(`${set.name}.json: "tokens" 객체가 없음`)
  for (const [name, token] of Object.entries(set.tokens)) {
    if (!NAME_RE.test(name)) fail(`${set.name}.json: 잘못된 토큰 이름 "${name}" (소문자·숫자·하이픈만)`)
    if (typeof token?.value !== 'string' || !token.value.trim()) fail(`${set.name}.json: "${name}" 의 value 가 비어 있음`)
    if (base.has(name)) fail(`토큰 이름 중복: "${name}" (${base.get(name).file}.json, ${set.name}.json)`)
    base.set(name, { value: token.value, file: set.name })
  }
  for (const variant of set.variants ?? []) {
    if (!variant.selector && !variant.media) fail(`${set.name}.json: variant 에 selector 또는 media 가 필요함`)
    for (const [name, token] of Object.entries(variant.tokens ?? {})) {
      if (!set.tokens[name]) fail(`${set.name}.json: variant 가 기본 블록에 없는 토큰 "${name}" 을 재정의함`)
      if (typeof token?.value !== 'string' || !token.value.trim()) fail(`${set.name}.json: variant "${name}" 의 value 가 비어 있음`)
    }
  }
}

const refOf = (value) => value.match(REF_RE)?.[1] ?? null

function checkRef(value, where) {
  const ref = refOf(value)
  if (ref && !base.has(ref)) fail(`${where}: 존재하지 않는 토큰 참조 {${ref}}`)
  if (!ref && /[{}]/.test(value)) fail(`${where}: 참조는 값 전체가 "{토큰이름}" 형태여야 함 — "${value}"`)
}
for (const set of sets) {
  for (const [name, token] of Object.entries(set.tokens)) checkRef(token.value, `${set.name}.json "${name}"`)
  for (const variant of set.variants ?? [])
    for (const [name, token] of Object.entries(variant.tokens ?? {})) checkRef(token.value, `${set.name}.json variant "${name}"`)
}
for (const [alias, target] of Object.entries(theme.aliases ?? {}))
  if (!base.has(target)) fail(`_tailwind.json: alias "${alias}" 가 없는 토큰 "${target}" 을 가리킴`)
for (const [name, value] of Object.entries(theme.extraColors ?? {})) checkRef(value, `_tailwind.json "${name}"`)

function resolve(value, seen = []) {
  const ref = refOf(value)
  if (!ref) return value
  if (seen.includes(ref)) fail(`순환 참조: ${[...seen, ref].join(' → ')}`)
  return resolve(base.get(ref).value, [...seen, ref])
}
for (const [name, { value }] of base) resolve(value, [name])

/* ------------------------------------------------------------ 출력 생성 */

const css = (value) => {
  const ref = refOf(value)
  return ref ? `var(--${ref})` : value
}

function declarations(tokens, indent) {
  const out = []
  let group = null
  for (const [name, token] of Object.entries(tokens)) {
    if (token.group && token.group !== group) {
      if (group !== null) out.push('')
      out.push(`${indent}/* ${token.group} */`)
    }
    group = token.group ?? group
    const note = token.comment ? ` /* ${token.comment} */` : ''
    out.push(`${indent}--${name}: ${css(token.value)};${note}`)
  }
  return out.join('\n')
}

function buildTokensCss() {
  const blocks = []
  for (const set of sets) {
    blocks.push(`/* ===== ${set.name} ===== */`)
    blocks.push(`${set.selector ?? ':root'} {\n${declarations(set.tokens, '  ')}\n}`)
    for (const variant of set.variants ?? []) {
      const selector = variant.selector ?? ':root'
      blocks.push(
        variant.media
          ? `@media ${variant.media} {\n  ${selector} {\n${declarations(variant.tokens, '    ')}\n  }\n}`
          : `${selector} {\n${declarations(variant.tokens, '  ')}\n}`
      )
    }
  }
  return GENERATED + blocks.join('\n') + '\n'
}

function buildThemeCss() {
  const lines = []
  for (const [alias, target] of Object.entries(theme.aliases ?? {})) lines.push(`  --${alias}: var(--${target});`)

  lines.push('', '  /* 타이포 스케일 — text-<단계>-size / -line 에서 생성 */')
  const typography = sets.find((s) => s.name === 'typography').tokens
  for (const name of Object.keys(typography)) {
    const step = name.match(/^(text-[a-z0-9]+)-size$/)?.[1]
    if (!step) continue
    lines.push(`  --${step}: var(--${step}-size);`)
    if (typography[`${step}-line`]) lines.push(`  --${step}--line-height: var(--${step}-line);`)
  }

  // Tailwind 는 @theme 안에 그 이름으로 선언된 변수만 유틸리티로 만든다. 그래서 색상은
  // tokens.css 와 같은 값이 여기에도 한 번 더 나오지만, 둘 다 colors.json 에서 생성되므로 어긋나지 않는다.
  lines.push('', '  /* 색상 — colors.json 전체 */')
  const colors = sets.find((s) => s.name === 'colors').tokens
  for (const [name, token] of Object.entries(colors)) lines.push(`  --${name}: ${css(token.value)};`)

  if (Object.keys(theme.extraColors ?? {}).length) {
    lines.push('', '  /* 색상 — 유틸리티로만 노출하는 추가 항목 (_tailwind.json extraColors) */')
    for (const [name, value] of Object.entries(theme.extraColors)) lines.push(`  --${name}: ${css(value)};`)
  }
  return `${GENERATED}@theme {\n${lines.join('\n')}\n}\n`
}

function typeOf(resolved) {
  if (/^#[0-9a-fA-F]{3,8}$/.test(resolved)) return 'color'
  if (/^-?\d+(\.\d+)?px$/.test(resolved)) return 'dimension'
  if (/^-?\d+(\.\d+)?$/.test(resolved)) return 'number'
  if (/^-?\d+(\.\d+)?m?s$/.test(resolved)) return 'duration'
  return 'string'
}

function buildFigmaJson() {
  const collections = sets.map((set) => ({
    name: set.name,
    variables: Object.entries(set.tokens).map(([name, token]) => {
      const resolved = resolve(token.value)
      const entry = { name, type: typeOf(resolved), value: resolved }
      const alias = refOf(token.value)
      if (alias) entry.alias = alias
      return entry
    }),
    ...(set.variants?.length
      ? {
          variants: set.variants.map((v) => ({
            ...(v.selector ? { selector: v.selector } : {}),
            ...(v.media ? { media: v.media } : {}),
            values: Object.fromEntries(Object.entries(v.tokens).map(([n, t]) => [n, resolve(t.value)]))
          }))
        }
      : {})
  }))
  return JSON.stringify({ $generated: 'npm run build:tokens', collections }, null, 2) + '\n'
}

function buildDocs() {
  const out = [
    '# Token Reference',
    '',
    '> 자동 생성 문서입니다. 직접 수정하지 말고 `tokens/*.json` 을 고친 뒤 `npm run build:tokens` 를 실행하세요.',
    '',
    `전체 ${base.size}개. CSS 에서는 \`var(--이름)\` 으로 사용합니다.`,
    ''
  ]
  const cell = (s) => String(s).replace(/\|/g, '\\|')
  for (const set of sets) {
    out.push(`## ${set.name}`, '', `원본: \`tokens/${set.name}.json\` · ${Object.keys(set.tokens).length}개`, '')
    out.push('| 토큰 | 값 | 실제 값 | 비고 |', '|---|---|---|---|')
    for (const [name, token] of Object.entries(set.tokens)) {
      const ref = refOf(token.value)
      const note = [token.group, token.comment].filter(Boolean).join(' · ')
      out.push(
        `| \`--${name}\` | ${ref ? `→ \`${ref}\`` : `\`${cell(token.value)}\``} | ${ref ? `\`${cell(resolve(token.value))}\`` : ''} | ${cell(note)} |`
      )
    }
    for (const variant of set.variants ?? []) {
      const label = [variant.media && `@media ${variant.media}`, variant.selector].filter(Boolean).join(' ')
      out.push('', `**재정의: \`${label}\`**`, '', '| 토큰 | 값 | 실제 값 |', '|---|---|---|')
      for (const [name, token] of Object.entries(variant.tokens)) {
        const ref = refOf(token.value)
        out.push(
          `| \`--${name}\` | ${ref ? `→ \`${ref}\`` : `\`${cell(token.value)}\``} | ${ref ? `\`${cell(resolve(token.value))}\`` : ''} |`
        )
      }
    }
    out.push('')
  }
  return out.join('\n')
}

/* ------------------------------------------------------------ 쓰기 / 검사 */

const outputs = {
  'styles/tokens.css': buildTokensCss(),
  'styles/theme.css': buildThemeCss(),
  'figma/tokens.json': buildFigmaJson(),
  'docs/tokens.md': buildDocs()
}

let stale = 0
for (const [rel, content] of Object.entries(outputs)) {
  const file = path.join(root, rel)
  const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
  if (checkOnly) {
    if (current !== content) {
      console.error(`[build-tokens] 최신 아님: ${rel}`)
      stale++
    }
    continue
  }
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
  console.log(`[build-tokens] ${rel}`)
}
if (checkOnly) {
  if (stale) fail('생성 파일이 원본과 다릅니다. `npm run build:tokens` 를 실행하세요.')
  console.log(`[build-tokens] 생성 파일 ${Object.keys(outputs).length}개 모두 최신 (토큰 ${base.size}개)`)
}
