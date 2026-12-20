// A2UI 4단계 LLM 출력 채점기. eval/a2ui/outputs/<run>/<시나리오 id>.jsonl 을 읽어 네 가지를 본다.
//
// 1. 형식: 줄마다 JSON 으로 읽히는가
// 2. 스키마: 메시지마다 v1.0 AgentToRendererMessageSchema 를 통과하는가
// 3. 처리와 렌더: 호스트(rejectUnknownComponents 켬)가 오류 없이 받고, 트리를 끝까지 해석했을 때
//    카탈로그 밖 타입과 비어 있는 자식 참조(Placeholder)가 없는가
// 4. 규칙: a2ui/catalog/instructions.md 의 규칙 중 기계로 셀 수 있는 것, 시나리오별 기대 조건
//
// 사람 평가는 여기서 하지 않는다. 결과 파일에 사람이 적을 칸만 남긴다.
// 사용: node scripts/eval-a2ui.mjs eval/a2ui/outputs/<run>
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, basename } from 'node:path'
import { pathToFileURL } from 'node:url'
import { NodeResolver, getValue } from '@a2ui/web_core'
import { AgentToRendererMessageSchema } from '@a2ui/web_core/v1_0'
import { createA2uiHost } from '../a2ui/core/host.js'
import { RND_COMPONENT_APIS } from '../a2ui/core/catalog.js'
import { scenarios } from '../eval/a2ui/scenarios.mjs'

const CATALOG_TYPES = new Set(RND_COMPONENT_APIS.map((a) => a.name))
const INPUT_TYPES = new Set(['TextField', 'CheckBox', 'Switch', 'ChoicePicker', 'DateTimeInput', 'Slider'])
const tick = () => new Promise((r) => setTimeout(r, 0))
const isPath = (v) => v && typeof v === 'object' && typeof v['@path'] === 'string'

// 값 안의 모든 @path 와 @call 이름을 모은다
function walk(value, visit) {
  if (Array.isArray(value)) return value.forEach((v) => walk(v, visit))
  if (value && typeof value === 'object') {
    visit(value)
    Object.values(value).forEach((v) => walk(v, visit))
  }
}
function hasNull(value) {
  if (value === null) return true
  if (Array.isArray(value)) return value.some(hasNull)
  if (value && typeof value === 'object') return Object.values(value).some(hasNull)
  return false
}
function pathExists(model, path) {
  let cur = model
  for (const key of path.split('/').filter(Boolean)) {
    if (cur == null || typeof cur !== 'object' || !(key in cur)) return false
    cur = cur[key]
  }
  return true
}
function childIds(c) {
  const ids = []
  if (typeof c.child === 'string') ids.push(c.child)
  if (Array.isArray(c.children)) ids.push(...c.children.filter((x) => typeof x === 'string'))
  if (c.children?.componentId) ids.push(c.children.componentId)
  if (Array.isArray(c.tabs)) ids.push(...c.tabs.map((t) => t.child).filter(Boolean))
  if (typeof c.trigger === 'string') ids.push(c.trigger)
  if (typeof c.content === 'string') ids.push(c.content)
  return ids
}

// 메시지 목록을 surface 별 최종 상태(컴포넌트 Map, 데이터 모델)로 접는다
export function fold(messages) {
  const surfaces = new Map()
  for (const m of messages) {
    if (m.createSurface) {
      const s = m.createSurface
      surfaces.set(s.surfaceId, {
        components: new Map((s.components ?? []).map((c) => [c.id, c])),
        dataModel: structuredClone(s.dataModel ?? {})
      })
    } else if (m.updateComponents) {
      const s = surfaces.get(m.updateComponents.surfaceId) ?? { components: new Map(), dataModel: {} }
      for (const c of m.updateComponents.components ?? []) s.components.set(c.id, c)
      surfaces.set(m.updateComponents.surfaceId, s)
    } else if (m.updateDataModel) {
      const s = surfaces.get(m.updateDataModel.surfaceId)
      const keys = (m.updateDataModel.path ?? '/').split('/').filter(Boolean)
      if (!s) continue
      if (!keys.length) s.dataModel = m.updateDataModel.value
      else {
        let cur = s.dataModel
        keys.slice(0, -1).forEach((k) => (cur = cur[k] ??= {}))
        cur[keys.at(-1)] = m.updateDataModel.value
      }
    }
  }
  return surfaces
}

// instructions.md 규칙 중 기계로 셀 수 있는 것. 위반마다 문자열 하나.
export function ruleViolations(surface, outputMessages, isUpdate) {
  const v = []
  const comps = surface.components
  const byType = (t) => [...comps.values()].filter((c) => c.component === t)
  const root = comps.get('root')

  if (!root) v.push('R1 root 컴포넌트가 없다')
  else if (root.component !== 'Column') v.push(`R1 root 가 Column 이 아니다 (${root.component})`)

  // 제목 Text 는 root 의 첫 자식이거나, 첫 자식 Row 안에 있어야 한다. 앞에 Alert 가 오는 것은 허용한다.
  if (root) {
    const first = childIds(root)
      .map((id) => comps.get(id))
      .filter((c) => c && c.component !== 'Alert')[0]
    const titleHere = (c) => c?.component === 'Text' && c.variant === 'title'
    const ok = titleHere(first) || (first?.component === 'Row' && childIds(first).some((id) => titleHere(comps.get(id))))
    if (!ok) v.push('R2 화면 맨 위에 제목 Text(variant: title)가 없다')
  }

  for (const card of byType('Card')) if (!card.title) v.push(`R3 Card ${card.id} 에 title 이 없다`)

  const primaries = byType('Button').filter((b) => b.variant === 'primary')
  if (primaries.length > 1) v.push(`R4 주요 버튼이 ${primaries.length}개다`)

  for (const row of byType('Row')) {
    const kids = childIds(row).map((id) => comps.get(id))
    if (kids.length && kids.every((k) => k?.component === 'Button') && row.justify !== 'end')
      v.push(`R5 버튼 묶음 ${row.id} 이 justify: end 가 아니다`)
  }

  // 데이터 모델에 null 금지. 출력 메시지의 dataModel/updateDataModel 값만 본다(맥락으로 준 fixture 는 빼고).
  for (const m of outputMessages) {
    if (m.createSurface && hasNull(m.createSurface.dataModel)) v.push('R6 dataModel 에 null 이 있다')
    if (m.updateDataModel && hasNull(m.updateDataModel.value)) v.push('R6 updateDataModel 값에 null 이 있다')
  }

  const boundPaths = []
  for (const c of comps.values()) {
    if (!INPUT_TYPES.has(c.component)) continue
    if (!isPath(c.value)) v.push(`R7 입력 ${c.id}(${c.component}) 의 value 가 경로 바인딩이 아니다`)
    else boundPaths.push([c.id, c.value['@path']])
  }
  if (byType('DataTable').some((t) => !isPath(t.rows))) v.push('R7 DataTable rows 가 경로 바인딩이 아니다')

  for (const [id, p] of boundPaths) if (!pathExists(surface.dataModel, p)) v.push(`R8 입력 ${id} 의 경로 ${p} 에 초기값이 없다`)

  for (const c of comps.values()) {
    const name = c.action?.event?.name
    if (name && !/^[a-z]+(_[a-z0-9]+)+$/.test(name)) v.push(`R9 액션 이름 ${name} 이 동사_목적어 snake_case 가 아니다`)
  }

  for (const t of byType('Text')) {
    if (typeof t.text === 'string' && /(\*\*|^#{1,6} |`|^\s*[-*] )/m.test(t.text)) v.push(`R10 Text ${t.id} 에 마크다운이 있다`)
  }

  // 필수 검사가 있는 입력이 있으면, 액션이 있는 주요 버튼도 @checks 를 가져야 한다
  const hasRequiredInput = [...comps.values()].some(
    (c) => INPUT_TYPES.has(c.component) && JSON.stringify(c['@checks'] ?? []).includes('"required"')
  )
  if (hasRequiredInput) {
    for (const b of primaries)
      if (b.action && !(b['@checks'] ?? []).length) v.push(`R11 필수 입력이 있는데 제출 버튼 ${b.id} 에 @checks 가 없다`)
  }

  const alerts = byType('Alert').map((a) => a.id)
  if (root && alerts.length) {
    const top = childIds(root).slice(0, 2)
    for (const id of alerts) if (!top.includes(id)) v.push(`R12 Alert ${id} 가 화면 위쪽(root 첫 두 자식)에 없다`)
  }

  if (!isUpdate && outputMessages.filter((m) => m.createSurface).length > 1) {
    const ids = outputMessages.filter((m) => m.createSurface).map((m) => m.createSurface.surfaceId)
    if (new Set(ids).size !== ids.length) v.push('R13 같은 surfaceId 로 createSurface 를 두 번 보냈다')
  }

  // R15 입력 칸은 값만 바꾸고 아무것도 보내지 않으므로, 입력이 있으면 액션이 있는 버튼이 있어야 끝낼 수 있다
  const actionButtons = byType('Button').filter((b) => b.action)
  if (boundPaths.length && !actionButtons.length) v.push('R15 입력 칸이 있는데 액션이 있는 버튼이 없다')

  // R16 입력 값이 어느 버튼 context 에도 실리지 않으면 에이전트가 받지 못한다. 상위 경로를 실은 경우도 인정한다.
  // 버튼이 @checks 로 참이어야 누를 수 있게 한 CheckBox(동의 등)는 누른 순간 값이 정해져 있으므로 뺀다
  const sentPaths = []
  for (const b of actionButtons) walk(b.action, (x) => isPath(x) && sentPaths.push(x['@path']))
  const gated = new Set()
  for (const b of actionButtons) for (const c of b['@checks'] ?? []) if (isPath(c.condition)) gated.add(c.condition['@path'])
  if (actionButtons.length) {
    for (const [id, p] of boundPaths.filter(([, p]) => !gated.has(p)))
      if (!sentPaths.some((q) => p === q || p.startsWith(q.endsWith('/') ? q : `${q}/`)))
        v.push(`R16 입력 ${id} 의 값(${p})이 어느 버튼 context 에도 없다`)
  }

  // R17 되돌릴 수 없는 동작으로 보이는 액션(이름의 첫 동사로 판단)은 danger 와 confirm 이 있어야 한다
  for (const b of actionButtons) {
    const verb = b.action?.event?.name?.split('_')[0]
    if (IRREVERSIBLE.has(verb) && (b.variant !== 'danger' || !b.confirm))
      v.push(`R17 되돌릴 수 없는 동작 ${b.action.event.name} 의 버튼 ${b.id} 에 danger 나 confirm 이 없다`)
  }
  return v
}

// 되돌릴 수 없는 동작의 동사. 이름 규칙(동사_목적어, R9)을 전제로 첫 단어만 본다.
// cancel 은 뺀다. 작성 중인 폼을 닫는 취소(cancel_dataset_request)와 예약 취소를 이름만으로 가를 수 없다
const IRREVERSIBLE = new Set(['delete', 'remove', 'stop', 'terminate', 'reset', 'revoke', 'drop', 'purge', 'discard', 'withdraw'])

// R14 지어낸 식별자. 영문으로 시작하는 코드 모양 글(PRJ-A, job-001, P002)이 데이터 모델이나 액션 context 에 있는데
// 요청과 맥락 메시지 어디에도 없으면 센다. 모양으로 고르는 근사치라 놓치거나 잘못 잡을 수 있다.
const ID_SHAPE = /^[A-Za-z]+(?:[-_][A-Za-z0-9]+)+$|^[A-Za-z]+\d+$/
function inventedIds(scenario, outputMessages) {
  const known = scenario.request + JSON.stringify(scenario.context ?? [])
  const found = new Set()
  const collect = (value) => {
    if (typeof value === 'string') {
      if (ID_SHAPE.test(value) && !known.includes(value)) found.add(value)
    } else if (Array.isArray(value)) value.forEach(collect)
    else if (value && typeof value === 'object' && !('@path' in value)) Object.values(value).forEach(collect)
  }
  for (const m of outputMessages) {
    collect(m.createSurface?.dataModel)
    collect(m.updateDataModel?.value)
    for (const c of [...(m.createSurface?.components ?? []), ...(m.updateComponents?.components ?? [])]) collect(c.action?.event?.context)
  }
  return [...found].map((id) => `R14 요청에 없는 식별자 ${id} 를 지어냈다`)
}

// 시나리오별 기대 조건
function expectationMisses(scenario, surface, outputMessages) {
  const e = scenario.expect ?? {}
  const miss = []
  const types = new Set([...surface.components.values()].map((c) => c.component))
  for (const t of e.include ?? []) if (!types.has(t)) miss.push(`E 필요한 ${t} 가 없다`)
  for (const t of e.exclude ?? []) if (types.has(t)) miss.push(`E 쓰지 말아야 할 ${t} 를 썼다`)
  const actions = [...surface.components.values()].filter((c) => c.action).length
  if ((e.actions ?? 0) > actions) miss.push(`E 액션이 ${e.actions}개 이상이어야 하는데 ${actions}개다`)
  if (e.updateOnly) {
    if (outputMessages.some((m) => m.createSurface)) miss.push('E 기존 화면 수정인데 createSurface 를 보냈다')
    if (outputMessages.some((m) => Object.values(m).some((x) => x?.surfaceId && x.surfaceId !== e.updateOnly)))
      miss.push(`E surfaceId ${e.updateOnly} 가 아닌 곳을 고쳤다`)
  }
  if (e.optionalEmail) {
    const text = JSON.stringify([...surface.components.values()])
    if (!/"@call":"email"/.test(text)) miss.push('E 이메일 형식 검사가 없다')
    else if (!/"@call":"not"/.test(text)) miss.push('E 선택 이메일에 빈 값 통과 조건(not(required))이 없다')
  }
  if (e.choiceCount) {
    const max = Math.max(
      0,
      ...[...surface.components.values()]
        .filter((c) => c.component === 'ChoicePicker')
        .map((c) => (Array.isArray(c.options) ? c.options.length : 0))
    )
    if (max < e.choiceCount) miss.push(`E 선택지가 ${e.choiceCount}개 이상인 ChoicePicker 가 없다`)
  }
  return miss
}

// 호스트에 넣고 트리를 끝까지 해석한다. 송신된 오류와 Placeholder(가리키는 컴포넌트가 없는 자식)를 센다.
export async function render(messages) {
  const sent = []
  const host = createA2uiHost({ send: (m) => sent.push(m), rejectUnknownComponents: true })
  const unknown = []
  const missing = []
  let processError = null
  try {
    host.apply(messages)
    for (const surface of host.surfaces()) {
      const resolver = new NodeResolver(surface, surface.defaultCatalog)
      const stack = [getValue(resolver.rootNode)]
      const seen = new Set()
      while (stack.length) {
        const node = stack.pop()
        if (!node || seen.has(node)) continue
        seen.add(node)
        if (node.type === 'Placeholder') missing.push(`${surface.id}/${node.componentId}`)
        else if (node.type && !CATALOG_TYPES.has(node.type)) unknown.push(node.type)
        for (const val of Object.values(getValue(node.props) ?? {})) {
          for (const item of Array.isArray(val) ? val : [val]) {
            if (item?.componentId) stack.push(item)
            if (item?.child?.componentId) stack.push(item.child)
          }
        }
      }
      resolver.dispose()
    }
  } catch (e) {
    processError = e.message
  }
  await tick()
  host.dispose()
  const errors = sent.filter((m) => m.error).map((m) => `${m.error.code}: ${m.error.message}`)
  return { errors, unknown, missing, processError }
}

async function main(dir) {
  if (!dir || !existsSync(dir)) {
    console.error('사용: node scripts/eval-a2ui.mjs eval/a2ui/outputs/<run>')
    process.exit(1)
  }
  const rows = []
  for (const scenario of scenarios) {
    const file = join(dir, `${scenario.id}.jsonl`)
    const row = { id: scenario.id, parsed: false, schemaValid: false, rendered: false, rules: [], expect: [], notes: [] }
    rows.push(row)
    if (!existsSync(file)) {
      row.notes.push('출력 파일 없음')
      continue
    }
    const lines = readFileSync(file, 'utf8')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
    let messages
    try {
      messages = lines.map((l) => JSON.parse(l))
      row.parsed = true
    } catch (e) {
      row.notes.push(`JSON 파싱 실패: ${e.message}`)
      continue
    }
    row.messageCount = messages.length
    const schemaIssues = messages.flatMap((m, i) => {
      const r = AgentToRendererMessageSchema.safeParse(m)
      return r.success ? [] : r.error.issues.slice(0, 3).map((x) => `${i + 1}번째 메시지 ${x.path.join('/')}: ${x.message}`)
    })
    row.schemaValid = schemaIssues.length === 0
    row.notes.push(...schemaIssues)

    const all = [...(scenario.context ?? []), ...messages]
    const r = await render(all)
    row.rendered = !r.processError && r.errors.length === 0 && r.unknown.length === 0 && r.missing.length === 0
    if (r.processError) row.notes.push(`처리 예외: ${r.processError}`)
    row.notes.push(
      ...r.errors.map((x) => `송신 오류 ${x}`),
      ...r.unknown.map((x) => `카탈로그 밖 타입 ${x}`),
      ...r.missing.map((x) => `없는 자식 ${x}`)
    )

    const surfaces = fold(all)
    const target = scenario.expect?.updateOnly ?? [...surfaces.keys()].at(-1)
    const surface = surfaces.get(target)
    if (!surface) {
      row.notes.push('surface 를 만들지 않았다')
      continue
    }
    row.componentCount = surface.components.size
    row.rules = [...ruleViolations(surface, messages, Boolean(scenario.context)), ...inventedIds(scenario, messages)]
    row.expect = expectationMisses(scenario, surface, messages)
  }

  const n = rows.length
  const count = (f) => rows.filter(f).length
  const summary = {
    run: basename(dir),
    scenarios: n,
    parsed: count((r) => r.parsed),
    schemaValid: count((r) => r.schemaValid),
    rendered: count((r) => r.rendered),
    ruleViolations: rows.reduce((s, r) => s + r.rules.length, 0),
    scenariosWithoutViolations: count((r) => r.schemaValid && r.rendered && !r.rules.length),
    expectationMisses: rows.reduce((s, r) => s + r.expect.length, 0)
  }

  const md = [
    `# A2UI LLM 평가 결과: ${summary.run}`,
    '',
    '`node scripts/eval-a2ui.mjs` 가 만든 파일이다. 사람 평가 칸은 직접 채운다.',
    '',
    '| 항목 | 값 |',
    '| --- | --- |',
    `| JSON 형식 통과 | ${summary.parsed}/${n} |`,
    `| v1.0 스키마 통과 | ${summary.schemaValid}/${n} |`,
    `| 처리, 렌더 오류 없음 | ${summary.rendered}/${n} |`,
    `| 규칙 위반 합계 | ${summary.ruleViolations}건 |`,
    `| 스키마, 렌더, 규칙 모두 통과 | ${summary.scenariosWithoutViolations}/${n} |`,
    `| 시나리오 기대 조건 미달 | ${summary.expectationMisses}건 |`,
    '',
    '| 시나리오 | 메시지 | 컴포넌트 | 스키마 | 렌더 | 규칙 위반 | 기대 미달 | 사람 평가 |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
    ...rows.map(
      (r) =>
        `| ${r.id} | ${r.messageCount ?? '-'} | ${r.componentCount ?? '-'} | ${r.schemaValid ? '통과' : '실패'} | ${r.rendered ? '통과' : '실패'} | ${r.rules.length} | ${r.expect.length} |  |`
    ),
    '',
    '## 상세',
    '',
    ...rows.flatMap((r) => {
      const items = [...r.notes, ...r.rules, ...r.expect]
      return [`### ${r.id}`, '', ...(items.length ? items.map((x) => `- ${x}`) : ['- 지적 없음']), '']
    })
  ].join('\n')

  writeFileSync(join(dir, 'report.md'), md)
  writeFileSync(join(dir, 'report.json'), JSON.stringify({ summary, rows }, null, 2) + '\n')
  console.log(JSON.stringify(summary, null, 2))
  for (const r of rows)
    console.log(`${r.id}: schema=${r.schemaValid} render=${r.rendered} rules=${r.rules.length} expect=${r.expect.length}`)
}

// check-a2ui 가 규칙 함수만 가져다 쓸 수 있게, 직접 실행할 때만 채점한다
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv[2])
