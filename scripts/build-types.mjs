/*
 * 컴포넌트 소스(components/A*.vue)를 읽어 TypeScript 선언 파일 types/index.d.ts 를 만든다.
 *
 *   node scripts/build-types.mjs          생성
 *   node scripts/build-types.mjs --check  생성 결과가 저장된 파일과 같은지 검사 (파일 변경 없음)
 *
 * 자동으로 읽는 것: defineProps 의 이름·타입·필수 여부·기본값 유무·validator 의 허용 값·앞 주석,
 * defineEmits 의 이벤트 이름, 템플릿의 <slot> 과 넘기는 값 이름, defineExpose 의 메서드 이름.
 * 배열 항목 모양이나 이벤트 전달 값처럼 소스만으로 알 수 없는 타입은 scripts/types/overrides.mjs 에 적는다.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse, babelParse } from '@vue/compiler-sfc'
import { OVERRIDES } from './types/overrides.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const COMPONENTS = join(ROOT, 'components')
const SHARED = join(ROOT, 'scripts/types/shared.d.ts')
const OUT = join(ROOT, 'types/index.d.ts')
const CHECK = process.argv.includes('--check')

const RUNTIME_TYPE = {
  String: 'string',
  Number: 'number',
  Boolean: 'boolean',
  Array: 'any[]',
  Object: 'Record<string, any>',
  Date: 'Date',
  Function: '((...args: any[]) => any)'
}

const problems = []

const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase())

/* 스크립트 블록 두 개(<script>, <script setup>)의 최상위 const 중 배열·객체 리터럴을 모은다. validator 가 참조하는 상수를 풀 때 쓴다 */
function collectConsts(programs) {
  const consts = {}
  for (const program of programs) {
    for (const stmt of program.body) {
      if (stmt.type !== 'VariableDeclaration') continue
      for (const d of stmt.declarations) {
        if (d.id.type === 'Identifier' && d.init) consts[d.id.name] = d.init
      }
    }
  }
  return consts
}

const literal = (node) => (node.type === 'StringLiteral' ? `'${node.value}'` : node.type === 'NumericLiteral' ? String(node.value) : null)

/* validator 에서 허용 값 목록을 뽑는다. 못 뽑으면 null */
function allowedValues(fn, consts) {
  const body = fn.body
  const fromArray = (arr) => {
    if (arr?.type !== 'ArrayExpression') return null
    const vals = arr.elements.map(literal)
    return vals.every(Boolean) ? vals : null
  }
  const fromObjectKeys = (obj) => (obj?.type === 'ObjectExpression' ? obj.properties.map((p) => `'${p.key.name ?? p.key.value}'`) : null)
  const one = (expr) => {
    /* ['a', 'b'].includes(v), CONST.includes(v) */
    if (expr.type === 'CallExpression' && expr.callee.type === 'MemberExpression' && expr.callee.property.name === 'includes') {
      const target = expr.callee.object
      return fromArray(target.type === 'Identifier' ? consts[target.name] : target)
    }
    /* v === 'auto' */
    if (expr.type === 'BinaryExpression' && expr.operator === '===') return [literal(expr.right)].filter(Boolean)
    /* v in CONST */
    if (expr.type === 'BinaryExpression' && expr.operator === 'in' && expr.right.type === 'Identifier')
      return fromObjectKeys(consts[expr.right.name])
    /* a || b */
    if (expr.type === 'LogicalExpression' && expr.operator === '||') {
      const l = one(expr.left)
      const r = one(expr.right)
      return l && r ? [...l, ...r] : null
    }
    return null
  }
  return one(body)
}

function commentText(node) {
  const c = node.leadingComments?.at(-1)
  if (!c) return ''
  return c.value
    .split('\n')
    .map((l) => l.replace(/^\s*\*?\s?/, '').trim())
    .filter(Boolean)
    .join(' ')
}

function findCall(program, name) {
  let found = null
  const visit = (node) => {
    if (!node || typeof node !== 'object' || found) return
    if (node.type === 'CallExpression' && node.callee.type === 'Identifier' && node.callee.name === name) {
      found = node
      return
    }
    for (const key of Object.keys(node)) {
      if (key === 'leadingComments' || key === 'trailingComments' || key === 'loc') continue
      const v = node[key]
      if (Array.isArray(v)) v.forEach(visit)
      else if (v && typeof v.type === 'string') visit(v)
    }
  }
  program.body.forEach(visit)
  return found
}

function readProps(call, consts, name) {
  const props = []
  if (!call) return props
  const obj = call.arguments[0]
  if (obj?.type !== 'ObjectExpression') {
    problems.push(`${name}: defineProps 가 객체 형태가 아닙니다`)
    return props
  }
  for (const p of obj.properties) {
    const key = p.key.name ?? p.key.value
    const opts = p.value
    let types = []
    let required = false
    let hasDefault = false
    let allowed = null
    const typeNode = opts.type === 'ObjectExpression' ? opts.properties.find((x) => x.key.name === 'type')?.value : opts
    if (typeNode?.type === 'Identifier') types = [typeNode.name]
    else if (typeNode?.type === 'ArrayExpression') types = typeNode.elements.map((e) => e.name)
    if (opts.type === 'ObjectExpression') {
      for (const x of opts.properties) {
        if (x.key.name === 'required') required = x.value.value === true
        if (x.key.name === 'default') hasDefault = true
        if (x.key.name === 'validator') allowed = allowedValues(x.value, consts)
      }
    }
    let ts = types.map((t) => RUNTIME_TYPE[t] ?? 'any').join(' | ') || 'any'
    if (allowed) ts = allowed.join(' | ')
    /* 기본값이 null 인 값은 비울 수 있다 */
    const nullable =
      opts.type === 'ObjectExpression' && opts.properties.some((x) => x.key.name === 'default' && x.value.type === 'NullLiteral')
    props.push({ key, ts, required, hasDefault, nullable, doc: commentText(p) })
  }
  return props
}

function readEmits(call) {
  const arr = call?.arguments[0]
  return arr?.type === 'ArrayExpression' ? arr.elements.map((e) => e.value) : []
}

function readExpose(call) {
  const obj = call?.arguments[0]
  if (obj?.type !== 'ObjectExpression') return []
  return obj.properties.map((p) => {
    const key = p.key.name
    const fn = p.value
    const params =
      fn.type === 'ArrowFunctionExpression' || fn.type === 'FunctionExpression' ? fn.params.map((x) => `${x.name ?? 'arg'}?: any`) : null
    return { key, sig: params ? `(${params.join(', ')}) => void` : '(...args: any[]) => any' }
  })
}

/* 템플릿의 <slot> 을 모은다. 이름 → 넘기는 값 이름 목록 */
function readSlots(ast) {
  const slots = new Map()
  const visit = (node) => {
    if (node.type === 1 && node.tag === 'slot') {
      let slotName = 'default'
      const keys = new Set()
      let spread = false
      for (const p of node.props) {
        /* Vue 는 슬롯에 넘기는 값의 이름을 camelCase 로 바꾼다 (:label-id → labelId) */
        if (p.type === 6 && p.name === 'name') slotName = p.value.content
        else if (p.type === 6) keys.add(camel(p.name))
        else if (p.type === 7 && p.name === 'bind' && p.arg?.content === 'name') {
          /* :name="`cell-${col.key}`" 같은 동적 이름은 템플릿 리터럴 타입으로 바꾼다 */
          slotName = p.exp.content.trim().replace(/\$\{[^}]*\}/g, '${string}')
        } else if (p.type === 7 && p.name === 'bind') {
          if (p.arg?.content) keys.add(camel(p.arg.content))
          else spread = true
        }
      }
      const prev = slots.get(slotName) ?? { keys: new Set(), spread: false }
      keys.forEach((k) => prev.keys.add(k))
      prev.spread ||= spread
      slots.set(slotName, prev)
    }
    node.children?.forEach(visit)
    if (node.branches) node.branches.forEach(visit)
  }
  if (ast) visit(ast)
  return slots
}

const quoteKey = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : `'${k}'`)
const doc = (text, indent) => (text ? `${indent}/** ${text.replace(/\*\//g, '*\\/')} */\n` : '')

function buildComponent(file) {
  const name = file.replace(/\.vue$/, '')
  const source = readFileSync(join(COMPONENTS, file), 'utf8')
  const { descriptor } = parse(source, { filename: file })
  const setup = descriptor.scriptSetup
  if (!setup) {
    problems.push(`${name}: <script setup> 이 없습니다`)
    return null
  }
  const programs = [setup, descriptor.script]
    .filter(Boolean)
    .map((s) => babelParse(s.content, { sourceType: 'module', attachComment: true }).program)
  const consts = collectConsts(programs)
  const program = programs[0]
  const over = OVERRIDES[name] ?? {}

  const props = readProps(findCall(program, 'defineProps'), consts, name)
  const propType = Object.fromEntries(props.map((p) => [p.key, over.props?.[p.key] ?? p.ts]))
  for (const k of Object.keys(over.props ?? {}))
    if (!(k in propType)) problems.push(`${name}: overrides 의 prop '${k}' 가 컴포넌트에 없습니다`)

  const emits = readEmits(findCall(program, 'defineEmits'))
  for (const k of Object.keys(over.emits ?? {}))
    if (!emits.includes(k)) problems.push(`${name}: overrides 의 이벤트 '${k}' 가 컴포넌트에 없습니다`)

  const slots = readSlots(descriptor.template?.ast)
  const expose = readExpose(findCall(program, 'defineExpose'))

  let out = ''
  const docLine = over.doc ? doc(over.doc, '') : ''

  /* Props */
  out += `${docLine}export interface ${name}Props {\n`
  for (const p of props) {
    let t = propType[p.key]
    if (p.nullable && !/\bnull\b/.test(t)) t = `${t} | null`
    out += doc(p.doc, '  ')
    out += `  ${quoteKey(p.key)}${p.required ? '' : '?'}: ${t}\n`
  }
  if (over.extraProps) out += over.extraProps.replace(/^/gm, '  ') + '\n'
  out += '}\n\n'

  /* Emits */
  out += `export interface ${name}Emits {\n`
  for (const e of emits) {
    let sig = over.emits?.[e]
    if (!sig && e.startsWith('update:')) {
      const target = camel(e.slice(7))
      const t = propType[target]
      const nullable = props.find((p) => p.key === target)?.nullable
      sig = t ? `(value: ${t}${nullable && !/\bnull\b/.test(t) ? ' | null' : ''}) => void` : '(value: any) => void'
    }
    if (!sig) {
      sig = '(...args: any[]) => void'
      problems.push(`${name}: 이벤트 '${e}' 의 전달 값 타입을 overrides 에 적어 주세요`)
    }
    out += `  ${quoteKey(e)}: ${sig}\n`
  }
  out += '}\n\n'

  /* Slots */
  out += `export interface ${name}Slots {\n`
  for (const [slotName, info] of slots) {
    let t = over.slots?.[slotName]
    if (!t) {
      const fields = [...info.keys].map((k) => `${quoteKey(k)}: any`)
      if (info.spread) fields.push('[key: string]: any')
      t = fields.length ? `{ ${fields.join('; ')} }` : 'Record<string, never>'
    }
    if (slotName.startsWith('`')) out += `  [key: ${slotName}]: (props: ${t}) => any\n`
    else out += `  ${quoteKey(slotName)}?: (props: ${t}) => any\n`
  }
  out += '}\n\n'

  /* Exposed */
  out += `export interface ${name}Exposed {\n`
  for (const x of expose) out += `  ${x.key}: ${over.expose?.[x.key] ?? x.sig}\n`
  out += '}\n\n'

  out += `export declare const ${name}: RndComponent<${name}Props, ${name}Emits, ${name}Slots, ${name}Exposed>\n`
  return { name, code: out }
}

const files = readdirSync(COMPONENTS)
  .filter((f) => /^A.*\.vue$/.test(f))
  .sort()
const exported = [...readFileSync(join(COMPONENTS, 'index.js'), 'utf8').matchAll(/as (\w+) \}/g)].map((m) => m[1])

const parts = files.map(buildComponent).filter(Boolean)
for (const name of exported)
  if (!parts.some((p) => p.name === name)) problems.push(`${name}: index.js 에서 내보내지만 선언을 만들지 못했습니다`)
for (const p of parts) if (!exported.includes(p.name)) problems.push(`${p.name}: index.js 에서 내보내지 않습니다`)
for (const name of Object.keys(OVERRIDES))
  if (!parts.some((p) => p.name === name)) problems.push(`overrides 의 '${name}' 컴포넌트가 없습니다`)

const header = `/* 이 파일은 scripts/build-types.mjs 가 만든다. 직접 고치지 말고 컴포넌트나 scripts/types/ 를 고친 뒤 npm run build:types 를 실행한다 */\n`
const shared = readFileSync(SHARED, 'utf8')
const result = `${header}\n${shared.trim()}\n\n${parts
  .filter((p) => exported.includes(p.name))
  .map((p) => p.code.trim())
  .join('\n\n')}\n`

if (problems.length) {
  console.error(problems.map((p) => `  - ${p}`).join('\n'))
  console.error(`타입 생성 중 확인할 항목 ${problems.length}개`)
  process.exitCode = 1
}

if (CHECK) {
  const current = existsSync(OUT) ? readFileSync(OUT, 'utf8') : ''
  if (current !== result) {
    console.error('types/index.d.ts 가 컴포넌트와 다릅니다. npm run build:types 를 실행하세요')
    process.exitCode = 1
  } else if (!problems.length) console.log('types/index.d.ts 최신 상태')
} else {
  mkdirSync(dirname(OUT), { recursive: true })
  writeFileSync(OUT, result)
  console.log(`types/index.d.ts 생성 (컴포넌트 ${parts.length}개)`)
}
