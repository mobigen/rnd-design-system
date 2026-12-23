import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import ATreeView from '../components/ATreeView.vue'
import { expectNoA11yViolations, key } from './helpers.js'

const ITEMS = [
  {
    id: 'docs',
    label: '문서',
    children: [
      { id: 'plan', label: '수행계획서' },
      { id: 'report', label: '중간보고서', disabled: true }
    ]
  },
  { id: 'data', label: '데이터' }
]

/* v-model 을 흉내 내어 내보낸 값을 다시 props 로 넣는다 */
function mountTree(props = {}) {
  const w = mount(ATreeView, {
    props: {
      items: ITEMS,
      ariaLabel: '과제 파일',
      expanded: [],
      'onUpdate:expanded': (v) => w.setProps({ expanded: v }),
      'onUpdate:checked': (v) => w.setProps({ checked: v }),
      ...props
    },
    attachTo: document.body
  })
  return w
}
const items = () => [...document.querySelectorAll('[role=treeitem]')]
const labels = () => items().map((el) => el.textContent.trim())
const tree = () => document.querySelector('[role=tree]')

describe('ATreeView', () => {
  it('펼친 노드의 자식만 보이고 aria-level·aria-expanded 가 맞다', async () => {
    const w = mountTree({ expanded: ['docs'] })
    expect(items()).toHaveLength(4)
    expect(items()[0].getAttribute('aria-expanded')).toBe('true')
    expect(items()[1].getAttribute('aria-level')).toBe('2')
    expect(items()[3].hasAttribute('aria-expanded')).toBe(false)
    w.unmount()
  })

  it('Tab 으로 머무는 노드는 하나뿐이다', () => {
    const w = mountTree({ expanded: ['docs'], modelValue: 'plan' })
    const stops = items().filter((el) => el.getAttribute('tabindex') === '0')
    expect(stops).toHaveLength(1)
    expect(stops[0].textContent).toContain('수행계획서')
    w.unmount()
  })

  it('→ 는 펼치고 expand 를 보내며, ← 는 접는다', async () => {
    const w = mountTree()
    items()[0].focus()
    key(tree(), 'ArrowRight')
    await flushPromises()
    expect(w.emitted('expand')[0][0].id).toBe('docs')
    expect(labels()).toHaveLength(4)
    key(tree(), 'ArrowLeft')
    await flushPromises()
    expect(labels()).toHaveLength(2)
    w.unmount()
  })

  it('↓ ↑ 로 이동하고, 자식에서 ← 는 부모로 간다', async () => {
    const w = mountTree({ expanded: ['docs'] })
    items()[0].focus()
    key(tree(), 'ArrowDown')
    await flushPromises()
    expect(document.activeElement.textContent).toContain('수행계획서')
    key(tree(), 'ArrowLeft')
    await flushPromises()
    expect(document.activeElement.textContent).toContain('문서')
    key(tree(), 'End')
    await flushPromises()
    expect(document.activeElement.textContent).toContain('데이터')
    w.unmount()
  })

  it('Enter 는 선택하고, 비활성 노드는 선택되지 않는다', async () => {
    const w = mountTree({ expanded: ['docs'] })
    items()[0].focus()
    key(tree(), 'Enter')
    expect(w.emitted('update:modelValue')).toEqual([['docs']])
    items()[2].click()
    expect(w.emitted('update:modelValue')).toHaveLength(1)
    w.unmount()
  })

  it('checkable 에서 상위를 체크하면 비활성이 아닌 끝 노드만 체크되고 일부면 mixed 다', async () => {
    const w = mountTree({ checkable: true, expanded: ['docs'], checked: [] })
    items()[0].focus()
    key(tree(), ' ')
    await flushPromises()
    expect(w.emitted('update:checked')[0][0]).toEqual(['plan'])
    expect(items()[0].getAttribute('aria-checked')).toBe('true')
    await w.setProps({
      items: [
        {
          ...ITEMS[0],
          children: [
            { id: 'plan', label: '수행계획서' },
            { id: 'budget', label: '예산서' }
          ]
        }
      ]
    })
    expect(items()[0].getAttribute('aria-checked')).toBe('mixed')
    w.unmount()
  })

  it('접근성 위반이 없다', async () => {
    const w = mountTree({ expanded: ['docs'], modelValue: 'plan' })
    await expectNoA11yViolations()
    w.unmount()
  })
})
