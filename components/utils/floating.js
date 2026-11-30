import { ref, watch, nextTick, onBeforeUnmount } from 'vue'

/**
 * 트리거 옆에 뜨는 패널의 위치 계산. 패널은 <Teleport to="body"> 로 내보내고 반환된 style 을 붙여 fixed 로 배치한다.
 * overflow 조상 안에서도 잘리지 않고, 뷰포트 밖으로 나가지 않게 가로는 clamp, 세로는 자리가 없으면 반대쪽으로 뒤집는다.
 *
 * @param triggerRef 기준 요소 ref (요소 또는 컴포넌트)
 * @param panelRef   패널 요소 ref
 * @param isOpen     열림 여부 getter
 * @param options    placement: 'bottom-start' | 'bottom-end' | 'bottom' | 'top-start' | 'top-end' | 'top' (getter 가능), offset: 간격(px), padding: 뷰포트 여백(px)
 * @returns { style, update, placement } — style 은 { position, left, top, maxHeight } 객체 ref, placement 는 뒤집힌 뒤의 실제 방향.
 *          maxHeight 는 고른 방향에 남은 뷰포트 높이다. 패널에 overflow-y-auto 를 주면 긴 목록이 화면 안에서 스크롤된다
 */
export function useFloating(triggerRef, panelRef, isOpen, options = {}) {
  const style = ref({ position: 'fixed', left: '0px', top: '0px', visibility: 'hidden' })
  const placement = ref('bottom-start')
  const el = (r) => r.value?.$el ?? r.value

  function update() {
    const trigger = el(triggerRef)
    const panel = el(panelRef)
    if (!trigger || !panel) return
    const wanted = (typeof options.placement === 'function' ? options.placement() : options.placement) ?? 'bottom-start'
    const offset = options.offset ?? 6
    const padding = options.padding ?? 8
    const t = trigger.getBoundingClientRect()
    const w = panel.offsetWidth
    /* 이전에 걸린 maxHeight 와 무관하게 내용 전체 높이로 판단한다 */
    const h = panel.scrollHeight + (panel.offsetHeight - panel.clientHeight)
    const vw = window.innerWidth
    const vh = window.innerHeight

    let [side, align = 'center'] = wanted.split('-')
    const roomBelow = vh - t.bottom - offset - padding
    const roomAbove = t.top - offset - padding
    if (side === 'bottom' && h > roomBelow && roomAbove > roomBelow) side = 'top'
    else if (side === 'top' && h > roomAbove && roomBelow > roomAbove) side = 'bottom'

    let left = align === 'start' ? t.left : align === 'end' ? t.right - w : t.left + t.width / 2 - w / 2
    left = Math.min(Math.max(left, padding), Math.max(padding, vw - w - padding))
    /* 고른 쪽에 남은 높이까지만 쓰고, 넘치면 패널 안에서 스크롤한다(패널에 overflow-y-auto 필요) */
    const room = Math.max(120, side === 'bottom' ? roomBelow : roomAbove)
    const shown = Math.min(h, room)
    const top = side === 'bottom' ? t.bottom + offset : t.top - offset - shown

    placement.value = align === 'center' ? side : `${side}-${align}`
    style.value = { position: 'fixed', left: `${Math.round(left)}px`, top: `${Math.round(top)}px`, maxHeight: `${Math.round(room)}px` }
  }

  let bound = false
  function bind() {
    if (bound) return
    bound = true
    window.addEventListener('resize', update)
    /* scroll 은 버블링하지 않으므로 capture 로 모든 스크롤 조상을 한 번에 잡는다 */
    window.addEventListener('scroll', update, { capture: true, passive: true })
  }
  function unbind() {
    if (!bound) return
    bound = false
    window.removeEventListener('resize', update)
    window.removeEventListener('scroll', update, { capture: true })
  }

  watch(
    isOpen,
    (open) => {
      if (typeof window === 'undefined') return
      if (open) {
        style.value = { position: 'fixed', left: '0px', top: '0px', visibility: 'hidden' }
        bind()
        nextTick(update)
      } else unbind()
    },
    { immediate: true }
  )
  onBeforeUnmount(unbind)

  return { style, update, placement }
}
