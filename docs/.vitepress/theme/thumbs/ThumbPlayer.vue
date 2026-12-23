<template>
  <div ref="box" class="relative h-full w-full overflow-hidden">
    <!-- 무대. 최소 320x180 을 확보하고 칸 크기에 맞게 줄인다. inert 라 사용자가 누르거나 Tab 으로 들어오지 않는다 -->
    <div
      ref="stage"
      inert
      class="absolute top-1/2 left-1/2 font-sans"
      :style="{ width: size.w + 'px', height: size.h + 'px', transform: `translate(-50%, -50%) scale(${scale})` }"
    >
      <Scene />
      <!-- 가짜 커서. 화살표 끝이 (x, y) 에 오도록 그린다 -->
      <span
        class="thumb-cursor pointer-events-none absolute top-0 left-0 z-10"
        :class="{ 'is-visible': cursor.visible, 'is-pressed': cursor.pressed }"
        :style="{ transform: `translate(${cursor.x}px, ${cursor.y}px)`, transitionDuration: cursor.dur + 'ms' }"
        aria-hidden="true"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" class="thumb-cursor-icon">
          <path
            d="M4.04 2.79a.75.75 0 0 1 .82-.15l15.5 6.5a.75.75 0 0 1-.06 1.4l-6.48 2.3-2.3 6.48a.75.75 0 0 1-1.4.06l-6.5-15.5a.75.75 0 0 1 .42-1.09z"
            fill="currentColor"
            stroke="var(--color-bg-surface)"
            stroke-width="1.5"
          />
        </svg>
      </span>
    </div>
  </div>
</template>

<script setup>
/**
 * All Components 카드의 움직이는 썸네일. 정의(thumbs/defs.js)의 대본대로 가짜 커서가 움직이고 누르며
 * 실제 컴포넌트의 상태를 바꾼다. 끝나면 처음 상태로 돌아가 반복한다.
 * 화면에 보일 때만 재생하고, 움직임 줄이기 설정이면 재생하지 않고 처음 장면만 보여 준다.
 */
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'

const props = defineProps({ def: { type: Object, required: true } })

const W = 320
const H = 180
const box = ref(null)
const stage = ref(null)
const scale = ref(1)
/* 무대의 실제 크기. 칸 비율이 16:9 가 아니면 남는 쪽으로 무대를 넓혀, 위아래나 좌우에 빈 띠가 생기지 않게 한다 */
const size = reactive({ w: W, h: H })

const state = reactive(props.def.state ? props.def.state() : {})
const cursor = reactive({ x: W - 30, y: H - 20, visible: false, pressed: false, dur: 600 })
const Scene = () => props.def.view(state)

/* 무대 안 data-t 이름으로 요소를 찾는다 */
const el = (t) => stage.value?.querySelector(`[data-t="${t}"]`)

/* 요소 가운데의 무대 좌표. 무대가 줄어 있으므로 비율로 되돌린다 */
function centerOf(t) {
  const target = el(t)
  if (!target || !stage.value) return null
  const s = stage.value.getBoundingClientRect()
  const r = target.getBoundingClientRect()
  const k = s.width / size.w
  return { x: (r.left - s.left + r.width / 2) / k, y: (r.top - s.top + r.height / 2) / k }
}

let alive = true
let visible = false
const sleep = async (ms) => {
  const end = Date.now() + ms
  while (alive && Date.now() < end) await new Promise((r) => setTimeout(r, Math.min(50, end - Date.now())))
  /* 화면 밖이면 보일 때까지 멈춘다 */
  while (alive && !visible) await new Promise((r) => setTimeout(r, 200))
}

async function move(t, dur = 650) {
  const p = centerOf(t)
  if (!p) return
  cursor.dur = cursor.visible ? dur : 0
  cursor.visible = true
  cursor.x = p.x - 3
  cursor.y = p.y - 2
  await sleep(dur)
}

async function click(t) {
  if (t) await move(t)
  cursor.pressed = true
  await sleep(150)
  cursor.pressed = false
  await sleep(120)
}

/* 요소의 무대 좌표 상자. 띄우는 면을 누른 버튼 바로 아래에 맞출 때 쓴다 */
function boxOf(t) {
  const target = el(t)
  if (!target || !stage.value) return null
  const s = stage.value.getBoundingClientRect()
  const r = target.getBoundingClientRect()
  const k = s.width / size.w
  return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k }
}

/* 입력칸 DOM 에 글자를 한 자씩 넣는다. v-model 이 없는 컴포넌트(검색 목록 등)용 */
function setInput(t, text) {
  const target = el(t)
  const input = target?.matches('input, textarea') ? target : target?.querySelector('input, textarea')
  if (!input) return
  input.value = text
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

const api = { el, box: boxOf, setInput, sleep, stageEl: () => stage.value }

async function exec(step) {
  const [kind, ...a] = step
  if (kind === 'move') return move(a[0], a[1])
  if (kind === 'click') {
    await click(a[0])
    if (a[1]) a[1](state, api)
    return
  }
  if (kind === 'do') return a[0](state, api)
  if (kind === 'wait') return sleep(a[0])
  if (kind === 'hide') {
    cursor.visible = false
    return sleep(300)
  }
  if (kind === 'type') {
    const [key, text, speed = 90] = a
    for (let i = 1; i <= text.length; i++) {
      state[key] = text.slice(0, i)
      await sleep(speed)
    }
    return
  }
  if (kind === 'typeDom') {
    const [t, text, speed = 110] = a
    for (let i = 1; i <= text.length; i++) {
      setInput(t, text.slice(0, i))
      await sleep(speed)
    }
  }
}

async function loop() {
  await sleep(400 + Math.random() * 800)
  while (alive) {
    for (const step of props.def.script ?? []) {
      if (!alive) return
      await exec(step)
    }
    await sleep(props.def.rest ?? 1400)
    cursor.visible = false
    await sleep(300)
    if (props.def.state) Object.assign(state, props.def.state())
    props.def.reset?.(state, api)
    cursor.x = size.w - 30
    cursor.y = size.h - 20
    await sleep(500)
  }
}

function fit() {
  if (!box.value) return
  const bw = box.value.clientWidth
  const bh = box.value.clientHeight
  scale.value = Math.min(bw / W, bh / H)
  size.w = bw / scale.value
  size.h = bh / scale.value
}

let resizeObserver
let viewObserver
onMounted(() => {
  fit()
  resizeObserver = new ResizeObserver(fit)
  resizeObserver.observe(box.value)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  viewObserver = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
  viewObserver.observe(box.value)
  loop()
})
onBeforeUnmount(() => {
  alive = false
  resizeObserver?.disconnect()
  viewObserver?.disconnect()
})
</script>

<style scoped>
.thumb-cursor {
  opacity: 0;
  color: var(--color-text-primary);
  transition-property: transform, opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  filter: drop-shadow(0 1px 1px rgb(0 0 0 / 0.25));
}
.thumb-cursor.is-visible {
  opacity: 1;
}
.thumb-cursor-icon {
  transition: transform 120ms ease;
  transform-origin: 4px 3px;
}
.thumb-cursor.is-pressed .thumb-cursor-icon {
  transform: scale(0.78);
}
</style>
