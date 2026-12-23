# Side Nav

Side Nav는 앱 왼쪽에 세로로 놓이는 주 메뉴입니다.

## State

<ClientOnly><Playground name="ASideNav" /></ClientOnly>

## Code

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

## Props

| Prop | Type |
| --- | --- |
| `items` | `Array` (`{ group, items: { value, label, icon, href, count, badge, badgeTone, children }[] }[]`) (필수) |
| `modelValue` | String, Number |
| `title` | String |
| `subtitle` | String |
| `icon` | Lucide 컴포넌트 |
| `switchable` | true, false |
| `switchLabel` | String (기본 `과제 전환`) |
| `searchLabel` | String |
| `searchShortcut` | String (기본 `⌘K`) |
| `searchShortcutAria` | String |
| `links` | `Array` (`{ value, label, icon, href, dot }[]`) |
| `user` | `{ name, role, src, initials }` |
| `userMenu` | `Array` (ADropdownMenu `sections` 와 같은 모양) |
| `userMenuLabel` | String (기본 `계정 메뉴`) |
| `ariaLabel` | String (기본 `주 메뉴`) |

## Events

| Event | Payload |
| --- | --- |
| `update:modelValue` | 누른 항목의 `value` |
| `select` | 누른 항목 객체, 클릭 이벤트 |
| `switch` | 없음 |
| `search` | 없음 |
| `user-select` | 계정 메뉴에서 고른 항목 객체 |

## Slots

| Slot | Props |
| --- | --- |
| `header` | 없음 |
| `top` | 없음 |
| `footer` | 없음 |

## Notes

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
