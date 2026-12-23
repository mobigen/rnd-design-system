import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import ADataTable from '../components/ADataTable.vue'
import { expectNoA11yViolations, key } from './helpers.js'

const COLUMNS = [
  { key: 'name', label: '과제명', sortable: true },
  { key: 'owner', label: '책임자' },
  { key: 'amount', label: '예산', align: 'right' }
]
const ROWS = [
  { id: 1, name: '데이터 플랫폼 고도화', owner: '박민준', amount: '1,240' },
  { id: 2, name: '설비 이상 탐지', owner: '이서연', amount: '860' },
  { id: 3, name: '문서 요약 모델', owner: '최지훈', amount: '420' }
]

function mountTable(props = {}) {
  return mount(ADataTable, { props: { columns: COLUMNS, rows: ROWS, ...props }, attachTo: document.body })
}
const bodyRows = () => [...document.querySelectorAll('[role=row][tabindex]')]

describe('ADataTable', () => {
  it('행을 누르면 그 id 를 내보낸다', async () => {
    const w = mountTable()
    bodyRows()[1].click()
    expect(w.emitted('update:modelValue')).toEqual([[2]])
    w.unmount()
  })

  it('deselectable 이면 선택된 행을 다시 눌러 null 을 내보낸다', () => {
    const w = mountTable({ modelValue: 2, deselectable: true })
    bodyRows()[1].click()
    expect(w.emitted('update:modelValue')).toEqual([[null]])
    w.unmount()
  })

  it('Tab 으로 머무는 행은 하나이고, ↓ 로 다음 행으로 간다', async () => {
    const w = mountTable()
    expect(bodyRows().filter((r) => r.getAttribute('tabindex') === '0')).toHaveLength(1)
    bodyRows()[0].focus()
    key(bodyRows()[0], 'ArrowDown')
    expect(document.activeElement).toBe(bodyRows()[1])
    w.unmount()
  })

  it('정렬은 오름차순, 내림차순, 해제 순으로 돈다', async () => {
    const w = mountTable()
    const header = () => w.find('[role=columnheader] button')
    await header().trigger('click')
    await w.setProps({ sort: { key: 'name', direction: 'asc' } })
    expect(w.find('[role=columnheader]').attributes('aria-sort')).toBe('ascending')
    await header().trigger('click')
    await w.setProps({ sort: { key: 'name', direction: 'desc' } })
    await header().trigger('click')
    expect(w.emitted('update:sort')).toEqual([[{ key: 'name', direction: 'asc' }], [{ key: 'name', direction: 'desc' }], [null]])
    w.unmount()
  })

  it('multiple 전체 선택은 다른 쪽에서 고른 id 를 지우지 않는다', async () => {
    const w = mountTable({ multiple: true, modelValue: [99] })
    await w.find('[role=columnheader] input[type=checkbox]').setValue(true)
    expect(w.emitted('update:modelValue')[0][0]).toEqual([99, 1, 2, 3])
    w.unmount()
  })

  it('selectable 이 false 면 행이 포커스·선택 대상이 아니다', () => {
    const w = mountTable({ selectable: false })
    expect(document.querySelector('[role=table]')).not.toBeNull()
    expect(bodyRows()).toHaveLength(0)
    w.unmount()
  })

  it('행이 없으면 빈 문구를 보인다', () => {
    const w = mountTable({ rows: [] })
    expect(w.text()).toContain('데이터가 없습니다')
    w.unmount()
  })

  it('단일·여러 선택 모두 접근성 위반이 없다', async () => {
    const w = mountTable({ modelValue: 1 })
    await expectNoA11yViolations()
    w.unmount()
    const m = mountTable({ multiple: true, modelValue: [1] })
    await flushPromises()
    await expectNoA11yViolations()
    m.unmount()
  })
})
