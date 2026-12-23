// tokens/*.json → figma/variables.json
// Figma 변수 등록용 데이터(컬렉션·이름·타입·값·scope)를 만든다. Figma 파일에 올리는 작업은 별도이며 docs/figma.md 를 참고한다.
// 사용: npm run build:figma
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const R = path.join(root, 'tokens') + path.sep
const load = (n) => JSON.parse(fs.readFileSync(R + n + '.json', 'utf8'))
const rows = [] // {t, c, n, y, v, s}
const skipped = []
const ref = (v) => v.match(/^\{([a-z0-9-]+)\}$/)?.[1]
const val = (v, conv = (x) => x) => (ref(v) ? '@' + ref(v) : conv(v))
const px = (v) => parseFloat(v)
const FILL = ['FRAME_FILL', 'SHAPE_FILL']
// colors
for (const [t, tok] of Object.entries(load('colors').tokens)) {
  const prim = t.match(/^color-([a-z]+)-(\d+)$/) // 색상명-단계. 역할 토큰은 이름에 하이픈이 더 있어 걸리지 않는다
  if (prim) {
    rows.push({ t, c: 'Primitives', n: `${prim[1]}/${prim[2]}`, y: 'C', v: tok.value, s: [] })
    continue
  }
  const m = t.match(/^color-(bg|border|text|action|focus|link|icon|status|tone|nav|timeline|cover)-?(.*)$/)
  const [, g, rest] = m
  let s
  if (g === 'bg') s = FILL
  else if (g === 'border') s = ['STROKE_COLOR']
  else if (g === 'text' || g === 'link') s = ['TEXT_FILL']
  else if (g === 'focus') s = ['STROKE_COLOR', 'EFFECT_COLOR']
  else if (g === 'icon') s = ['SHAPE_FILL', 'STROKE_COLOR', 'TEXT_FILL']
  else if (g === 'action')
    s = /-text$/.test(t) ? ['TEXT_FILL'] : /-border$/.test(t) ? ['STROKE_COLOR'] : [...FILL, 'STROKE_COLOR', 'TEXT_FILL']
  else if (g === 'status' || g === 'tone') s = /-bg$/.test(t) ? FILL : ['TEXT_FILL', 'SHAPE_FILL', 'STROKE_COLOR']
  // 주 메뉴 면 토큰은 면, 선, 글자로 나뉜다. 간트 차트 색은 막대와 선을 칠한다
  else if (g === 'nav') s = /-border$/.test(t) ? ['STROKE_COLOR'] : /-text/.test(t) ? ['TEXT_FILL'] : FILL
  else if (g === 'timeline') s = [...FILL, 'STROKE_COLOR']
  else if (g === 'cover') s = FILL
  rows.push({ t, c: 'Color', n: `${g}/${rest || 'default'}`, y: 'C', v: val(tok.value), s })
}
for (const [t, tok] of Object.entries(load('data-viz').tokens)) {
  const rest = t.replace('color-viz-', '')
  rows.push({
    t,
    c: 'Color',
    n: `viz/${rest}`,
    y: 'C',
    v: val(tok.value),
    s: /^\d+$/.test(rest) ? [...FILL, 'STROKE_COLOR'] : [...FILL, 'STROKE_COLOR', 'TEXT_FILL']
  })
}
// typography
const typo = load('typography').tokens
for (const [t, tok] of Object.entries(typo)) {
  if (t === 'font-family-sans') {
    rows.push({ t, c: 'Typography', n: 'font/family-sans', y: 'S', v: 'Pretendard', s: ['FONT_FAMILY'] })
    continue
  }
  if (t === 'font-letter-spacing') {
    rows.push({ t, c: 'Typography', n: 'font/letter-spacing', y: 'F', v: px(tok.value), s: ['LETTER_SPACING'] })
    continue
  }
  const m = t.match(/^text-([a-z0-9]+)-(size|line|weight)$/)
  const [, step, kind] = m
  if (kind === 'size') rows.push({ t, c: 'Typography', n: `text/${step}/size`, y: 'F', v: px(tok.value), s: ['FONT_SIZE'] })
  if (kind === 'weight') rows.push({ t, c: 'Typography', n: `text/${step}/weight`, y: 'F', v: Number(tok.value), s: ['FONT_WEIGHT'] })
  if (kind === 'line')
    rows.push({
      t,
      c: 'Typography',
      n: `text/${step}/line-height`,
      y: 'F',
      v: Math.round(px(typo[`text-${step}-size`].value) * Number(tok.value) * 100) / 100,
      s: ['LINE_HEIGHT']
    })
}
// size-ish
const simple = (file, map) => {
  for (const [t, tok] of Object.entries(load(file).tokens)) {
    const r = map(t, tok)
    if (!r) {
      skipped.push(t)
      continue
    }
    rows.push({ t, c: r.c || 'Size', n: r.n, y: r.y || 'F', v: r.v ?? val(tok.value, px), s: r.s })
  }
}
simple('spacing', (t) => ({ n: 'space/' + t.replace('space-', ''), s: ['GAP'] }))
simple('sizing', (t) =>
  t.startsWith('control-height-')
    ? { n: 'control-height/' + t.slice(15), s: ['WIDTH_HEIGHT'] }
    : t.startsWith('row-')
      ? { n: 'row/' + t.slice(4), s: ['WIDTH_HEIGHT'] }
      : { n: 'layout/' + t, s: ['WIDTH_HEIGHT'] }
)
simple('radius', (t) => ({ n: 'radius/' + t.slice(7), s: ['CORNER_RADIUS'] }))
simple('border', (t) => (t.startsWith('border-width-') ? { n: 'border-width/' + t.slice(13), s: ['STROKE_FLOAT'] } : null))
simple('grid-breakpoint', (t, tok) =>
  t === 'layout-columns'
    ? { n: 'layout/columns', s: [], v: Number(tok.value) }
    : t.startsWith('bp-')
      ? { n: 'breakpoint/' + t.slice(3), s: ['WIDTH_HEIGHT'] }
      : t === 'content-max-width-form'
        ? { n: 'layout/content-max-width-form', s: ['WIDTH_HEIGHT'] }
        : t === 'content-max-width-table'
          ? null
          : { n: 'layout/' + t.slice(7), s: ['GAP'] }
)
simple('iconography', (t) =>
  t.startsWith('icon-size-') ? { n: 'icon-size/' + t.slice(10), s: ['WIDTH_HEIGHT'] } : { n: 'icon/stroke-width', s: ['STROKE_FLOAT'] }
)
simple('z-index', (t, tok) => ({ n: 'z-index/' + t.slice(2), s: [], v: Number(tok.value) }))
simple('motion', (t, tok) =>
  t.startsWith('duration-')
    ? { c: 'Motion', n: 'duration/' + t.slice(9), s: [], v: px(tok.value) }
    : { c: 'Motion', n: 'easing/' + t.slice(7), y: 'S', s: [], v: tok.value }
)
// density (3 modes)
const den = load('density')
const modeName = (sel) => sel.match(/'([a-z]+)'/)[1]
for (const [t, tok] of Object.entries(den.tokens)) {
  const v = { comfortable: val(tok.value, px) }
  for (const variant of den.variants) v[modeName(variant.selector)] = val(variant.tokens[t].value, px)
  rows.push({
    t,
    c: 'Density',
    n: 'density/' + t.slice(8),
    y: 'F',
    v,
    s: t.includes('padding') ? ['GAP'] : t.includes('text') ? ['FONT_SIZE'] : ['WIDTH_HEIGHT']
  })
}
// data-table
for (const [t, tok] of Object.entries(load('data-table').tokens)) {
  const rest = t.slice(6)
  if (rest === 'sticky-header-shadow' || rest === 'empty-border') {
    skipped.push(t)
    continue
  }
  if (rest.startsWith('cell-padding')) {
    rows.push({ t, c: 'Size', n: 'table/' + rest, y: 'F', v: val(tok.value, px), s: ['GAP'] })
    continue
  }
  const s = /bg$/.test(rest) ? FILL : /border$/.test(rest) ? ['STROKE_COLOR'] : /dot/.test(rest) ? ['SHAPE_FILL'] : ['TEXT_FILL']
  rows.push({ t, c: 'Color', n: 'table/' + rest, y: 'C', v: val(tok.value), s })
}
// shadows + text styles
const shadows = Object.entries(load('shadow').tokens)
  .filter(([, t]) => t.value !== 'none')
  .map(([t, tok]) => {
    const [x, y, blur, color] = tok.value.split(' ')
    return { n: 'Elevation/' + t.slice(10), x: px(x), y: px(y), blur: px(blur), color }
  })
const steps = Object.keys(typo)
  .filter((k) => k.endsWith('-size'))
  .map((k) => k.match(/^text-(.+)-size$/)[1])
const text = steps.map((s) => ({
  n: 'Text/' + s,
  size: px(typo[`text-${s}-size`].value),
  line: Number(typo[`text-${s}-line`].value),
  weight: Number(typo[`text-${s}-weight`].value)
}))
const SC = [
  'FRAME_FILL',
  'SHAPE_FILL',
  'STROKE_COLOR',
  'TEXT_FILL',
  'EFFECT_COLOR',
  'GAP',
  'WIDTH_HEIGHT',
  'CORNER_RADIUS',
  'STROKE_FLOAT',
  'FONT_SIZE',
  'FONT_WEIGHT',
  'LINE_HEIGHT',
  'FONT_FAMILY',
  'LETTER_SPACING'
]
// 다크 테마 — Color 컬렉션은 Light / Dark 두 모드. 다크에서 재정의하지 않는 토큰은 라이트 값을 그대로 쓴다.
const dark = {}
for (const file of ['colors', 'data-table']) {
  for (const variant of load(file).variants ?? []) {
    if (!/data-theme='dark'/.test(variant.selector ?? '')) continue
    for (const [t, tok] of Object.entries(variant.tokens)) dark[t] = val(tok.value)
  }
}
for (const r of rows) if (r.c === 'Color') r.v = { Light: r.v, Dark: dark[r.t] ?? r.v }

const compact = rows.map((r) => [r.t, r.c, r.n, r.y, r.v, r.s.map((s) => SC.indexOf(s))])
const out = path.join(root, 'figma', 'variables.json')
fs.writeFileSync(out, JSON.stringify({ SC, rows: compact, shadows, text }) + '\n')
const by = {}
for (const r of rows) by[r.c] = (by[r.c] || 0) + 1
if (new Set(rows.map((r) => r.c + '|' + r.n)).size !== rows.length) throw new Error('Figma 변수 이름 중복')
console.log(
  '[build-figma] figma/variables.json',
  by,
  '변수',
  rows.length,
  '· 스타일',
  shadows.length + text.length,
  '· 제외',
  skipped.join(', ')
)
