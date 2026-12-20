// A2UI 렌더러 코어 확인. 브라우저 없이 Node 에서 fixture 시나리오를 돌려 송신 메시지와 데이터 모델을 확인한다.
// 저장소에 테스트 러너가 없어 node:assert 만 쓴다. 실패하면 종료 코드 1.
//
// 확인하지 않는 것: Vue 화면(플레이그라운드 a2ui.html 에서 확인), 실제 LLM 출력(4단계)
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { NodeResolver, getValue, ResolvedBinding, effect } from '@a2ui/web_core'
import { createA2uiHost, parseJsonl, validateOutboundMessage } from '../a2ui/core/host.js'
import { RendererCapabilitiesSchema } from '@a2ui/web_core/v1_0'
import { RND_COMPONENT_APIS, RND_CATALOG_ID } from '../a2ui/core/catalog.js'
import { checkOpenUrl } from '../a2ui/core/openUrl.js'
import { fixtures } from '../a2ui/fixtures/index.js'
import { examples } from '../a2ui/catalog/examples.js'
import { fold, ruleViolations, render } from './eval-a2ui.mjs'
import { AgentToRendererMessageSchema } from '@a2ui/web_core/v1_0'

const results = []
async function check(name, fn) {
  try {
    await fn()
    results.push(['ok', name])
  } catch (e) {
    results.push(['FAIL', name, e.message])
  }
}
const tick = () => new Promise((r) => setTimeout(r, 0))
const byKey = Object.fromEntries(fixtures.map((f) => [f.key, f]))

// 모든 검사에서 송신 메시지를 v1.0 스키마로 확인한다. 어긋난 메시지는 마지막 검사에서 한꺼번에 보고한다.
const invalidOutbound = []
function setup() {
  const sent = []
  const host = createA2uiHost({
    send: (m) => sent.push(m),
    validateOutbound: true,
    onInvalidOutbound: (message, issues) => invalidOutbound.push({ message, issues })
  })
  const surface = (id) => host.surfaces().find((s) => s.id === id)
  return { host, sent, surface }
}

// 노드 트리에서 componentId 로 해석된 props 를 찾는다
function findProps(surface, componentId) {
  const resolver = new NodeResolver(surface, surface.defaultCatalog)
  const stack = [getValue(resolver.rootNode)]
  while (stack.length) {
    const node = stack.pop()
    if (!node) continue
    const props = getValue(node.props)
    if (node.componentId === componentId) return { props, resolver }
    for (const v of Object.values(props ?? {})) {
      const items = Array.isArray(v) ? v : [v]
      for (const item of items) {
        if (item?.componentId) stack.push(item)
        if (item?.child?.componentId) stack.push(item.child)
      }
    }
  }
  resolver.dispose()
  throw new Error(`컴포넌트 ${componentId} 를 찾지 못했습니다.`)
}

await check('카탈로그와 Vue 레지스트리의 컴포넌트 목록이 같다', () => {
  // 레지스트리는 .vue 를 import 해 Node 에서 불러올 수 없으므로 소스에서 최상위 키를 읽는다
  const source = readFileSync(new URL('../a2ui/vue/registry.js', import.meta.url), 'utf8')
  const block = source.slice(source.indexOf('export const registry = {'))
  const keys = [...block.matchAll(/^ {2}(\w+): \(/gm)].map((m) => m[1]).sort()
  assert.deepEqual(keys, RND_COMPONENT_APIS.map((a) => a.name).sort())
})

await check('capabilities 에 rnd 카탈로그만 있다', () => {
  const { host } = setup()
  assert.deepEqual(host.capabilities(), { '1.0': { supportedCatalogIds: [RND_CATALOG_ID] } })
})

await check('fixture 5개를 순서대로 적용하면 예상한 오류 1건만 나온다', async () => {
  const { host, sent, surface } = setup()
  for (const f of fixtures) host.apply(f.messages)
  // 카탈로그에 없는 타입 오류는 메시지 처리 때가 아니라 노드를 해석할 때(화면에 그릴 때) 나온다
  const resolver = new NodeResolver(surface('detail'), surface('detail').defaultCatalog)
  getValue(resolver.rootNode)
  resolver.dispose()
  await tick()
  assert.deepEqual(
    sent.map((m) => m.error?.code),
    ['UNKNOWN_COMPONENT_TYPE']
  )
  assert.equal(sent[0].error.surfaceId, 'detail')
})

await check('양방향 바인딩: 입력값이 데이터 모델에 들어간다', () => {
  const { host, surface } = setup()
  host.apply(byKey.form.messages)
  const { props, resolver } = findProps(surface('apply'), 'name')
  assert.ok(props.value instanceof ResolvedBinding)
  props.value.set('홍길동')
  assert.equal(surface('apply').dataModel.get('/form/name'), '홍길동')
  resolver.dispose()
})

await check('@checks: 필수값이 비면 무효, 선택 이메일은 빈 값이면 통과', () => {
  const { host, surface } = setup()
  host.apply(byKey.form.messages)
  const name = findProps(surface('apply'), 'name')
  assert.equal(name.props.isValid, false)
  assert.deepEqual(name.props.validationErrors, ['이름을 입력해 주세요.'])
  const email = findProps(surface('apply'), 'email')
  assert.equal(email.props.isValid, true, '빈 선택 이메일이 실패로 나왔습니다.')
  name.resolver.dispose()
  email.resolver.dispose()
})

await check('@checks: 이메일 형식이 틀리면 무효', () => {
  const { host, surface } = setup()
  host.apply(byKey.form.messages)
  host.apply({ version: '1.0', updateDataModel: { surfaceId: 'apply', path: '/form/email', value: 'abc' } })
  const email = findProps(surface('apply'), 'email')
  assert.equal(email.props.isValid, false)
  email.resolver.dispose()
})

await check('action: 조건을 채우고 누르면 v1.0 action 메시지가 나간다', async () => {
  const { host, sent, surface } = setup()
  host.apply(byKey.form.messages)
  host.apply({
    version: '1.0',
    updateDataModel: { surfaceId: 'apply', path: '/form', value: { name: '홍길동', email: '', team: ['data'], agree: true } }
  })
  const submit = findProps(surface('apply'), 'submit')
  assert.equal(submit.props.isValid, true)
  await submit.props.action()
  await tick()
  const action = sent.find((m) => m.action)
  assert.ok(action, 'action 메시지가 없습니다.')
  assert.equal(action.version, '1.0')
  assert.equal(action.action.name, 'submit_application')
  assert.equal(action.action.surfaceId, 'apply')
  assert.equal(action.action.sourceComponentId, 'submit')
  assert.deepEqual(action.action.context, { name: '홍길동', email: '', team: ['data'] })
  assert.ok(!Number.isNaN(Date.parse(action.action.timestamp)))
  submit.resolver.dispose()
})

await check('검증 실패 메시지는 throw 하지 않고 VALIDATION_FAILED 를 한 번 보낸다', async () => {
  const { host, sent } = setup()
  host.apply(byKey.form.messages)
  host.apply({
    version: '1.0',
    updateComponents: { surfaceId: 'apply', components: [{ id: 'title', component: 'Text', text: 'x', variant: 'huge' }] }
  })
  await tick()
  assert.deepEqual(
    sent.map((m) => m.error?.code),
    ['VALIDATION_FAILED']
  )
})

await check('같은 surface 를 두 번 만들면 INTEGRITY_ERROR 를 한 번 보낸다', async () => {
  const { host, sent } = setup()
  host.apply(byKey.form.messages)
  host.apply(byKey.form.messages)
  await tick()
  assert.deepEqual(
    sent.map((m) => m.error?.code),
    ['INTEGRITY_ERROR']
  )
})

await check('JSONL: 빈 줄은 건너뛰고, 잘못된 줄은 줄 번호를 알려 준다', () => {
  assert.equal(parseJsonl('{"a":1}\n\n{"b":2}\n').length, 2)
  assert.throws(() => parseJsonl('{"a":1}\n{bad'), /2번째 줄/)
})

await check('deleteSurface 후 surface 목록에서 빠진다', () => {
  const { host } = setup()
  host.apply(byKey.form.messages)
  host.apply({ version: '1.0', deleteSurface: { surfaceId: 'apply' } })
  assert.equal(host.surfaces().length, 0)
})

await check('Switch: 켜고 끄면 데이터 모델에 들어간다', () => {
  const { host, surface } = setup()
  host.apply(byKey.table.messages)
  const { props, resolver } = findProps(surface('projects'), 'notify')
  assert.equal(props.value.value, true)
  props.value.set(false)
  assert.equal(surface('projects').dataModel.get('/settings/notify'), false)
  resolver.dispose()
})

await check('DataTable: rows 는 배열, selection 은 쓰기 가능한 바인딩이다', () => {
  const { host, surface } = setup()
  host.apply(byKey.table.messages)
  const { props, resolver } = findProps(surface('projects'), 'table')
  assert.equal(props.rows.value.length, 3)
  assert.equal(typeof props.selection.set, 'function')
  props.selection.set('P-002')
  assert.equal(surface('projects').dataModel.get('/selected'), 'P-002')
  resolver.dispose()
})

await check('DataTable: 행을 고르기 전에는 상세 보기를 누를 수 없고, 고른 뒤 action 에 코드가 실린다', async () => {
  const { host, sent, surface } = setup()
  host.apply(byKey.table.messages)
  const before = findProps(surface('projects'), 'open')
  assert.equal(before.props.isValid, false)
  before.resolver.dispose()
  host.apply({ version: '1.0', updateDataModel: { surfaceId: 'projects', path: '/selected', value: 'P-003' } })
  const after = findProps(surface('projects'), 'open')
  assert.equal(after.props.isValid, true)
  await after.props.action()
  await tick()
  assert.deepEqual(sent.find((m) => m.action)?.action.context, { code: 'P-003', notify: true })
  after.resolver.dispose()
})

await check('DataTable: 화면을 그려도 오류 메시지가 나가지 않는다(선택 해제 포함)', async () => {
  const { host, sent, surface } = setup()
  host.apply(byKey.table.messages)
  const table = findProps(surface('projects'), 'table')
  const open = findProps(surface('projects'), 'open')
  table.props.selection.set('P-001')
  table.props.selection.set('')
  await tick()
  assert.deepEqual(
    sent.filter((m) => m.error),
    []
  )
  table.resolver.dispose()
  open.resolver.dispose()
})

// 4단계 평가에서 찾은 문제: web_core 0.18.0 은 안쪽 경로 수정 뒤 상위 경로 바인딩을 다시 내지 않는다(host 가 바꿔 처리)
await check('updateDataModel 로 표 행 안쪽 값을 고치면 rows 바인딩이 새 값으로 다시 나온다', () => {
  const { host, surface } = setup()
  host.apply(byKey.table.messages)
  const { props, resolver } = findProps(surface('projects'), 'table')
  assert.ok(props.rows instanceof ResolvedBinding)
  const table = getValue(resolver.rootNode)
    .props.peek()
    .children.find((c) => c.componentId === 'table')
  const seen = []
  const stop = effect(() => seen.push(getValue(table.props).rows.value[1].progress))
  host.apply({ version: '1.0', updateDataModel: { surfaceId: 'projects', path: '/projects/1/progress', value: '60%' } })
  host.apply({ version: '1.0', updateDataModel: { surfaceId: 'projects', path: '/projects/1/progress', value: '70%' } })
  stop()
  resolver.dispose()
  assert.deepEqual(seen, ['45%', '60%', '70%'])
})

// 시스템 프롬프트의 예시는 LLM 이 따라 하므로, 예시가 틀리면 같은 실수가 퍼진다. 평가 채점기와 같은 기준으로 본다
await check('시스템 프롬프트의 작성 예시가 스키마, 렌더, 작성 규칙을 모두 통과한다', async () => {
  for (const example of examples) {
    const messages = example.turns.flatMap((t) => t.output)
    for (const m of messages)
      assert.ok(AgentToRendererMessageSchema.safeParse(m).success, `${example.title}: 스키마 위반 ${JSON.stringify(m).slice(0, 80)}`)
    const r = await render(messages)
    assert.deepEqual([r.errors, r.unknown, r.missing, r.processError], [[], [], [], null], `${example.title}: 렌더 문제`)
    for (const [id, surface] of fold(messages)) {
      assert.deepEqual(ruleViolations(surface, messages, false), [], `${example.title} (${id}): 규칙 위반`)
    }
  }
})

await check('Button danger 와 confirm: 확인 창 제목의 formatString 이 데이터 모델 값으로 풀린다', () => {
  const { host, sent, surface } = setup()
  const file = examples.find((e) => e.title === '되돌릴 수 없는 동작')
  host.apply(file.turns[0].output)
  // 행을 고른 뒤라야 제목에 파일 이름이 들어간다
  host.apply({ version: '1.0', updateDataModel: { surfaceId: 'files', path: '/selected', value: 'survey-raw.csv' } })
  const { props, resolver } = findProps(surface('files'), 'delete')
  assert.equal(props.variant, 'danger')
  assert.equal(props.confirm.title.value, 'survey-raw.csv 파일을 삭제할까요?')
  assert.equal(props.confirm.description.value, '삭제한 파일은 되살릴 수 없습니다.')
  assert.equal(props.confirm.confirmLabel, '삭제')
  assert.equal(sent.filter((m) => m.error).length, 0)
  resolver.dispose()
})

await check('rejectUnknownComponents: 카탈로그에 없는 컴포넌트가 든 메시지를 처리 단계에서 거절한다', async () => {
  const sent = []
  const host = createA2uiHost({ send: (m) => sent.push(m), rejectUnknownComponents: true })
  for (const f of fixtures.slice(0, 5)) host.apply(f.messages)
  await tick()
  assert.deepEqual(
    sent.map((m) => m.error?.code),
    ['VALIDATION_FAILED']
  )
  assert.match(sent[0].error.message, /Chart/)
  assert.ok(validateOutboundMessage(sent[0]).ok)
})

await check('Card title, Button loading 이 해석된다', () => {
  const { host, surface } = setup()
  host.apply({
    version: '1.0',
    createSurface: {
      surfaceId: 'x',
      catalogId: RND_CATALOG_ID,
      dataModel: { busy: true },
      components: [
        { id: 'root', component: 'Card', title: '제목', description: '설명', child: 'b' },
        { id: 'b', component: 'Button', child: 't', loading: { '@path': '/busy' }, action: { event: { name: 'go' } } },
        { id: 't', component: 'Text', text: '저장' }
      ]
    }
  })
  const card = findProps(surface('x'), 'root')
  assert.equal(card.props.title.value, '제목')
  const button = findProps(surface('x'), 'b')
  assert.equal(button.props.loading.value, true)
  card.resolver.dispose()
  button.resolver.dispose()
})

await check('capabilities 가 v1.0 RendererCapabilities 스키마에 맞다', () => {
  const { host } = setup()
  const result = RendererCapabilitiesSchema.safeParse(host.capabilities())
  assert.ok(result.success, JSON.stringify(result.error?.issues))
})

const simpleSurface = (id, extra = {}) => ({
  version: '1.0',
  createSurface: { surfaceId: id, catalogId: RND_CATALOG_ID, components: [{ id: 'root', component: 'Text', text: 'x' }], ...extra }
})

await check('updateDataModel value null 은 안쪽 경로에서도 키를 지운다', () => {
  const { host, surface } = setup()
  host.apply(simpleSurface('n', { dataModel: { form: { name: '홍길동', team: 'AI' } } }))
  host.apply({ version: '1.0', updateDataModel: { surfaceId: 'n', path: '/form/name', value: null } })
  assert.deepEqual(surface('n').dataModel.get('/'), { form: { team: 'AI' } })
})

await check('카탈로그에 없는 함수: callAgentFunction 이 나가고, UNKNOWN_FUNCTION 응답의 오류에는 surfaceId 가 없다', async () => {
  const { host, sent, surface } = setup()
  host.apply({
    version: '1.0',
    createSurface: {
      surfaceId: 'f',
      catalogId: RND_CATALOG_ID,
      components: [{ id: 'root', component: 'Text', text: { '@call': 'lookup_user', args: {} } }]
    }
  })
  const { resolver } = findProps(surface('f'), 'root')
  await tick()
  const call = sent.find((m) => m.callAgentFunction)
  assert.ok(call, '보낸 메시지에 callAgentFunction 이 없다')
  host.apply({
    version: '1.0',
    agentFunctionResponse: { functionCallId: call.callAgentFunction.functionCallId, error: { code: 'UNKNOWN_FUNCTION', message: '없음' } }
  })
  await tick()
  const error = sent.find((m) => m.error?.functionCallId)
  assert.ok(error, '함수 호출 오류가 나가지 않았다')
  assert.equal('surfaceId' in error.error, false)
  resolver.dispose()
})

await check('오류 송신 상한: 같은 surface 로 상한을 넘는 오류는 보내지 않는다', async () => {
  const sent = []
  const limited = []
  const host = createA2uiHost({ send: (m) => sent.push(m), errorLimit: { max: 2, windowMs: 60_000 }, onErrorLimit: (m) => limited.push(m) })
  host.apply(simpleSurface('e'))
  for (let i = 0; i < 3; i++) {
    host.apply(simpleSurface('e'))
    await tick()
  }
  assert.equal(sent.filter((m) => m.error).length, 2)
  assert.equal(limited.length, 1)
})

await check('메시지 크기 상한을 넘으면 처리하지 않고 RangeError', () => {
  const { host } = setup()
  const small = createA2uiHost({ send() {}, maxMessageBytes: 200 })
  assert.throws(() => small.apply(simpleSurface('big', { dataModel: { text: 'x'.repeat(300) } })), RangeError)
  assert.equal(small.surfaces().length, 0)
  host.apply(simpleSurface('ok', { dataModel: { text: 'x'.repeat(300) } }))
  assert.equal(host.surfaces().length, 1)
})

await check('metadata: capabilities 는 늘, 데이터 모델은 sendDataModel 인 surface 만 담는다', () => {
  const { host } = setup()
  host.apply(simpleSurface('plain', { dataModel: { a: 1 } }))
  assert.equal(host.metadata().a2uiRendererDataModel, undefined)
  assert.deepEqual(host.metadata().a2uiRendererCapabilities, host.capabilities())
  host.apply(simpleSurface('synced', { sendDataModel: true, dataModel: { b: 2 } }))
  assert.deepEqual(host.metadata().a2uiRendererDataModel, { version: '1.0', surfaces: { synced: { b: 2 } } })
})

await check('openUrl URL 정책: 절대 http(s), mailto, tel 만 열고 나머지는 URL_BLOCKED', () => {
  for (const ok of ['https://wiki.example.com/a?b=1', 'http://x.example.com', 'mailto:help@example.com', 'tel:0212345678'])
    assert.doesNotThrow(() => checkOpenUrl(ok), ok)
  for (const bad of [
    '/relative',
    '//evil.example',
    'javascript:alert(1)',
    'data:text/html,x',
    'https://u:p@x.example',
    ' https://x.example',
    'https://x.example\\a',
    'https:x.example',
    ''
  ])
    assert.throws(() => checkOpenUrl(bad), /URL_BLOCKED/, bad)
  assert.throws(() => checkOpenUrl('https://other.example', { allowedOrigins: ['https://wiki.example.com'] }), /URL_BLOCKED/)
  // 오류 문구에는 경로, 쿼리를 남기지 않는다
  assert.throws(
    () => checkOpenUrl('https://u:p@x.example/secret?token=1'),
    (e) => !e.message.includes('secret') && !e.message.includes('token')
  )
})

await check('@accessibility 가 해석된다(label, formatString description, live)', () => {
  const { host, surface } = setup()
  host.apply({
    version: '1.0',
    createSurface: {
      surfaceId: 'a',
      catalogId: RND_CATALOG_ID,
      dataModel: { n: 3 },
      components: [
        {
          id: 'root',
          component: 'Text',
          text: '상태',
          '@accessibility': {
            label: '처리 상태',
            description: { '@call': 'formatString', args: { value: '${/n}건 남음' } },
            live: 'polite'
          }
        }
      ]
    }
  })
  const { props, resolver } = findProps(surface('a'), 'root')
  const a = props['@accessibility']
  assert.equal(a.label.value, '처리 상태')
  assert.equal(a.description.value, '3건 남음')
  assert.equal(a.live, 'polite')
  resolver.dispose()
})

await check('DateTimeInput, Slider: 값이 데이터 모델에 묶이고 required 검사가 걸린다', () => {
  const { host, surface } = setup()
  host.apply({
    version: '1.0',
    createSurface: {
      surfaceId: 'dt',
      catalogId: RND_CATALOG_ID,
      dataModel: { date: '', score: 3 },
      components: [
        { id: 'root', component: 'Column', children: ['date', 'score'] },
        {
          id: 'date',
          component: 'DateTimeInput',
          label: '희망일',
          enableDate: true,
          value: { '@path': '/date' },
          min: '2026-12-01',
          '@checks': [{ condition: { '@call': 'required', args: { value: { '@path': '/date' } } }, message: '날짜를 골라 주세요.' }]
        },
        { id: 'score', component: 'Slider', label: '만족도', min: 1, max: 5, steps: 4, value: { '@path': '/score' } }
      ]
    }
  })
  const date = findProps(surface('dt'), 'date')
  assert.equal(date.props.isValid, false)
  date.props.value.set('2026-12-24')
  assert.equal(surface('dt').dataModel.get('/date'), '2026-12-24')
  const after = findProps(surface('dt'), 'date')
  assert.equal(after.props.isValid, true)
  after.resolver.dispose()
  const score = findProps(surface('dt'), 'score')
  assert.equal(score.props.value.value, 3)
  score.props.value.set(5)
  assert.equal(surface('dt').dataModel.get('/score'), 5)
  date.resolver.dispose()
  score.resolver.dispose()
})

await check('Slider 에 max 가 없으면 거절한다(스키마 필수)', async () => {
  const sent = []
  const host = createA2uiHost({ send: (m) => sent.push(m), rejectUnknownComponents: true })
  host.apply({
    version: '1.0',
    createSurface: {
      surfaceId: 'sl',
      catalogId: RND_CATALOG_ID,
      dataModel: { v: 1 },
      components: [{ id: 'root', component: 'Slider', value: { '@path': '/v' } }]
    }
  })
  await tick()
  assert.ok(
    sent.some((m) => m.error?.code === 'VALIDATION_FAILED'),
    JSON.stringify(sent)
  )
})

await check('Modal: trigger 와 content 가 자식 노드로 해석되고 title 이 풀린다', () => {
  const { host, surface } = setup()
  host.apply({
    version: '1.0',
    createSurface: {
      surfaceId: 'm',
      catalogId: RND_CATALOG_ID,
      dataModel: { server: 'gpu-01' },
      components: [
        {
          id: 'root',
          component: 'Modal',
          trigger: 'open',
          content: 'body',
          title: { '@call': 'formatString', args: { value: '${/server} 상세' } }
        },
        { id: 'openLabel', component: 'Text', text: '자세히 보기' },
        { id: 'open', component: 'Button', child: 'openLabel', action: { event: { name: 'open_detail' } } },
        { id: 'body', component: 'Text', text: '점검 기록' }
      ]
    }
  })
  const { props, resolver } = findProps(surface('m'), 'root')
  assert.equal(props.trigger.componentId, 'open')
  assert.equal(props.content.componentId, 'body')
  assert.equal(props.title.value, 'gpu-01 상세')
  resolver.dispose()
})

await check('송신 스키마 검사가 잘못된 메시지를 잡아낸다', () => {
  assert.equal(validateOutboundMessage({ version: '1.0', error: { code: 'X', message: 'surfaceId 없음' } }).ok, false)
  assert.equal(validateOutboundMessage({ version: '1.0', error: { code: 'X', surfaceId: 's', message: 'ok' } }).ok, true)
})

await check('위 모든 검사에서 보낸 메시지가 v1.0 renderer → agent 스키마에 맞다', () => {
  assert.equal(invalidOutbound.length, 0, JSON.stringify(invalidOutbound, null, 2).slice(0, 1500))
})

for (const [status, name, message] of results) console.log(`${status === 'ok' ? '✓' : '✗'} ${name}${message ? `\n    ${message}` : ''}`)
const failed = results.filter(([s]) => s !== 'ok').length
console.log(`\nA2UI 확인: ${results.length - failed}/${results.length} 통과`)
process.exit(failed ? 1 : 0)
