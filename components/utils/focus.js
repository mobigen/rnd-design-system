import { watch, nextTick, onBeforeUnmount } from 'vue'

export const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * 목록형 위젯(메뉴·리스트박스·탭)의 방향키 이동. container 안에서 selector 에 맞는
 * 항목들 사이로 포커스를 옮긴다. 처리한 키면 true 를 돌려준다.
 */
export function moveFocus(event, container, selector, { horizontal = false } = {}) {
  if (!container) return false
  const items = [...container.querySelectorAll(selector)].filter((el) => !el.disabled)
  if (!items.length) return false
  const prevKey = horizontal ? 'ArrowLeft' : 'ArrowUp'
  const nextKey = horizontal ? 'ArrowRight' : 'ArrowDown'
  const current = items.indexOf(document.activeElement)
  let target
  if (event.key === nextKey) target = current < 0 ? 0 : (current + 1) % items.length
  else if (event.key === prevKey) target = current < 0 ? items.length - 1 : (current - 1 + items.length) % items.length
  else if (event.key === 'Home') target = 0
  else if (event.key === 'End') target = items.length - 1
  else return false
  event.preventDefault()
  items[target].focus()
  return true
}

/*
 * 겹쳐 뜨는 오버레이(모달·팝오버)의 순서. Escape 와 Tab 가두기는 맨 위 오버레이만 처리해야
 * 모달 안의 팝오버, 모달 위의 모달에서 키 한 번에 여러 겹이 함께 닫히지 않는다.
 */
const layers = []
export function pushLayer() {
  const token = Symbol('layer')
  layers.push(token)
  return token
}
export function popLayer(token) {
  const i = layers.indexOf(token)
  if (i >= 0) layers.splice(i, 1)
}
export function isTopLayer(token) {
  return layers[layers.length - 1] === token
}

/* 모달이 떠 있는 동안 배경 스크롤을 막는다. 스크롤바가 사라지며 화면이 밀리지 않게 그 폭만큼 여백을 준다. */
let scrollLocks = 0
let savedBodyStyle = null
function lockScroll() {
  if (scrollLocks++ > 0) return
  const body = document.body
  savedBodyStyle = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
  const scrollbar = window.innerWidth - document.documentElement.clientWidth
  if (scrollbar > 0) body.style.paddingRight = `${(parseFloat(getComputedStyle(body).paddingRight) || 0) + scrollbar}px`
  body.style.overflow = 'hidden'
}
function unlockScroll() {
  if (scrollLocks === 0 || --scrollLocks > 0) return
  document.body.style.overflow = savedBodyStyle.overflow
  document.body.style.paddingRight = savedBodyStyle.paddingRight
  savedBodyStyle = null
}

/**
 * 모달 포커스 관리. 열리면 패널 안 첫 포커스 가능 요소(없으면 패널)로 포커스를 옮기고,
 * Tab 이 패널 밖으로 나가지 않게 가두며, Escape 로 onEscape 를 부르고,
 * 닫히면 열기 전에 포커스가 있던 요소로 되돌린다. 열려 있는 동안 배경 스크롤을 막는다.
 */
export function useModalFocus(isOpen, panelRef, onEscape) {
  let previous = null
  let token = null

  function onKeydown(event) {
    const panel = panelRef.value
    if (!panel || !isTopLayer(token)) return
    // 안쪽 위젯(콤보박스·메뉴)이 Escape 를 먼저 처리했으면 stopPropagation 으로 여기까지 오지 않는다
    if (event.key === 'Escape') {
      onEscape()
      return
    }
    if (event.key !== 'Tab') return
    const items = [...panel.querySelectorAll(FOCUSABLE)]
    if (!items.length) {
      event.preventDefault()
      panel.focus()
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (event.shiftKey && (active === first || !panel.contains(active))) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
      event.preventDefault()
      first.focus()
    }
  }

  function release() {
    if (!token) return
    document.removeEventListener('keydown', onKeydown)
    popLayer(token)
    token = null
    unlockScroll()
  }

  watch(
    isOpen,
    (open) => {
      if (typeof document === 'undefined') return
      if (open) {
        if (token) return
        previous = document.activeElement
        token = pushLayer()
        lockScroll()
        document.addEventListener('keydown', onKeydown)
        nextTick(() => {
          const panel = panelRef.value
          if (!panel) return
          const first = panel.querySelector(FOCUSABLE)
          ;(first ?? panel).focus()
        })
      } else {
        release()
        if (previous && typeof previous.focus === 'function') previous.focus()
        previous = null
      }
    },
    { immediate: true }
  )
  onBeforeUnmount(release)
}
