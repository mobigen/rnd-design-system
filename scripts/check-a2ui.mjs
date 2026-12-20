// A2UI 렌더러 코어 확인. 브라우저 없이 Node 에서 fixture 시나리오를 돌려 송신 메시지와 데이터 모델을 확인한다.
// 저장소에 테스트 러너가 없어 node:assert 만 쓴다. 실패하면 종료 코드 1.
//
// 확인하지 않는 것: Vue 화면(플레이그라운드 a2ui.html 에서 확인), 실제 LLM 출력(4단계)
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { NodeResolver, getValue, ResolvedBinding } from '@a2ui/web_core'
import { createA2uiHost, parseJsonl } from '../a2ui/core/host.js'
import { RND_COMPONENT_APIS, RND_CATALOG_ID } from '../a2ui/core/catalog.js'
import { fixtures } from '../a2ui/fixtures/index.js'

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

function setup() {
  const sent = []
  const host = createA2uiHost({ send: (m) => sent.push(m) })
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

for (const [status, name, message] of results) console.log(`${status === 'ok' ? '✓' : '✗'} ${name}${message ? `\n    ${message}` : ''}`)
const failed = results.filter(([s]) => s !== 'ok').length
console.log(`\nA2UI 확인: ${results.length - failed}/${results.length} 통과`)
process.exit(failed ? 1 : 0)
