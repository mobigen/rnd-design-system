<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ASideNav

Side Nav는 앱 왼쪽에 세로로 놓이는 주 메뉴입니다.

- 분류: 이동과 전환
- 관련: [ANavigationMenu](ANavigationMenu.md), [ABreadcrumb](ABreadcrumb.md), [ACommand](ACommand.md), [ADropdownMenu](ADropdownMenu.md)

## 쓰는 경우

- 사이드바형 레이아웃의 왼쪽 주 메뉴. 메뉴가 6개를 넘거나 과제, 관리처럼 묶음으로 나눠야 하는 업무 시스템
- 메뉴에 건수, 마감 같은 표시를 붙이거나 하위 메뉴를 펼쳐야 하는 경우

## 쓰지 않는 경우

- 메뉴가 5개 이하인 서비스의 상단 주 메뉴 → ANavigationMenu (상단 메뉴형 레이아웃)
- 한 화면 안의 영역, 모드 전환 → ALineTabs, AMenubar
- 필터, 상세처럼 본문 옆에 여는 넓은 보조 패널 → ASheet 또는 `w-(--sidebar-width)` 영역

## 규칙

- 사이드바를 토큰으로 직접 만들지 않고 ASideNav 를 쓴다. 부모는 `flex min-h-screen min-w-(--bp-min) bg-bg-surface` 이고 오른쪽에 위쪽 막대(`h-16 border-b border-border-subtle`)와 본문을 둔다.
- 위아래를 비워 두지 않는다. `title`, `subtitle`, `icon`(Lucide)으로 머리를 채우고, `user` 와 `userMenu` 로 계정 줄을 둔다. 도움말 같은 보조 링크는 `links` 에 넣는다. 계정 메뉴를 위쪽 막대에 또 두지 않는다.
- 과제나 워크스페이스를 바꿀 수 있으면 `switchable` 을 켜고 `@switch` 에서 고르는 창을 연다. 바꿀 수 없으면 끈다.
- 메뉴 검색이 있으면 `searchLabel="메뉴 검색"` 을 주고 `@search` 에서 ACommand 를 연다. 단축키를 표시하면 키 동작도 호출부가 만든다.
- `v-model` 은 현재 위치 항목의 `value` 다. 실제 앱에서는 현재 라우트에서 계산해 넘긴다. 클릭으로만 바꾸면 새로 고침 뒤 표시가 어긋난다.
- 라우터를 쓰면 항목에 `href` 를 넣고 `@select="(item, e) => { e.preventDefault(); router.push(item.href) }"` 로 이동한다.
- 메뉴 끝에는 건수 `count` 또는 놓치면 안 되는 표시 `badge`("D-3", 기본 `danger`) 하나만 둔다. 모든 메뉴에 숫자를 붙이지 않는다.
- 하위 메뉴는 `children` 으로 넣는다. 하위 메뉴가 있는 항목 자체는 이동하지 않는다(펼침 버튼).
- 화면을 스크롤해도 메뉴를 붙잡아 두려면 `class="sticky top-0 h-screen"` 을 준다.
- 머리, 검색 자리, 아래쪽을 다르게 그려야 할 때만 `header`, `top`, `footer` 슬롯을 쓴다.

## 타입

```ts
interface ASideNavProps {
  /** 메뉴 묶음. [{ group, items: [{ value, label, icon, href, count, badge, badgeTone, children }] }] */
  items: RndSideNavGroup[]
  /** 현재 위치 항목의 value. 실제 앱에서는 현재 라우트에서 계산해 넘긴다 */
  modelValue?: string | number | null
  /** 머리에 보이는 서비스나 과제 이름 */
  title?: string
  /** 머리 둘째 줄(서비스 이름, 연도 등) */
  subtitle?: string
  /** 머리 마크 아이콘(@lucide/vue 컴포넌트). 없으면 title 첫 글자를 쓴다 */
  icon?: any | null
  /** 참이면 머리가 버튼이 되고 누르면 switch 이벤트를 낸다. 과제, 워크스페이스 전환에 쓴다 */
  switchable?: boolean
  /** 머리 버튼의 접근성 이름 앞부분. "과제 전환, 현재 {title}" 로 읽힌다 */
  switchLabel?: string
  /** 값이 있으면 메뉴 위에 그 문구의 검색 버튼을 두고 누르면 search 이벤트를 낸다 */
  searchLabel?: string
  /** 검색 버튼 끝에 보이는 단축키 표시. 단축키 동작은 호출부가 만든다 */
  searchShortcut?: string
  /** 검색 단축키의 aria-keyshortcuts 값(예: Meta+K) */
  searchShortcutAria?: string
  /** 메뉴 아래 보조 링크(도움말, 새 소식). [{ value, label, icon, href, dot }] */
  links?: RndSideNavLink[]
  /** 맨 아래 계정 줄. { name, role, src, initials } */
  user?: RndSideNavUser | null
  /** 계정 줄 끝 메뉴. ADropdownMenu 의 sections 와 같은 모양 */
  userMenu?: RndMenuItem[][]
  /** 계정 메뉴 버튼의 접근성 이름 */
  userMenuLabel?: string
  /** nav 의 접근성 이름 */
  ariaLabel?: string
}

interface ASideNavEmits {
  'update:modelValue': (value: string | number) => void
  select: (item: RndSideNavItem | RndSideNavLink, event: MouseEvent) => void
  switch: () => void
  search: () => void
  'user-select': (item: RndMenuItem) => void
}

interface ASideNavSlots {
  header?: (props: Record<string, never>) => any
  top?: (props: Record<string, never>) => any
  footer?: (props: Record<string, never>) => any
}

/** Side Nav 메뉴 묶음 */
interface RndSideNavGroup {
  group?: string
  items: RndSideNavItem[]
}

/** Side Nav 메뉴 항목 */
interface RndSideNavItem {
  value: RndValue
  label: string
  /** @lucide/vue 아이콘 컴포넌트 */
  icon?: any
  /** 있으면 링크 주소. 없으면 기본 이동을 막는다 */
  href?: string
  /** 메뉴 끝 옅은 숫자 */
  count?: number
  /** 메뉴 끝 배지 글자("D-3"). count 보다 앞선다 */
  badge?: string
  badgeTone?: string
  /** 하위 메뉴. 있으면 이 항목은 펼침 버튼이 된다 */
  children?: RndSideNavItem[]
  [key: string]: any
}

type RndValue = string | number

/** Side Nav 보조 링크 */
interface RndSideNavLink {
  value: RndValue
  label: string
  icon?: any
  href?: string
  /** 참이면 새 글 점을 찍는다 */
  dot?: boolean
}

/** Side Nav 계정 줄 */
interface RndSideNavUser {
  name: string
  role?: string
  src?: string
  initials?: string
}

/** Dropdown Menu, Context Menu 항목 */
interface RndMenuItem {
  label?: string
  /** 단축키 표시 글자 */
  kbd?: string
  icon?: Component
  disabled?: boolean
  /** 참이면 항목 대신 구분선을 그린다 (Context Menu) */
  divider?: boolean
  [key: string]: any
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Layers, LayoutDashboard, FolderKanban, Award, CalendarClock, Users, CircleHelp } from '@lucide/vue'
import { ASideNav } from '@mobigen/rnd-design-system'

const router = useRouter()
const current = ref('projects')
const items = [
  {
    group: '과제',
    items: [
      { value: 'dashboard', label: '과제 현황', icon: LayoutDashboard, href: '/dashboard' },
      { value: 'projects', label: '과제 목록', icon: FolderKanban, href: '/projects', count: 12 },
      {
        value: 'outputs',
        label: '성과 관리',
        icon: Award,
        children: [
          { value: 'papers', label: '논문', href: '/outputs/papers' },
          { value: 'patents', label: '특허', href: '/outputs/patents' }
        ]
      },
      { value: 'reviews', label: '평가 일정', icon: CalendarClock, href: '/reviews', badge: 'D-3' }
    ]
  },
  { group: '관리', items: [{ value: 'members', label: '구성원', icon: Users, href: '/members' }] }
]
const links = [{ value: 'help', label: '도움말', icon: CircleHelp, href: '/help' }]
const user = { name: '김하늘', role: '연구책임자' }
const userMenu = [[{ label: '내 정보', action: 'profile' }], [{ label: '로그아웃', action: 'logout' }]]

function onSelect(item, event) {
  event.preventDefault()
  router.push(item.href)
}
</script>

<template>
  <div class="flex min-h-screen min-w-(--bp-min) bg-bg-surface">
    <ASideNav
      v-model="current"
      class="sticky top-0 h-screen"
      :items="items"
      title="AI 데이터 플랫폼 고도화"
      subtitle="R&D 과제 관리 · 2026"
      :icon="Layers"
      switchable
      search-label="메뉴 검색"
      :links="links"
      :user="user"
      :user-menu="userMenu"
      @select="onSelect"
    />
    <div class="flex-1 min-w-0"><!-- 위쪽 막대와 본문 --></div>
  </div>
</template>
```

## 참고

- 폭은 `--nav-sidebar-width`(240px)이고 본문과 같은 흰 면에 오른쪽 선을 둡니다. 머리는 높이가 `h-16` 이고 아래 선이 있어, 같은 높이의 위쪽 막대 선과 한 줄로 이어집니다.
- 메뉴는 링크(`a`)입니다. `href` 가 없는 항목은 기본 이동을 막습니다. 라우터를 쓰면 `select` 에서 `event.preventDefault()` 후 `router.push` 합니다.
- 현재 위치는 `v-model` 값과 같은 `value` 의 항목입니다. 옅은 주 색 면, 파란 아이콘, 왼쪽 막대, `aria-current="page"` 로 나타냅니다.
- `children` 이 있는 항목은 펼침 버튼이 되고 `aria-expanded` 를 갖습니다. 현재 위치가 속한 묶음은 처음 그릴 때와 위치가 바뀔 때 자동으로 펼칩니다.
- 메뉴 끝에는 `badge`(배지, 기본 `danger`) 또는 `count`(옅은 숫자) 하나만 보입니다. 둘 다 있으면 `badge` 가 보입니다.
- `switchable` 이면 머리가 버튼이 되고, 누르면 `switch` 를 냅니다. 전환 목록(팝오버, 대화상자)은 호출부가 엽니다.
- 검색 버튼은 `searchLabel` 이 있을 때만 보입니다. 단축키 표시(`searchShortcut`)는 글자만 보여 줍니다. 키 동작은 호출부가 만듭니다.
- `links` 의 `dot` 은 빨간 점과 화면 읽기용 "새 글 있음" 을 붙입니다.
- 계정 줄은 `user` 가 있을 때만 보이고, `userMenu` 가 있으면 끝에 정사각 `…` 메뉴가 붙습니다.
- 화면 높이를 채우려면 부모를 `flex` 로 두면 됩니다. 스크롤해도 사이드바를 붙잡아 두려면 `class="sticky top-0 h-screen"` 을 줍니다. 메뉴가 길면 메뉴 영역만 스크롤됩니다.
- 머리, 검색 자리, 아래쪽은 `header`, `top`, `footer` 슬롯으로 바꿉니다.
