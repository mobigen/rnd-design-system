<template>
  <!--
    컴포넌트 이름이 적힌 도형들이 화면에 들어오는 순간 위에서 떨어져 튕긴 뒤 바닥에 쌓인다.
    도형마다 해당 컴포넌트 문서로 가는 링크다. 크기와 위치는 영역 폭(cqw)에 비례해 화면이 좁아도 같은 모양으로 쌓인다
  -->
  <div ref="root" class="shape-drop-wrap relative w-full" :class="{ 'is-dropped': dropped }">
    <div
      class="shape-drop relative flex w-full flex-col overflow-hidden rounded-2xl"
      :class="{ 'has-cursor': cursor.on }"
      :style="{ '--mx': `${cursor.x}px`, '--my': `${cursor.y}px` }"
      @pointermove="moveCursor"
      @pointerleave="cursor.on = false"
    >
      <!-- 위쪽 소개 영역(제목, 설명). 도형은 이 뒤로 떨어져 아래 무대에 쌓인다 -->
      <div class="shape-hero relative px-[4cqw] pt-[4cqw]">
        <slot />
      </div>
      <!-- 도형이 쌓이는 무대. 도형 좌표(cqw)는 이 무대의 왼쪽 아래가 기준이다 -->
      <div class="shape-stage relative w-full">
        <a
          v-for="s in shapes"
          :key="s.label"
          :href="withBase(s.link)"
          class="shape-item absolute no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          :style="{ '--left': s.left, '--bottom': s.bottom, '--w': s.w, '--h': s.h, '--rot': s.rot, '--from': s.from, '--delay': s.delay }"
        >
          <span
            class="shape-push"
            :class="s.push ? ['push', s.push.kind ?? 'nudge'] : null"
            :style="
              s.push
                ? {
                    '--px': s.push.px,
                    '--py': s.push.py ?? '0cqw',
                    '--pr': s.push.pr,
                    '--rend': s.push.rend ?? '0deg',
                    '--pdelay': s.push.delay
                  }
                : null
            "
          >
            <span class="shape-body flex items-center justify-center text-center font-semibold leading-tight" :class="[s.shape, s.color]">
              {{ s.label }}
            </span>
          </span>
        </a>
        <span
          v-for="(d, i) in dots"
          :key="i"
          aria-hidden="true"
          class="shape-item shape-dot absolute"
          :style="{
            '--left': d.left,
            '--bottom': d.bottom ?? '0cqw',
            '--w': d.w,
            '--h': d.w,
            '--rot': d.rot ?? '0deg',
            '--from': '0deg',
            '--delay': d.delay,
            '--z': d.z
          }"
        >
          <span
            class="dot-knock"
            :class="{ knock: d.knock }"
            :style="d.knock ? { '--dx': d.knock.dx, '--kh': d.knock.kh, '--spin': d.knock.spin, '--kdelay': d.knock.delay } : null"
          >
            <span
              class="shape-body"
              :class="[d.shape, d.color, { 'dot-hop': d.hop }]"
              :style="d.hop ? { '--hop-delay': d.hopDelay } : null"
            />
          </span>
        </span>

        <!-- 도형 사이 가운데 링크. 도형이 다 쌓인 뒤 나타난다 -->
        <a
          :href="withBase('/components/')"
          class="shape-more absolute left-1/2 bottom-[10cqw] -translate-x-1/2 inline-flex items-center gap-[0.6cqw] whitespace-nowrap font-semibold text-text-primary no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
        >
          <span class="shape-more-text">전체 컴포넌트 보기</span>
          <ArrowRight class="shape-more-arrow" aria-hidden="true" :stroke-width="2.25" />
        </a>
      </div>
    </div>

    <!-- 함께 작업하는 듯한 포인터. 마우스가 상자 안에 있으면 기본 포인터 대신 따라다닌다(마우스를 쓰는 화면에서만) -->
    <div
      aria-hidden="true"
      class="shape-cursor pointer-events-none absolute left-0 top-0"
      :class="{ on: cursor.on, press: cursor.press }"
      :style="{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }"
    >
      <svg class="shape-cursor-arrow" viewBox="0 0 24 24" width="22" height="22">
        <path d="M3 2l18 7.5-8 2.5-2.5 8z" fill="currentColor" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round" />
      </svg>
      <span class="shape-cursor-label">You</span>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { withBase } from 'vitepress'
import { ArrowRight } from '@lucide/vue'

/*
 * 쌓였을 때 서로 겹치지 않도록 자리를 계산해 두었다. 영역은 폭 100 × 높이 30 (cqw)이고, 가운데 x 40.5~59.5 는 링크 자리라 비워 둔다.
 *   왼쪽: Dialog(바닥, 높이 16.5)에 Select·Calendar(합쳐서 높이 12.1)·Badge 묶음이 붙어 있다. Toast 는 Dialog 위에 떨어졌다가
 *         오른쪽 모서리를 넘어 5 정도 낮은 Calendar 윗면(Badge 왼쪽)으로 굴러 떨어진다
 *   오른쪽: Button(바닥), Tabs(바닥, 오른쪽으로 기움) 위에 Avatar(비탈을 미끄러져 Data Table 에 기댐), Data Table(바닥)
 * 닿는 시각은 delay + 0.71s 이고, 아래에 깔리는 도형이 먼저 닿는다.
 *
 * push: 쌓인 뒤 한 번 더 움직이는 동작. 처음엔 (px, py)만큼 비켜 있고 pr 만큼 덜 돌아가 있다가, push.delay + 0.8s 에 제자리로 간다.
 *   nudge: 옆에 내려앉은 도형에 밀림. Button ← Tabs, Select ← Dialog, Tabs ← Data Table, Calendar ← Toast(흔들림)
 *   roll:  Toast 가 기운 Dialog 윗면에서 모서리를 넘어 한 면(72°)만큼 천천히 굴러 Calendar 위로 내려앉음. 회전은 바깥(rot 0)이 아니라 여기서 pr → rend 로 준다.
 *          바깥에서 돌리면 비켜 있는 방향(px, py)까지 같이 돌아가 엉뚱한 곳에서 출발한다
 *   tip:   Toast 가 Dialog 위에 떨어지는 순간 그 무게로 Dialog 가 시계 방향으로 기울고, 그 비탈을 따라 Toast 가 오른쪽으로
 *          굴러 떨어진다. Toast 가 떠나면 Dialog 는 반동으로 돌아와 멈춘다
 *   rock:  Badge 가 Calendar 위에 내려앉으며 좌우로 흔들리다 멈춤
 *   slide: Avatar 가 Tabs 의 기울기를 따라 오른쪽 아래로 굴러 내려가 Data Table 에 기댐
 */
const shapes = [
  {
    label: 'Button',
    link: '/components/AButton',
    shape: 'circle',
    color: 'c-yellow',
    left: '61cqw',
    bottom: '0cqw',
    w: '17cqw',
    h: '17cqw',
    rot: '0deg',
    from: '0deg',
    delay: '0.1s',
    push: { px: '1.6cqw', pr: '18deg', delay: '0.21s' }
  },
  {
    label: 'Select',
    link: '/components/ASelect',
    shape: 'pill',
    color: 'c-blue',
    left: '16.9cqw',
    bottom: '0cqw',
    w: '18cqw',
    h: '6.5cqw',
    rot: '0deg',
    from: '25deg',
    delay: '0.2s',
    push: { px: '-1.2cqw', pr: '-3deg', delay: '0.26s' }
  },
  {
    label: 'Tabs',
    link: '/components/ALineTabs',
    shape: 'square',
    color: 'c-teal',
    left: '79cqw',
    bottom: '0.65cqw',
    w: '10cqw',
    h: '10cqw',
    rot: '8deg',
    from: '30deg',
    delay: '0.3s',
    push: { px: '1cqw', pr: '6deg', delay: '0.36s' }
  },
  {
    label: 'Dialog',
    link: '/components/ADialog',
    shape: 'hexagon',
    color: 'c-primary',
    left: '1cqw',
    bottom: '0cqw',
    w: '18cqw',
    h: '16.5cqw',
    rot: '0deg',
    from: '-30deg',
    delay: '0.35s',
    push: { kind: 'tip', px: '0cqw', pr: '0deg', delay: '0.76s' }
  },
  {
    label: 'Data Table',
    link: '/components/ADataTable',
    shape: 'rect',
    color: 'c-indigo',
    left: '90.5cqw',
    bottom: '0cqw',
    w: '7cqw',
    h: '13cqw',
    rot: '0deg',
    from: '-25deg',
    delay: '0.45s'
  },
  {
    label: 'Calendar',
    link: '/components/ACalendar',
    shape: 'rect',
    color: 'c-pink',
    left: '20cqw',
    bottom: '6.6cqw',
    w: '14.9cqw',
    h: '5.5cqw',
    rot: '0deg',
    from: '-60deg',
    delay: '0.5s',
    push: { px: '0cqw', pr: '-3deg', delay: '1.56s' }
  },
  {
    label: 'Badge',
    link: '/components/ABadge',
    shape: 'square',
    color: 'c-primary-soft',
    left: '27.95cqw',
    bottom: '12.45cqw',
    w: '6.5cqw',
    h: '6.5cqw',
    rot: '6deg',
    from: '-40deg',
    delay: '0.75s',
    push: { kind: 'rock', px: '0cqw', pr: '0deg', delay: '0.66s' }
  },
  {
    label: 'Toast',
    link: '/components/AToast',
    shape: 'pentagon',
    color: 'c-orange',
    left: '20.2cqw',
    bottom: '11.85cqw',
    w: '7cqw',
    h: '7cqw',
    rot: '0deg',
    from: '50deg',
    delay: '0.85s',
    push: { kind: 'roll', px: '-12.2cqw', py: '-4.65cqw', pr: '0deg', rend: '72deg', delay: '0.8s' }
  },
  {
    label: 'Avatar',
    link: '/components/AAvatar',
    shape: 'circle',
    color: 'c-primary-mid',
    left: '83.4cqw',
    bottom: '10.5cqw',
    w: '7cqw',
    h: '7cqw',
    rot: '0deg',
    from: '0deg',
    delay: '0.95s',
    push: { kind: 'slide', px: '-5.4cqw', py: '-0.76cqw', pr: '-88deg', delay: '0.95s' }
  }
]

/*
 * 작은 조각. 두 종류다.
 * - 치여서 튕겨 나가는 조각(knock): 큰 도형보다 먼저 떨어져 있다가, 큰 도형이 내려앉는 순간 옆으로 포물선을 그리며 튕겨 나가
 *   바닥에서 한 번 더 튄 뒤 제자리에서 몇 번 통통 튀다 멈춘다. knock.delay = (큰 도형이 닿는 시각) - 0.8s
 *   spin 은 마지막에 1.12배가 되므로 360°의 배수 ÷ 1.12 로 둔다. 거꾸로 멈추면 통통 뛰는 방향이 아래로 뒤집힌다
 *   튕겨 나간 뒤 자리(left + dx × 1.1): 노란 원 56, 진한 사각형 42.4, 파란 원 49, 삼각형 97.7. 모두 링크 아래 바닥
 * - 얹히거나 끼는 조각: 큰 도형이 다 쌓인 뒤 틈이나 윗면에 내려앉는다. 다른 도형과 겹치지 않는 자리다
 */
const dots = [
  {
    shape: 'circle',
    color: 'c-yellow',
    left: '66cqw',
    w: '2.4cqw',
    delay: '0s',
    z: 3,
    knock: { dx: '-9.1cqw', kh: '10cqw', spin: '-321.43deg', delay: '0.01s' },
    hop: true,
    hopDelay: '1.6s'
  },
  {
    shape: 'square',
    color: 'c-primary',
    left: '30cqw',
    w: '2.6cqw',
    delay: '0.05s',
    z: 3,
    knock: { dx: '14cqw', kh: '13cqw', spin: '321.43deg', delay: '0.11s' },
    hop: true,
    hopDelay: '1.7s'
  },
  {
    shape: 'circle',
    color: 'c-primary-mid',
    left: '82cqw',
    w: '2.6cqw',
    delay: '0.15s',
    z: 3,
    knock: { dx: '-30cqw', kh: '18cqw', spin: '-642.86deg', delay: '0.21s' },
    hop: true,
    hopDelay: '1.8s'
  },
  {
    shape: 'triangle',
    color: 'c-pink',
    left: '93cqw',
    w: '2.2cqw',
    delay: '0.1s',
    z: 3,
    knock: { dx: '4.3cqw', kh: '6cqw', spin: '321.43deg', delay: '0.36s' }
  },
  /* Toast 가 굴러 내려간 뒤 비어 있는 Dialog 윗면 */
  { shape: 'circle', color: 'c-teal', left: '7cqw', bottom: '16.7cqw', w: '2.1cqw', delay: '1.8s', z: 2 },
  /* Button 과 Tabs 사이 바닥 틈 */
  { shape: 'square', color: 'c-pink', left: '75.2cqw', w: '1.9cqw', rot: '-10deg', delay: '1s', z: 2 },
  /* Dialog 오른쪽 아래 비탈과 Select 사이 바닥 틈 */
  { shape: 'circle', color: 'c-yellow', left: '15.6cqw', w: '1.5cqw', delay: '1.2s', z: 2 },
  /* Data Table 윗면 */
  { shape: 'square', color: 'c-orange', left: '92.5cqw', bottom: '13.3cqw', w: '2.2cqw', rot: '12deg', delay: '1.15s', z: 2 }
]

/* 영역이 화면에 들어올 때 한 번만 떨어뜨린다 */
/* 따라다니는 포인터. 위치는 바깥 틀 기준(px)이고, 손가락 터치에서는 쓰지 않는다 */
const cursor = reactive({ on: false, x: 0, y: 0, press: false })
function moveCursor(e) {
  if (e.pointerType !== 'mouse') return
  const r = root.value.getBoundingClientRect()
  cursor.x = e.clientX - r.left
  cursor.y = e.clientY - r.top
  cursor.on = true
  /* 링크 위에 있으면 살짝 커져 누를 수 있다는 것을 알린다 */
  cursor.press = !!e.target.closest?.('a')
}

const root = ref(null)
const dropped = ref(false)
let observer
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        dropped.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.35 }
  )
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
/* 크기 기준(cqw)은 바깥 틀이 잡는다 */
.shape-drop-wrap {
  container-type: inline-size;
}
/* 위쪽은 맑은 연한 파랑(Primary 50을 70% 농도로), 아래로 갈수록 흰색이 되는 배경 */
.shape-drop {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--color-primary-50) 70%, var(--color-bg-surface)) 0%,
    var(--color-bg-surface) 100%
  );
}
/* 다크 테마에서는 밝은 하늘색 대신 짙은 남색을 조금만 섞어 배경과 어우러지게 한다 */
:root[data-theme='dark'] .shape-drop {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--color-primary-700) 45%, var(--color-bg-surface)) 0%,
    var(--color-bg-surface) 100%
  );
}
/*
 * 점 모눈 무늬. 위쪽 소개 영역 둘레에 깔고 아래로 갈수록 흐려져 도형이 쌓이는 곳은 깨끗하게 둔다.
 * 마우스 포인터 둘레(반지름 140px)의 점은 한 단계 진하게 보인다
 */
.shape-drop::before,
.shape-drop::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: radial-gradient(circle, var(--dot-color) 1.3px, transparent 1.7px);
  background-size: 24px 24px;
  background-position: 12px 12px;
}
/* 평소에는 기본 테두리 색을 절반쯤 배경에 섞어 은은하게 둔다 */
.shape-drop::before {
  --dot-color: color-mix(in srgb, var(--color-border-default) 50%, transparent);
  mask-image: linear-gradient(180deg, #000 0%, #000 35%, transparent 75%);
}
.shape-drop::after {
  --dot-color: var(--color-border-strong);
  opacity: 0;
  mask-image: radial-gradient(circle 140px at var(--mx) var(--my), #000 0%, transparent 100%);
  transition: opacity var(--duration-base) var(--easing-standard);
}
.shape-drop.has-cursor::after {
  opacity: 1;
}

/* 무대는 위쪽으로는 잘리지 않아 도형이 소개 영역 뒤를 지나 떨어지고, 아래와 양옆은 무대 경계에서 잘린다 */
.shape-stage {
  z-index: 1;
  aspect-ratio: 100 / 30;
  clip-path: inset(-200cqw 0 0 0);
}
.shape-hero {
  z-index: 5;
}

.shape-item {
  left: var(--left);
  bottom: var(--bottom);
  width: var(--w);
  height: var(--h);
  transform: translateY(-60cqw) rotate(var(--from));
}
.is-dropped .shape-item {
  /* 8초마다 반복: 떨어져 튕기며 쌓임(0~16%) → 머무름 → 바닥 아래로 빠짐(82~92%) → 잠시 비었다가 다시 떨어짐 */
  animation: shape-fall 8s var(--delay) infinite backwards;
}
@keyframes shape-fall {
  0% {
    transform: translateY(-60cqw) rotate(var(--from));
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  8.9% {
    transform: translateY(0) rotate(var(--rot));
    animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
  }
  11.7% {
    transform: translateY(-2.2cqw) rotate(calc(var(--rot) + 5deg));
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  14% {
    transform: translateY(0) rotate(var(--rot));
    animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
  }
  15.1% {
    transform: translateY(-0.6cqw) rotate(calc(var(--rot) - 1.5deg));
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  16.3%,
  82% {
    transform: translateY(0) rotate(var(--rot));
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  92%,
  100% {
    transform: translateY(45cqw) rotate(calc(var(--rot) + 25deg));
  }
}

.shape-push {
  display: block;
  width: 100%;
  height: 100%;
}
/* 부딪히는 순간(10%) 짧게 밀려나며 반대쪽으로 살짝 넘쳤다가 자리를 잡는다. 낙하와 같은 8초 주기 */
.is-dropped .shape-push.push {
  animation: shape-push 8s var(--pdelay) infinite both;
}
.is-dropped .shape-push.roll {
  animation-name: shape-roll;
}
.is-dropped .shape-push.rock {
  animation-name: shape-rock;
  transform-origin: 50% 100%;
}
.is-dropped .shape-push.tip {
  animation-name: shape-tip;
  /* 육각형 아래 변의 오른쪽 꼭짓점을 축으로 기운다 */
  transform-origin: 75% 100%;
}
.is-dropped .shape-push.slide {
  animation-name: shape-slide;
}
/* nudge: 부딪히는 순간(10%) 짧게 밀려나며 반대쪽으로 살짝 넘쳤다가 자리를 잡는다. 낙하와 같은 8초 주기 */
@keyframes shape-push {
  0%,
  10% {
    transform: translate(var(--px), var(--py)) rotate(var(--pr));
    animation-timing-function: cubic-bezier(0.2, 0.8, 0.3, 1);
  }
  12.5% {
    transform: translate(calc(var(--px) * -0.18), calc(var(--py) * -0.1)) rotate(calc(var(--pr) * -0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  14.5%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
}
/* roll: 모서리를 축으로 천천히 기울며 넘어가고(10~16.5%), 중력처럼 빨라지며 아래 도형 위로 내려앉아(19.5%) 한 번 작게 튄다 */
@keyframes shape-roll {
  0%,
  10% {
    transform: translate(var(--px), var(--py)) rotate(var(--pr));
    animation-timing-function: cubic-bezier(0.45, 0, 0.8, 0.5);
  }
  13.5% {
    transform: translate(calc(var(--px) * 0.84), calc(var(--py) - 0.8cqw)) rotate(calc(var(--pr) + (var(--rend) - var(--pr)) * 0.3));
    animation-timing-function: linear;
  }
  16.5% {
    transform: translate(calc(var(--px) * 0.6), calc(var(--py) - 0.4cqw)) rotate(calc(var(--pr) + (var(--rend) - var(--pr)) * 0.72));
    animation-timing-function: cubic-bezier(0.5, 0, 0.9, 0.6);
  }
  19.5% {
    transform: translate(0, 0) rotate(var(--rend));
    animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
  }
  20.7% {
    transform: translate(0.2cqw, -0.6cqw) rotate(calc(var(--rend) + 3deg));
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  22%,
  100% {
    transform: translate(0, 0) rotate(var(--rend));
  }
}
/* rock: 내려앉는 순간(10%) 바닥을 축으로 좌우로 흔들리다 점점 잦아들며 멈춘다 */
@keyframes shape-rock {
  0%,
  10% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.3, 0, 0.5, 1);
  }
  11.6% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.5, 1);
  }
  13.4% {
    transform: rotate(6deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.5, 1);
  }
  15% {
    transform: rotate(-3.5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.5, 1);
  }
  16.4% {
    transform: rotate(1.5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.5, 1);
  }
  17.6%,
  100% {
    transform: rotate(0deg);
  }
}
/* tip: 위에 얹힌 도형의 무게로 시계 방향으로 기울었다가(Toast 가 굴러 내려가는 동안 유지) 반동으로 돌아와 멈춘다 */
@keyframes shape-tip {
  0%,
  10% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0.7, 0.4, 1);
  }
  13% {
    transform: rotate(7deg);
  }
  15.5% {
    transform: rotate(6deg);
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 1);
  }
  18.2% {
    transform: rotate(-1.8deg);
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 1);
  }
  19.8% {
    transform: rotate(0.6deg);
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 1);
  }
  21%,
  100% {
    transform: rotate(0deg);
  }
}
/* slide: 비탈을 따라 점점 빨라지며 굴러 내려가 맞은편 도형에 닿고, 살짝 튕겨 돌아왔다 멈춘다 */
@keyframes shape-slide {
  0%,
  10% {
    transform: translate(var(--px), var(--py)) rotate(var(--pr));
    animation-timing-function: cubic-bezier(0.5, 0, 0.9, 0.55);
  }
  15% {
    transform: translate(0, 0) rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
  }
  16.2% {
    transform: translate(calc(var(--px) * 0.06), calc(var(--py) * 0.06)) rotate(calc(var(--pr) * 0.06));
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  17.4%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
}

/* 큰 도형은 작은 조각보다 앞, 치여서 튕겨 나가는 조각은 큰 도형보다 앞에 그린다 */
a.shape-item {
  z-index: 1;
}
.shape-dot {
  z-index: var(--z);
}
.dot-knock {
  display: block;
  width: 100%;
  height: 100%;
}
/* 큰 도형이 닿는 순간(10%) 포물선을 그리며 dx 만큼 튕겨 나가고, 바닥에서 한 번 더 작게 튄다. 8초 반복은 낙하와 같은 주기 */
.is-dropped .dot-knock.knock {
  animation: dot-knock 8s var(--kdelay) infinite both;
}
@keyframes dot-knock {
  0%,
  10% {
    transform: translate(0, 0) rotate(0deg);
  }
  11.6% {
    transform: translate(calc(var(--dx) * 0.25), calc(var(--kh) * -0.75)) rotate(calc(var(--spin) * 0.25));
  }
  13.1% {
    transform: translate(calc(var(--dx) * 0.5), calc(var(--kh) * -1)) rotate(calc(var(--spin) * 0.5));
  }
  14.7% {
    transform: translate(calc(var(--dx) * 0.75), calc(var(--kh) * -0.75)) rotate(calc(var(--spin) * 0.75));
  }
  16.2% {
    transform: translate(var(--dx), 0) rotate(var(--spin));
  }
  17.8% {
    transform: translate(calc(var(--dx) * 1.06), calc(var(--kh) * -0.22)) rotate(calc(var(--spin) * 1.08));
  }
  19.4%,
  100% {
    transform: translate(calc(var(--dx) * 1.1), 0) rotate(calc(var(--spin) * 1.12));
  }
}

/* 튕겨 나간 조각은 바닥에 자리 잡은 뒤 몇 번 통통 튀다 멈춘다. 닿을 때 납작해지고 떠오를 때 길쭉해진다 */
.is-dropped .dot-hop {
  transform-origin: 50% 100%;
  animation: dot-hop 8s var(--hop-delay) infinite;
}
/* 8초 주기 안에서 세 번 튀며 점점 낮아진 뒤 멈춘다(약 1.3초). 나머지 시간은 가만히 있다 */
@keyframes dot-hop {
  0% {
    transform: translateY(0) scale(1, 1);
    animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
  }
  1% {
    transform: translateY(0) scale(1.18, 0.82);
    animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
  }
  4.4% {
    transform: translateY(-5.5cqw) scale(0.94, 1.06);
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  7.8% {
    transform: translateY(0) scale(1.12, 0.88);
    animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
  }
  10.2% {
    transform: translateY(-2.6cqw) scale(0.97, 1.03);
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  12.6% {
    transform: translateY(0) scale(1.06, 0.94);
    animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
  }
  14.2% {
    transform: translateY(-1cqw) scale(1, 1);
    animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
  }
  15.8%,
  100% {
    transform: translateY(0) scale(1, 1);
  }
}

/* 도형 자체. 마우스를 올리면 고개를 끄덕이듯 살짝 들렸다 돌아온다 */
.shape-body {
  display: flex;
  width: 100%;
  height: 100%;
  padding: 0 0.8cqw;
  font-size: clamp(10px, 1.45cqw, 16px);
  transition:
    transform var(--duration-slow) var(--easing-standard),
    box-shadow var(--duration-slow) var(--easing-standard);
}
a.shape-item:hover .shape-body,
a.shape-item:focus-visible .shape-body {
  transform: translateY(-0.8cqw) rotate(-6deg) scale(1.04);
  box-shadow: 0 12px 24px -10px rgb(35 53 119 / 0.35);
}

.circle {
  border-radius: 9999px;
}
/* 네모 도형은 모서리를 둥글리지 않는다 */
.square {
  border-radius: 0;
}
.rect {
  border-radius: 0;
}
.pill {
  border-radius: 9999px;
}
.hexagon {
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
}
.pentagon {
  clip-path: polygon(50% 0, 100% 38%, 82% 100%, 18% 100%, 0 38%);
}
.triangle {
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}
/* clip-path 를 쓰는 도형은 그림자가 잘리므로 hover 때 그림자 대신 위치만 움직인다 */
a.shape-item:hover .hexagon,
a.shape-item:hover .pentagon {
  box-shadow: none;
}

/* 색: Primary 와 배지 분류 색(100 단계 면 + 700 글자)만 쓴다 */
.c-primary {
  background: var(--color-primary-600);
  color: var(--color-text-inverse);
}
.c-primary-mid {
  background: var(--color-primary-400);
  color: var(--color-text-inverse);
}
.c-primary-soft {
  background: var(--color-primary-200);
  color: var(--color-primary-800);
}
.c-blue {
  background: var(--color-blue-100);
  color: var(--color-blue-700);
}
.c-indigo {
  background: var(--color-indigo-100);
  color: var(--color-indigo-700);
}
.c-teal {
  background: var(--color-teal-100);
  color: var(--color-teal-700);
}
.c-yellow {
  background: var(--color-yellow-100);
  color: var(--color-yellow-700);
}
.c-orange {
  background: var(--color-orange-100);
  color: var(--color-orange-700);
}
.c-pink {
  background: var(--color-pink-100);
  color: var(--color-pink-700);
}

/* 가운데 링크. 마우스를 올리면 화살표가 오른쪽으로 끄덕인다 */
/* 가운데 링크. 글자와 화살표가 영역 폭에 비례해 줄어 좁은 화면에서도 도형 사이에 들어간다 */
.shape-more {
  font-size: clamp(11px, 2.1cqw, 20px);
  opacity: 0;
  transition: opacity var(--duration-slow) var(--easing-standard) 1.4s;
}
.is-dropped .shape-more {
  opacity: 1;
}
.shape-more-arrow {
  width: 1em;
  height: 1em;
}
/* 마우스를 올리면 밑줄이 그어지고 화살표가 오른쪽으로 끄덕인다 */
.shape-more-text {
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat;
  transition: background-size var(--duration-slow) var(--easing-standard);
}
.shape-more:hover .shape-more-text,
.shape-more:focus-visible .shape-more-text {
  background-size: 100% 2px;
}
.shape-more:hover .shape-more-arrow {
  animation: arrow-nod 0.6s var(--easing-standard);
}
@keyframes arrow-nod {
  40% {
    transform: translateX(5px);
  }
  70% {
    transform: translateX(-1px);
  }
}
/* 영역 폭이 아주 좁으면 도형 사이에 들어가지 않아 숨긴다 */
@container (max-width: 560px) {
  .shape-more {
    display: none;
  }
}

/* 따라다니는 포인터. 상자 안에서는 기본 포인터를 숨기고 이 포인터를 보여준다 */
@media (hover: hover) and (pointer: fine) {
  .shape-drop.has-cursor,
  .shape-drop.has-cursor * {
    cursor: none;
  }
}
/* 포인터 색. 토큰의 주황(Amber 600)은 어둡게 보여 더 밝고 선명한 주황을 따로 쓴다(이 장식에만 씀) */
.shape-cursor {
  --cursor-color: #ffa826;
  z-index: 20;
  opacity: 0;
  transition: opacity var(--duration-fast) var(--easing-standard);
}
.shape-cursor.on {
  opacity: 1;
}
/* 화살표 끝이 실제 포인터 위치에 오도록 왼쪽 위로 당긴다 */
.shape-cursor-arrow {
  display: block;
  margin: -3px 0 0 -3px;
  color: var(--cursor-color);
  filter: drop-shadow(0 1px 2px rgb(17 22 29 / 0.25));
  transform-origin: 3px 2px;
  transition: transform var(--duration-fast) var(--easing-standard);
}
.shape-cursor-label {
  position: absolute;
  left: 18px;
  top: 18px;
  padding: 2px 10px;
  border-radius: 9999px;
  background: var(--cursor-color);
  color: #1f1a12;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.5;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgb(17 22 29 / 0.18);
  transition: transform var(--duration-fast) var(--easing-standard);
}
.shape-cursor.press .shape-cursor-arrow {
  transform: scale(1.15);
}
.shape-cursor.press .shape-cursor-label {
  transform: translate(2px, 2px);
}

/* 동작 줄이기 설정이면 처음부터 쌓인 모습으로 보여준다 */
@media (prefers-reduced-motion: reduce) {
  .shape-item,
  .is-dropped .shape-item {
    animation: none;
    transform: rotate(var(--rot));
  }
  .shape-body {
    transition: none;
  }
  .shape-more {
    opacity: 1;
    transition: none;
  }
  .shape-more:hover .shape-more-arrow {
    animation: none;
  }
  .is-dropped .dot-hop,
  .is-dropped .dot-knock.knock,
  .is-dropped .shape-push.push,
  .is-dropped .shape-push.rock,
  .is-dropped .shape-push.tip {
    animation: none;
  }
}
</style>
