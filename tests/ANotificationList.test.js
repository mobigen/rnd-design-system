import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ANotificationList from '../components/ANotificationList.vue'
import { expectNoA11yViolations } from './helpers.js'

const items = [
  {
    id: 1,
    tab: 'mine',
    group: '오늘',
    who: '박서준',
    text: '님이 올렸습니다',
    time: '10분 전',
    target: '과제 A',
    meta: 'RS-1 · 집행',
    unread: true
  },
  { id: 2, tab: 'mine', group: '이번 주', who: '평가 일정', text: '9일 남았습니다', target: '과제 A', unread: false },
  { id: 3, tab: 'watch', group: '오늘', who: '한도윤', text: '님이 의견을 남겼습니다', target: '과제 B', unread: true }
]
const tabs = [
  { value: 'mine', label: '나에게 온 알림' },
  { value: 'watch', label: '관찰 중인 과제' }
]
const mountList = (props = {}) => mount(ANotificationList, { props: { items, ...props }, attachTo: document.body })
const rows = (w) => w.findAll('li button')

describe('ANotificationList', () => {
  it('탭이 없으면 모든 알림을 groupOrder 순서의 묶음으로 그린다', () => {
    const w = mountList()
    expect(w.findAll('h3').map((n) => n.text())).toEqual(['오늘', '이번 주'])
    expect(rows(w)).toHaveLength(3)
    expect(w.find('[role="tablist"]').exists()).toBe(false)
  })

  it('탭을 주면 첫 탭 항목만 보이고, 탭을 바꾸면 update:tab 을 보내고 목록을 바꾼다', async () => {
    const w = mountList({ tabs })
    expect(rows(w).map((b) => b.text())).toEqual([expect.stringContaining('박서준'), expect.stringContaining('평가 일정')])
    await w.findAll('[role="tab"]')[1].trigger('click')
    expect(w.emitted('update:tab')[0]).toEqual(['watch'])
    expect(rows(w)).toHaveLength(1)
    expect(rows(w)[0].text()).toContain('한도윤')
  })

  it('읽지 않은 것만 켜면 읽은 항목을 숨기고 update:unreadOnly 를 보낸다', async () => {
    const w = mountList()
    await w.find('[role="switch"]').trigger('click')
    expect(w.emitted('update:unreadOnly')[0]).toEqual([true])
    expect(rows(w)).toHaveLength(2)
  })

  it('읽지 않은 것만인데 보일 항목이 없으면 그 문구를 보인다', () => {
    const w = mountList({ items: [items[1]], unreadOnly: true })
    expect(rows(w)).toHaveLength(0)
    expect(w.text()).toContain('읽지 않은 알림이 없습니다')
  })

  it('항목을 누르면 select 로 그 알림을 보낸다', async () => {
    const w = mountList()
    await rows(w)[0].trigger('click')
    expect(w.emitted('select')[0][0].id).toBe(1)
  })

  it('모두 읽음은 읽지 않은 알림이 있을 때만 눌리고 read-all 을 보낸다', async () => {
    const w = mountList()
    const btn = w.findAll('button').find((b) => b.text() === '모두 읽음')
    await btn.trigger('click')
    expect(w.emitted('read-all')).toHaveLength(1)
    const none = mountList({ items: [items[1]] })
    expect(
      none
        .findAll('button')
        .find((b) => b.text() === '모두 읽음')
        .attributes('disabled')
    ).toBeDefined()
  })

  it('읽지 않은 항목은 화면 읽기 프로그램에 먼저 알린다', () => {
    const w = mountList()
    expect(rows(w)[0].find('.sr-only').text()).toContain('읽지 않음')
  })

  it('제목이 영역 이름이 되고 접근성 위반이 없다', async () => {
    const w = mountList({ tabs })
    const id = w.find('section').attributes('aria-labelledby')
    expect(document.getElementById(id).textContent).toBe('알림')
    await expectNoA11yViolations(w.element)
  })
})
