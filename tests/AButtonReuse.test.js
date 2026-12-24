import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import ADropdownMenu from '../components/ADropdownMenu.vue'
import APagination from '../components/APagination.vue'
import AToast from '../components/AToast.vue'
import ASelectionBar from '../components/ASelectionBar.vue'
import AButton from '../components/AButton.vue'
import { key } from './helpers.js'

/* 버튼 모양을 AButton 한 곳에서 정하는지, 감싼 뒤에도 원래 동작이 그대로인지 본다 */
describe('AButton 재사용', () => {
  it('ADropdownMenu 트리거는 AButton 이고, 열고 Escape 로 닫으면 트리거로 포커스가 돌아온다', async () => {
    const w = mount(ADropdownMenu, {
      props: { label: '더보기', sections: [[{ label: '수정' }, { label: '삭제' }]] },
      attachTo: document.body
    })
    expect(w.findComponent(AButton).exists()).toBe(true)
    const trigger = w.find('[aria-haspopup=menu]')
    await trigger.trigger('click')
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('true')
    key(document.activeElement, 'Escape')
    await flushPromises()
    expect(document.querySelector('[role=menu]')).toBeNull()
    expect(document.activeElement).toBe(trigger.element)
    w.unmount()
  })

  it('ADropdownMenu 트리거에서 ↓ 를 누르면 메뉴가 열린다', async () => {
    const w = mount(ADropdownMenu, { props: { label: '더보기', sections: [[{ label: '수정' }]] }, attachTo: document.body })
    await w.find('[aria-haspopup=menu]').trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()
    expect(document.querySelector('[role=menu]')).not.toBeNull()
    w.unmount()
  })

  it('APagination 이전·다음은 AButton 이고 첫 쪽에서 이전이 비활성이다', async () => {
    const w = mount(APagination, { props: { page: 1, total: 35 } })
    const buttons = w.findAllComponents(AButton)
    expect(buttons).toHaveLength(2)
    expect(buttons[0].attributes('disabled')).toBeDefined()
    await buttons[1].trigger('click')
    expect(w.emitted('update:page')).toEqual([[2]])
  })

  it('AToast 액션 버튼은 AButton 이고 action 을 보낸다', async () => {
    const w = mount(AToast, { props: { title: '저장했습니다', actionLabel: '되돌리기' } })
    await w.findComponent(AButton).trigger('click')
    expect(w.emitted('action')).toHaveLength(1)
  })

  it('ASelectionBar 해제 버튼은 inverse AButton 이고 clear 를 보낸다', async () => {
    const w = mount(ASelectionBar, { props: { count: 3, clearLabel: '선택 해제' }, attachTo: document.body })
    const clear = w.findComponent(AButton)
    expect(clear.props('variant')).toBe('inverse')
    await clear.trigger('click')
    expect(w.emitted('clear')).toHaveLength(1)
    w.unmount()
  })
})
