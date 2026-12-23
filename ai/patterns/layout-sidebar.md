<!-- 생성 파일: npm run build:ai. 원본은 ai-src/patterns, docs/.vitepress/theme/demos/patterns -->

# 사이드바형 레이아웃

흰 세로 메뉴와 흰 본문으로 된 앱 전체 틀. 메뉴가 많고 묶음이 필요한 업무 시스템의 기준 예시다. 새 화면은 이 구성과 코드에서 시작하고, 데이터와 문구만 바꾼다.

## 쓰는 경우

- 메뉴가 6개를 넘거나 과제, 관리처럼 묶음으로 나눠야 하는 서비스
- 계정, 권한 관리 같은 관리 기능이 많은 업무 시스템

## 화면 구성

1. 전체: `flex min-h-screen bg-bg-surface`
2. 사이드바: `ASideNav`. `title`(과제 이름), `subtitle`(서비스 이름·연도), `icon`, `switchable`, `searchLabel="메뉴 검색"`, `links`(도움말, 새 소식), `user`, `userMenu` 를 모두 채운다
3. 오른쪽: 위쪽 막대(`h-16 px-(--layout-margin) border-b border-border-subtle`, 왼쪽 `ABreadcrumb`, 오른쪽 알림 버튼)와 본문
4. 본문: `flex flex-col gap-8 px-(--layout-margin) py-8`. 화면 예시(목록, 상세, 입력 폼, 대시보드)의 내용이 들어간다

## 규칙

- 실제 앱의 가장 바깥 요소에는 `min-w-(--bp-min)`(1280px)을 준다. 이보다 좁은 화면은 가로 스크롤로 둔다. 화면 예시 코드는 문서 상자 안에 그려지므로 이 값이 없다.
- 사이드바는 `ASideNav` 로 그린다. 토큰으로 직접 만들지 않는다. 면, 현재 위치 표시, 하위 메뉴, 배지 모양은 컴포넌트가 정한다.
- 사이드바 위아래를 비워 두지 않는다. 머리(`title`, `subtitle`, `icon`)와 계정 줄(`user`, `userMenu`)을 채운다.
- 건수는 `count`, 마감처럼 놓치면 안 되는 표시는 `badge` 로 메뉴 하나에 하나만 둔다.
- 포커스 링은 기본 `focus-visible:outline-focus-ring` 이다.
- 현재 위치는 라우트에서 계산한다. 클릭할 때만 바꾸면 새로 고침 뒤 표시가 어긋난다.
- 계정은 `ASideNav` 의 계정 줄에 둔다. 위쪽 막대에는 경로와 알림만 둔다.
- 아이콘만 있는 버튼에는 `aria-label` 을 준다.
- 본문에 들어가는 화면 예시의 바깥 여백(`px-(--layout-margin) py-8`)은 레이아웃 본문이 이미 주므로 겹치지 않게 뺀다.
- 알림은 `APopover`(`align="end"`, `placement="bottom"`)로 연다. 트리거 `AButton` 에 `aria-haspopup="dialog"`, `aria-expanded` 를 주고, 패널은 `role="dialog"` 와 `aria-label` 을 준다.
- 읽지 않은 알림이 있으면 종 위에 `bg-status-danger-solid` 점을 찍는다. 점은 `aria-hidden` 으로 두고 개수는 버튼 이름("알림, 읽지 않은 알림 2개")으로 읽어 준다.
- 알림 항목은 누가 무엇을 했는지 한 문장, 대상 과제, 과제 번호와 상태 순으로 쓴다. 날짜 묶음(오늘, 이번 주, 이전)으로 나누고 읽지 않은 항목은 오른쪽 점으로 표시한다.

## 흔한 실수

- 사이드바를 `aside` 와 링크로 직접 짠다 → `ASideNav` 다.
- 위쪽 막대 높이를 `h-16` 이 아닌 값으로 둔다 → ASideNav 머리와 선이 어긋난다.
- 계정 메뉴를 위쪽 막대와 사이드바 아래 두 곳에 둔다 → 사이드바 아래 한 곳이다.
- 종 위 빨간 점에 개수를 숫자로만 넣고 버튼 이름에 개수를 빠뜨린다.

## 코드

예시 데이터는 서버에서 받은 값으로 바꾼다. 문서 사이트의 같은 이름 페이지(`/patterns/layout-sidebar`)에서 실제로 그려진 모습을 볼 수 있다.

```vue
<script setup>
// 사이드바형 레이아웃: ASideNav(과제 전환, 메뉴 검색, 묶음, 하위 메뉴, 건수와 마감 표시, 도움말, 계정), 위쪽 막대(경로, 알림), 흰 본문
// 메뉴가 많고 묶음으로 나눠야 하는 업무 시스템에 쓴다. 위쪽 막대와 본문은 토큰으로 조합한다
import { computed, ref } from 'vue'
import {
  Bell,
  CalendarClock,
  CircleHelp,
  Layers,
  Megaphone,
  FileCheck2,
  FileWarning,
  FolderKanban,
  LayoutDashboard,
  MessageSquare,
  Receipt,
  Settings,
  Trophy,
  Users,
  Wallet
} from '@lucide/vue'
import { AAvatar, ABadge, ABreadcrumb, AButton, ALineTabs, APopover, ASideNav, ASwitch } from '@mobigen/rnd-design-system'

const NAV = [
  {
    group: '과제',
    items: [
      { value: 'dashboard', label: '과제 현황', icon: LayoutDashboard },
      // count 는 건수(옅은 숫자), badge 는 마감처럼 놓치면 안 되는 표시(빨간 배지)다
      { value: 'projects', label: '과제 목록', icon: FolderKanban, count: 12 },
      { value: 'budget', label: '사업비', icon: Wallet },
      {
        value: 'outputs',
        label: '성과 관리',
        icon: Trophy,
        children: [
          { value: 'papers', label: '논문' },
          { value: 'patents', label: '특허' },
          { value: 'transfer', label: '기술 이전' }
        ]
      },
      { value: 'reviews', label: '평가 일정', icon: CalendarClock, badge: 'D-3' }
    ]
  },
  {
    group: '관리',
    items: [
      { value: 'members', label: '구성원', icon: Users },
      { value: 'settings', label: '설정', icon: Settings }
    ]
  }
]
// 실제 앱에서는 현재 라우트에서 계산한다. 새로 고쳐도 현재 위치가 맞게 하기 위해서다
const current = ref('projects')
const ALL_ITEMS = NAV.flatMap((g) => g.items.flatMap((i) => [i, ...(i.children ?? [])]))
const currentLabel = computed(() => [...ALL_ITEMS, ...LINKS].find((i) => i.value === current.value)?.label)
const LINKS = [
  { value: 'help', label: '도움말', icon: CircleHelp },
  { value: 'news', label: '새 소식', icon: Megaphone, dot: true }
]
const USER = { name: '김하늘', role: '연구책임자', src: '/avatar-sample.jpg', initials: '하늘' }

// 본문 자리에 들어가는 예시 내용. 실제 앱에서는 라우터가 화면을 넣는다
const recent = [
  { id: 1, name: '의료 영상 판독 보조 AI 실증', meta: 'KHIDI, 2 / 3차년도', status: '점검 필요', tone: 'danger' },
  { id: 2, name: '제조 설비 이상 탐지 플랫폼', meta: 'KEIT, 3 / 3차년도', status: '집행 지연', tone: 'warning' },
  { id: 3, name: '멀티모달 공공문서 이해 모델 개발', meta: 'IITP, 2 / 4차년도', status: '진행 중' },
  { id: 4, name: '음성 기반 민원 상담 에이전트', meta: 'NIPA, 1 / 3차년도', status: '진행 중' }
]

const ACCOUNT_MENU = [
  [
    { label: '내 정보', action: 'profile' },
    { label: '알림 설정', action: 'notify' }
  ],
  [{ label: '로그아웃', action: 'logout' }]
]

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
  <div class="flex min-h-screen bg-bg-surface">
    <!-- 실제 앱에서는 @select 에서 event.preventDefault() 후 router.push 하고, 현재 위치는 라우트에서 계산해 v-model 로 넘긴다 -->
    <ASideNav
      v-model="current"
      :items="NAV"
      title="AI 데이터 플랫폼 고도화"
      subtitle="R&D 과제 관리 · 2026"
      :icon="Layers"
      switchable
      search-label="메뉴 검색"
      :links="LINKS"
      :user="USER"
      :user-menu="ACCOUNT_MENU"
    />

    <div class="flex-1 min-w-0 flex flex-col">
      <header class="flex items-center justify-between h-16 px-(--layout-margin) border-b border-border-subtle">
        <ABreadcrumb :items="[{ label: '홈', href: '#' }, { label: currentLabel }]" />
        <div class="flex items-center gap-2">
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
                  <p v-if="!noticeGroups.length" class="m-0 px-6 py-10 text-sm text-text-secondary text-center">
                    읽지 않은 알림이 없습니다
                  </p>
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
        </div>
      </header>

      <!-- 본문. 목록, 상세, 입력 폼, 대시보드 예시의 내용이 이 자리에 들어간다 -->
      <main class="flex-1 flex flex-col gap-8 px-(--layout-margin) py-8">
        <div class="flex items-end justify-between gap-6">
          <div class="flex flex-col gap-2">
            <h1 class="m-0 text-3xl font-bold text-text-primary">{{ currentLabel }}</h1>
            <p class="m-0 text-base text-text-secondary">수행 중인 과제 {{ recent.length }}건</p>
          </div>
          <AButton variant="primary" size="md">과제 등록</AButton>
        </div>
        <ul class="m-0 p-0 list-none border-t border-border-subtle">
          <li v-for="r in recent" :key="r.id" class="flex items-center gap-6 py-4 border-b border-border-subtle">
            <span class="flex flex-col flex-1 min-w-0">
              <span class="text-base font-medium text-text-primary truncate">{{ r.name }}</span>
              <span class="text-sm text-text-secondary">{{ r.meta }}</span>
            </span>
            <!-- 상태는 모두 배지로 보인다. 문제 상태만 진한 색이고 정상 진행은 옅은 주 색이다 -->
            <ABadge :tone="r.tone ?? 'primary'">{{ r.status }}</ABadge>
          </li>
        </ul>
      </main>
    </div>
  </div>
</template>
```
