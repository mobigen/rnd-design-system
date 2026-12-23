import axe from 'axe-core'

/*
 * axe-core 로 접근성 규칙 위반을 찾는다. jsdom 은 화면을 그리지 않아 색 대비는 잴 수 없으므로 끈다.
 * 랜드마크·제목 규칙은 페이지 전체를 보는 규칙이라 컴포넌트 하나만 띄운 테스트에서는 끈다.
 * 위반이 있으면 규칙 id 와 대상 요소를 메시지에 담아 실패시킨다.
 */
export async function expectNoA11yViolations(node = document.body) {
  const result = await axe.run(node, {
    rules: {
      'color-contrast': { enabled: false },
      region: { enabled: false },
      'landmark-one-main': { enabled: false },
      'page-has-heading-one': { enabled: false }
    }
  })
  const lines = result.violations.map((v) => `${v.id}: ${v.help}\n  ${v.nodes.map((n) => n.target.join(' ')).join('\n  ')}`)
  if (lines.length) throw new Error(`접근성 위반 ${lines.length}건\n${lines.join('\n')}`)
}

/* 키 이벤트를 보낸다. 컴포넌트는 key 값만 보므로 key 만 채운다 */
export function key(el, k, opts = {}) {
  el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...opts }))
}
