import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import AResourceList from '../components/AResourceList.vue'
import { expectNoA11yViolations } from './helpers.js'

const items = [
  {
    id: 1,
    type: 'table',
    title: '데이터셋 A',
    description: '설명',
    format: 'CSV',
    private: true,
    status: { label: '공개', tone: 'success' },
    stats: [{ label: '행', value: '1,200' }],
    fields: [
      { name: 'id', type: 'number' },
      { name: 'name', type: 'text' },
      { name: 'at', type: 'date' }
    ],
    fieldCount: 10,
    owner: { name: '김하늘' },
    updated: '2일 전'
  },
  { id: 2, type: 'model', title: '모델 B', href: '/models/b' }
]

const mountList = (props = {}, slots = {}) =>
  mount(AResourceList, { props: { items, ariaLabel: '자원', ...props }, slots, attachTo: document.body })

describe('AResourceList', () => {
  it('항목마다 li 와 h3 제목을 그린다', () => {
    const w = mountList()
    expect(w.findAll('ul[aria-label="자원"] > li')).toHaveLength(2)
    expect(w.findAll('h3').map((n) => n.text())).toEqual(['데이터셋 A', '모델 B'])
    expect(w.find('ul').attributes('aria-label')).toBe('자원')
  })

  it('href 가 없으면 버튼이고 누르면 open 을 보낸다', async () => {
    const w = mountList()
    const btn = w.find('h3 button')
    expect(btn.attributes('type')).toBe('button')
    await btn.trigger('click')
    expect(w.emitted('open')[0][0].id).toBe(1)
  })

  it('href 가 있으면 링크이고 open 을 보내지 않는다', async () => {
    const w = mountList()
    const a = w.find('h3 a')
    expect(a.attributes('href')).toBe('/models/b')
    await a.trigger('click')
    expect(w.emitted('open')).toBeUndefined()
  })

  it('view 로 격자와 한 줄 목록을 바꾼다', async () => {
    const w = mountList({ columns: 2 })
    expect(w.find('ul').classes()).toContain('grid-cols-2')
    await w.setProps({ view: 'list' })
    expect(w.find('ul').classes()).not.toContain('grid')
    expect(w.findAll('h3')).toHaveLength(2)
  })

  it('종류, 형식, 비공개, 상태, 규모 숫자, 담당자를 그린다', () => {
    const w = mountList()
    const first = w.find('li')
    const text = first.text()
    for (const t of ['테이블', 'CSV', '비공개', '공개', '김하늘', '2일 전']) expect(text).toContain(t)
    expect(first.find('dt').text()).toBe('행')
    expect(first.find('dd').text()).toBe('1,200')
    expect(w.findAll('ul[aria-label="자원"] > li')[1].text()).toContain('모델')
  })

  it('컬럼은 maxFields 개까지 보이고 나머지는 +n 으로 줄인다', async () => {
    const w = mountList({ maxFields: 2 })
    const fields = w.find('ul[aria-label="주요 컬럼"]')
    expect(fields.findAll('li').map((n) => n.text())).toEqual(['id (숫자)', 'name (문자)', '+8'])
  })

  it('columns 를 주지 않으면 폭에 맞춰 열을 채운다', () => {
    const w = mountList()
    expect(w.find('ul').attributes('style')).toContain('auto-fill')
    expect(w.find('ul').classes()).not.toContain('grid-cols-3')
  })

  it('actions 슬롯에 항목을 넘긴다', () => {
    const w = mountList({}, { actions: ({ item }) => h('button', { type: 'button', 'aria-label': `${item.title} 메뉴` }, '…') })
    expect(w.findAll('[aria-label$="메뉴"]').map((b) => b.attributes('aria-label'))).toEqual(['데이터셋 A 메뉴', '모델 B 메뉴'])
  })

  it('비면 emptyText 를 보인다', () => {
    const w = mountList({ items: [], emptyText: '등록된 자원이 없습니다' })
    expect(w.find('ul').exists()).toBe(false)
    expect(w.text()).toContain('등록된 자원이 없습니다')
  })

  it('두 보기 모두 접근성 위반이 없다', async () => {
    const w = mountList()
    await expectNoA11yViolations(w.element)
    await w.setProps({ view: 'list' })
    await expectNoA11yViolations(w.element)
  })
})
