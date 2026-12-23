<!-- 생성 파일: npm run build:ai. 원본은 ai-src/patterns, docs/.vitepress/theme/demos/patterns -->

# 상단 메뉴형 레이아웃

위쪽 글로벌 메뉴와 넓은 본문으로 된 앱 전체 틀. 큰 기능 영역이 5개 안팎인 서비스의 기준 예시다. 새 화면은 이 구성과 코드에서 시작하고, 데이터와 문구만 바꾼다.

## 쓰는 경우

- 큰 기능 영역이 5개 안팎이고 하위 메뉴가 적은 서비스
- 표, 대시보드처럼 본문을 넓게 써야 하는 조회, 분석 중심 서비스

## 화면 구성

1. 전체: `flex flex-col min-h-screen bg-bg-surface`
2. 위쪽 막대: `flex items-center gap-10 h-16 px-(--layout-margin) border-b border-border-subtle`
3. 막대 왼쪽: 서비스 표시(남색 마크 `bg-nav-bg` 와 이름 `text-md font-semibold`), 이어서 `ANavigationMenu`
4. 막대 오른쪽(`ml-auto`): 알림 `AButton variant="ghost" icon-only`, 계정 `ADropdownMenu align="end"`
5. 본문: `flex flex-col gap-8 px-(--layout-margin) py-8`. 화면 예시의 내용이 들어간다

## 규칙

- 실제 앱의 가장 바깥 요소에는 `min-w-(--bp-min)`(1280px)을 준다. 이보다 좁은 화면은 가로 스크롤로 둔다. 화면 예시 코드는 문서 상자 안에 그려지므로 이 값이 없다.
- 위쪽 막대는 흰 면이다. 브랜드 색은 서비스 마크에만 쓴다. `ANavigationMenu` 가 흰 면에 맞춰 그려지기 때문이다.
- 주 메뉴는 `ANavigationMenu` 를 쓰고 `ariaLabel="주 메뉴"` 를 준다. 하위 메뉴는 `children` 으로 열고, 하위 항목에도 `value` 를 준다.
- `v-model` 은 현재 라우트에서 계산하고, 이동은 `select` 이벤트에서 `router.push` 로 한다. `href` 와 `select` 이동을 함께 쓰지 않는다.
- 계정 메뉴는 `variant="ghost"` 로 테두리를 빼고, 트리거 슬롯에는 `AAvatar size="sm"`(사진이 있으면 `src`)과 이름만 넣는다. 트리거 버튼은 컴포넌트가 그리므로 `AButton` 을 넣지 않는다.
- 알림은 `APopover`(`align="end"`, `placement="bottom"`)로 연다. 트리거 `AButton` 에 `aria-haspopup="dialog"`, `aria-expanded` 를 주고, 패널은 `role="dialog"` 와 `aria-label` 을 준다.
- 읽지 않은 알림이 있으면 종 위에 `bg-status-danger-solid` 점을 찍는다. 점은 `aria-hidden` 으로 두고 개수는 버튼 이름("알림, 읽지 않은 알림 2개")으로 읽어 준다.
- 알림 항목은 누가 무엇을 했는지 한 문장, 대상 과제, 과제 번호와 상태 순으로 쓴다. 날짜 묶음(오늘, 이번 주, 이전)으로 나누고 읽지 않은 항목은 오른쪽 점으로 표시한다.
- 로그아웃처럼 다른 성격의 항목은 `sections` 의 다른 구획으로 나눈다.
- 막대 안 버튼은 `size="md"` 로 맞춘다.
- 메뉴가 6개를 넘거나 묶음이 필요해지면 사이드바형 레이아웃으로 바꾼다.

## 흔한 실수

- 주 메뉴를 `AMenubar` 나 `ALineTabs` 로 만든다 → 페이지 이동은 `ANavigationMenu` 다.
- 위쪽 막대 전체를 브랜드 색으로 칠한다.
- 계정 메뉴 트리거에 `AButton` 을 넣는다.
- 아이콘만 있는 알림 버튼에 `aria-label` 을 빠뜨린다.
- 종 위 빨간 점에 개수를 숫자로만 넣고 버튼 이름에 개수를 빠뜨린다.

## 코드

예시 데이터는 서버에서 받은 값으로 바꾼다. 문서 사이트의 같은 이름 페이지(`/patterns/layout-topnav`)에서 실제로 그려진 모습을 볼 수 있다.

```vue
<script setup>
// 상단 글로벌 메뉴형 레이아웃: 위쪽 막대(서비스 이름, 주 메뉴와 하위 메뉴, 알림, 계정), 가운데 정렬 본문
// 큰 기능 영역이 5개 안팎이고 본문을 넓게 써야 하는 서비스에 쓴다.
// 상단 막대는 흰 면으로 두고 브랜드 색은 서비스 표시(R 마크)에만 쓴다. 메뉴 컴포넌트가 흰 면을 전제로 그려지기 때문이다
import { computed, ref } from 'vue'
import { Bell, CalendarClock, FileCheck2, FileWarning, LogOut, MessageSquare, Receipt, UserRound } from '@lucide/vue'
import { AAvatar, AButton, ADropdownMenu, ALineTabs, ANavigationMenu, APopover, ASwitch } from '@mobigen/rnd-design-system'

const NAV = [
  { label: '과제 현황', value: 'dashboard' },
  { label: '과제 목록', value: 'projects' },
  {
    label: '성과 관리',
    children: [
      { label: '논문', value: 'papers' },
      { label: '특허', value: 'patents' },
      { label: 'SW 등록', value: 'software' }
    ]
  },
  { label: '평가 일정', value: 'reviews' }
]
// 실제 앱에서는 현재 라우트에서 계산하고, select 이벤트에서 router.push 한다
const current = ref('papers')
const currentLabel = computed(() => NAV.flatMap((i) => i.children ?? [i]).find((i) => i.value === current.value)?.label)

// 본문 자리에 들어가는 예시 내용. 실제 앱에서는 라우터가 화면을 넣는다
const papers = [
  { id: 1, title: '공공문서 표 구조 인식을 위한 멀티모달 사전학습', venue: '한국정보과학회 논문지', date: '2026-11' },
  { id: 2, title: '제조 설비 진동 신호 기반 이상 탐지 기법 비교', venue: '대한산업공학회지', date: '2026-09' },
  { id: 3, title: '흉부 X선 판독 보조 모델의 실증 환경 성능 분석', venue: '의료정보학회 학술대회', date: '2026-06' }
]

const ACCOUNT_MENU = [[{ label: '내 정보', icon: UserRound, action: 'profile' }], [{ label: '로그아웃', icon: LogOut, action: 'logout' }]]

// 알림 예시. 실제 앱에서는 서버에서 받아 오고, 읽음 처리도 서버에 알린다
// 문장(누가 무엇을 했는지), 대상 과제, 과제 번호와 상태를 나눠 두어 한눈에 훑을 수 있게 한다
const notices = ref([
  {
    id: 1,
    tab: 'mine',
    group: '오늘',
    who: '박서준',
    src: '/avatar-sample.jpg',
    action: '님이 사업비 집행 내역을 올렸습니다',
    time: '10분 전',
    icon: Receipt,
    target: '의료 영상 판독 보조 AI 실증',
    code: 'RS-2024-00412',
    status: '2분기 집행',
    unread: true
  },
  {
    id: 2,
    tab: 'mine',
    group: '오늘',
    who: '평가 일정',
    action: '중간 평가가 9일 남았습니다',
    time: '1시간 전',
    icon: CalendarClock,
    target: '의료 영상 판독 보조 AI 실증',
    code: 'RS-2024-00412',
    status: '평가 D-9',
    unread: true
  },
  {
    id: 3,
    tab: 'mine',
    group: '이번 주',
    who: '최유진',
    action: '님이 협약 변경을 승인했습니다',
    time: '어제',
    icon: FileCheck2,
    target: '공공문서 표 구조 인식 모델 개발',
    code: 'RS-2025-00087',
    status: '3차년도 협약',
    unread: false
  },
  {
    id: 4,
    tab: 'watch',
    group: '오늘',
    who: '한도윤',
    action: '님이 연차 보고서에 의견을 남겼습니다',
    time: '3시간 전',
    icon: MessageSquare,
    target: '제조 설비 이상 탐지 플랫폼',
    code: 'RS-2023-00951',
    status: '보고서 검토',
    unread: true
  },
  {
    id: 5,
    tab: 'watch',
    group: '이전',
    who: '보고서 기한',
    action: '연차 보고서 제출 기한이 지났습니다',
    time: '3일 전',
    icon: FileWarning,
    target: '제조 설비 이상 탐지 플랫폼',
    code: 'RS-2023-00951',
    status: '제출 지연',
    unread: false
  }
])
const NOTICE_TABS = [
  { label: '나에게 온 알림', value: 'mine' },
  { label: '관찰 중인 과제', value: 'watch' }
]
const NOTICE_GROUPS = ['오늘', '이번 주', '이전']
const noticeOpen = ref(false)
const noticeTab = ref('mine')
const unreadOnly = ref(false)
// 종의 빨간 점은 탭과 상관없이 읽지 않은 알림이 하나라도 있으면 찍는다
const unreadCount = computed(() => notices.value.filter((n) => n.unread).length)
const noticeGroups = computed(() =>
  NOTICE_GROUPS.map((label) => ({
    label,
    items: notices.value.filter((n) => n.tab === noticeTab.value && n.group === label && (!unreadOnly.value || n.unread))
  })).filter((g) => g.items.length)
)
// 실제 앱에서는 읽음 처리 뒤 해당 과제 화면으로 이동한다
function openNotice(n, close) {
  n.unread = false
  close()
}
function readAll() {
  notices.value.forEach((n) => (n.unread = false))
}
</script>

<template>
  <div class="flex flex-col min-h-screen bg-bg-surface">
    <header class="flex items-center gap-10 h-16 px-(--layout-margin) border-b border-border-subtle">
      <span class="flex items-center gap-2 text-md font-semibold text-text-primary">
        <span class="grid place-items-center size-7 rounded-md bg-nav-bg text-sm font-bold text-nav-text-active" aria-hidden="true">R</span>
        R&D 과제 관리
      </span>
      <ANavigationMenu v-model="current" :items="NAV" aria-label="주 메뉴" />
      <div class="ml-auto flex items-center gap-2">
        <!-- 알림. 읽지 않은 알림이 있으면 종 위에 빨간 점을 찍고, 누르면 알림 목록을 연다 -->
        <!-- panel-width 는 위치 계산에 쓰이므로 패널의 w-110(440px)과 같은 값을 준다 -->
        <APopover v-model="noticeOpen" align="end" placement="bottom" :panel-width="440">
          <template #trigger="{ toggle, open }">
            <span class="relative inline-flex">
              <AButton
                variant="ghost"
                size="md"
                icon-only
                :aria-label="unreadCount ? `알림, 읽지 않은 알림 ${unreadCount}개` : '알림'"
                aria-haspopup="dialog"
                :aria-expanded="open"
                @click="toggle"
              >
                <Bell :size="20" aria-hidden="true" />
              </AButton>
              <!-- 점은 장식이다. 개수는 버튼 이름으로 읽어 준다. 흰 테두리는 종 아이콘 선과 겹쳐도 점이 보이게 하려는 것 -->
              <span
                v-if="unreadCount"
                class="absolute top-1.5 right-1.5 size-2 rounded-full bg-status-danger-solid ring-2 ring-bg-surface pointer-events-none"
                aria-hidden="true"
              />
            </span>
          </template>
          <template #content="{ close }">
            <section
              role="dialog"
              aria-label="알림"
              class="flex flex-col w-110 max-h-120 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 font-sans overflow-hidden"
            >
              <div class="flex flex-col gap-4 px-6 pt-6">
                <div class="flex items-center justify-between gap-4">
                  <h2 class="m-0 text-2xl font-bold text-text-primary">알림</h2>
                  <div class="flex items-center gap-3">
                    <ASwitch v-model="unreadOnly"><span class="text-sm text-text-secondary">읽지 않은 것만</span></ASwitch>
                    <AButton variant="ghost" size="sm" :disabled="!unreadCount" @click="readAll">모두 읽음</AButton>
                  </div>
                </div>
                <ALineTabs v-model="noticeTab" :tabs="NOTICE_TABS" aria-label="알림 종류" />
              </div>
              <div class="flex-1 overflow-y-auto pb-2">
                <p v-if="!noticeGroups.length" class="m-0 px-6 py-10 text-sm text-text-secondary text-center">읽지 않은 알림이 없습니다</p>
                <section v-for="g in noticeGroups" :key="g.label">
                  <h3 class="m-0 px-6 pt-5 pb-1 text-xs font-semibold text-text-secondary">{{ g.label }}</h3>
                  <ul class="m-0 p-0 list-none">
                    <li v-for="n in g.items" :key="n.id">
                      <button
                        type="button"
                        class="flex w-full gap-3 px-6 py-3 text-left bg-transparent border-none cursor-pointer font-sans hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
                        @click="openNotice(n, close)"
                      >
                        <AAvatar :src="n.src" :alt="n.who" :initials="n.who.slice(0, 2)" size="lg" />
                        <span class="flex flex-col gap-1 flex-1 min-w-0">
                          <span class="text-sm text-text-primary">
                            <span v-if="n.unread" class="sr-only">읽지 않음, </span>
                            <span class="font-semibold">{{ n.who }}</span> {{ n.action }}
                            <span class="text-text-tertiary">{{ n.time }}</span>
                          </span>
                          <span class="flex items-start gap-1.5 text-sm text-text-primary">
                            <component :is="n.icon" :size="16" class="mt-0.5 shrink-0 text-text-secondary" aria-hidden="true" />
                            {{ n.target }}
                          </span>
                          <span class="text-xs text-text-secondary">{{ n.code }} · {{ n.status }}</span>
                        </span>
                        <!-- 읽지 않은 항목 표시. 종의 빨간 점과 구분해 목록 안에서는 파란 점을 쓴다 -->
                        <span
                          class="mt-2 size-2 shrink-0 rounded-full"
                          :class="n.unread ? 'bg-action-primary' : 'bg-transparent'"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  </ul>
                </section>
              </div>
            </section>
          </template>
        </APopover>
        <!-- 트리거 버튼은 컴포넌트가 그린다. 슬롯에는 아바타와 이름만 넣는다 -->
        <ADropdownMenu :sections="ACCOUNT_MENU" variant="ghost" align="end" size="md" aria-label="계정 메뉴">
          <template #trigger>
            <span class="flex items-center gap-2">
              <AAvatar src="/avatar-sample.jpg" alt="김하늘" initials="하늘" size="sm" />
              <span class="text-sm text-text-primary">김하늘</span>
            </span>
          </template>
        </ADropdownMenu>
      </div>
    </header>

    <!-- 본문. 목록, 상세, 입력 폼, 대시보드 예시의 내용이 이 자리에 들어간다 -->
    <main class="flex-1 flex flex-col gap-8 w-full px-(--layout-margin) py-8">
      <div class="flex items-end justify-between gap-6">
        <div class="flex flex-col gap-2">
          <h1 class="m-0 text-3xl font-bold text-text-primary">{{ currentLabel }}</h1>
          <p class="m-0 text-base text-text-secondary">올해 실적 9건, 목표 12건</p>
        </div>
        <AButton variant="primary" size="md">논문 등록</AButton>
      </div>
      <ul class="m-0 p-0 list-none border-t border-border-subtle">
        <li v-for="p in papers" :key="p.id" class="flex items-center gap-6 py-4 border-b border-border-subtle">
          <span class="flex flex-col flex-1 min-w-0">
            <span class="text-base font-medium text-text-primary truncate">{{ p.title }}</span>
            <span class="text-sm text-text-secondary">{{ p.venue }}</span>
          </span>
          <span class="text-sm text-text-secondary tabular-nums">{{ p.date }}</span>
        </li>
      </ul>
    </main>
  </div>
</template>
```
