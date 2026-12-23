import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import ASelect from '../components/ASelect.vue'
import { expectNoA11yViolations, key } from './helpers.js'

const OPTIONS = [
  { value: 'seoul', label: '서울' },
  { value: 'busan', label: '부산' },
  { value: 'daegu', label: '대구', disabled: true },
  { value: 'incheon', label: '인천' }
]

function mountSelect(props = {}) {
  return mount(ASelect, { props: { label: '지역', options: OPTIONS, ...props }, attachTo: document.body })
}
const trigger = () => document.querySelector('[role=combobox]')
const options = () => [...document.querySelectorAll('[role=option]')]

describe('ASelect', () => {
  it('트리거를 누르면 목록이 열리고 aria-expanded 가 바뀐다', async () => {
    const w = mountSelect()
    expect(trigger().getAttribute('aria-expanded')).toBe('false')
    await w.find('[role=combobox]').trigger('click')
    await flushPromises()
    expect(trigger().getAttribute('aria-expanded')).toBe('true')
    expect(document.querySelector('[role=listbox]')).not.toBeNull()
    expect(trigger().getAttribute('aria-controls')).toBe(document.querySelector('[role=listbox]').id)
    w.unmount()
  })

  it('열리면 선택된 항목으로 포커스가 간다', async () => {
    const w = mountSelect({ modelValue: 'busan' })
    await w.find('[role=combobox]').trigger('click')
    await flushPromises()
    expect(document.activeElement.textContent.trim()).toBe('부산')
    w.unmount()
  })

  it('항목을 고르면 값을 내보내고 닫힌 뒤 트리거로 포커스를 돌린다', async () => {
    const w = mountSelect()
    await w.find('[role=combobox]').trigger('click')
    await flushPromises()
    options()[1].click()
    await flushPromises()
    expect(w.emitted('update:modelValue')).toEqual([['busan']])
    expect(document.querySelector('[role=listbox]')).toBeNull()
    expect(document.activeElement).toBe(trigger())
    w.unmount()
  })

  it('방향키는 비활성 항목을 건너뛴다', async () => {
    const w = mountSelect()
    await w.find('[role=combobox]').trigger('click')
    await flushPromises()
    expect(document.activeElement.textContent.trim()).toBe('서울')
    key(document.activeElement, 'ArrowDown')
    expect(document.activeElement.textContent.trim()).toBe('부산')
    key(document.activeElement, 'ArrowDown')
    expect(document.activeElement.textContent.trim()).toBe('인천')
    w.unmount()
  })

  it('Escape 는 목록만 닫고 바깥으로 전파하지 않는다', async () => {
    const w = mountSelect()
    let reached = false
    document.addEventListener('keydown', () => (reached = true), { once: true })
    await w.find('[role=combobox]').trigger('click')
    await flushPromises()
    key(document.activeElement, 'Escape')
    await flushPromises()
    expect(document.querySelector('[role=listbox]')).toBeNull()
    expect(document.activeElement).toBe(trigger())
    expect(reached).toBe(false)
    w.unmount()
  })

  it('비활성이면 열리지 않는다', async () => {
    const w = mountSelect({ disabled: true })
    await w.find('[role=combobox]').trigger('click')
    await flushPromises()
    expect(document.querySelector('[role=listbox]')).toBeNull()
    w.unmount()
  })

  it('multiple 이면 옵션 순서대로 배열을 내보내고 목록을 열어 둔다', async () => {
    const w = mountSelect({ multiple: true, modelValue: ['incheon'] })
    await w.find('[role=combobox]').trigger('click')
    await flushPromises()
    options()[0].click()
    await flushPromises()
    expect(w.emitted('update:modelValue')).toEqual([[['seoul', 'incheon']]])
    expect(document.querySelector('[role=listbox]')).not.toBeNull()
    w.unmount()
  })

  it('searchable 이면 입력한 글자가 든 항목만 보인다', async () => {
    const w = mountSelect({ searchable: true })
    const input = w.find('input[role=combobox]')
    await input.setValue('부')
    await flushPromises()
    expect(options().map((o) => o.textContent.trim())).toEqual(['부산'])
    w.unmount()
  })

  it('오류가 있으면 aria-invalid 와 오류 문구를 연결한다', () => {
    const w = mountSelect({ error: '지역을 고르세요' })
    expect(trigger().getAttribute('aria-invalid')).toBe('true')
    const id = trigger().getAttribute('aria-describedby')
    expect(document.getElementById(id).textContent).toBe('지역을 고르세요')
    w.unmount()
  })

  it('닫힌 상태와 열린 상태 모두 접근성 위반이 없다', async () => {
    const w = mountSelect({ modelValue: 'seoul' })
    await expectNoA11yViolations()
    await w.find('[role=combobox]').trigger('click')
    await flushPromises()
    await expectNoA11yViolations()
    w.unmount()
  })
})
