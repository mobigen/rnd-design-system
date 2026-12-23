import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import ADialog from '../components/ADialog.vue'
import { expectNoA11yViolations, key } from './helpers.js'

/* 여는 버튼과 대화상자를 함께 띄워 포커스가 돌아오는지 본다 */
function mountWithOpener(dialogProps = {}) {
  const open = ref(false)
  const Host = defineComponent({
    setup() {
      return () => [
        h('button', { id: 'opener', onClick: () => (open.value = true) }, '열기'),
        h(
          ADialog,
          {
            modelValue: open.value,
            'onUpdate:modelValue': (v) => (open.value = v),
            title: '과제 삭제',
            description: '삭제한 과제는 되돌릴 수 없습니다.',
            ...dialogProps
          },
          {
            default: () => h('input', { id: 'first', 'aria-label': '과제명 확인' }),
            footer: ({ close }) => [h('button', { id: 'cancel', onClick: close }, '취소'), h('button', { id: 'ok' }, '삭제')]
          }
        )
      ]
    }
  })
  const w = mount(Host, { attachTo: document.body })
  return { w, open }
}

async function openDialog() {
  const opener = document.getElementById('opener')
  opener.focus()
  opener.click()
  await flushPromises()
}

describe('ADialog', () => {
  it('열리면 role=dialog, aria-modal, 제목·설명이 연결된다', async () => {
    const { w } = mountWithOpener()
    await openDialog()
    const dialog = document.querySelector('[role=dialog]')
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')).textContent).toBe('과제 삭제')
    expect(document.getElementById(dialog.getAttribute('aria-describedby')).textContent).toContain('되돌릴 수 없습니다')
    w.unmount()
  })

  it('열리면 첫 포커스 요소로 포커스가 가고 배경 스크롤을 막는다', async () => {
    const { w } = mountWithOpener()
    await openDialog()
    expect(document.activeElement.id).toBe('first')
    expect(document.body.style.overflow).toBe('hidden')
    w.unmount()
  })

  it('Tab 은 패널 안에서 돈다', async () => {
    const { w } = mountWithOpener()
    await openDialog()
    document.getElementById('ok').focus()
    key(document.activeElement, 'Tab')
    expect(document.activeElement.id).toBe('first')
    key(document.activeElement, 'Tab', { shiftKey: true })
    expect(document.activeElement.id).toBe('ok')
    w.unmount()
  })

  it('Escape 로 닫히면 여는 버튼으로 포커스가 돌아오고 스크롤 잠금이 풀린다', async () => {
    const { w, open } = mountWithOpener()
    await openDialog()
    key(document.activeElement, 'Escape')
    await flushPromises()
    expect(open.value).toBe(false)
    expect(document.querySelector('[role=dialog]')).toBeNull()
    expect(document.activeElement.id).toBe('opener')
    expect(document.body.style.overflow).toBe('')
    w.unmount()
  })

  it('closable 이 false 면 Escape 와 배경 클릭으로 닫히지 않는다', async () => {
    const { w, open } = mountWithOpener({ closable: false })
    await openDialog()
    key(document.activeElement, 'Escape')
    document.querySelector('[role=dialog]').parentElement.click()
    await flushPromises()
    expect(open.value).toBe(true)
    w.unmount()
  })

  it('footer 의 close 로 닫힌다', async () => {
    const { w, open } = mountWithOpener()
    await openDialog()
    document.getElementById('cancel').click()
    await flushPromises()
    expect(open.value).toBe(false)
    w.unmount()
  })

  it('접근성 위반이 없다', async () => {
    const { w } = mountWithOpener({ showClose: true })
    await openDialog()
    await expectNoA11yViolations()
    w.unmount()
  })
})
