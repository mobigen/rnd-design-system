<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ANotificationList

Notification List는 받은 알림을 날짜 묶음별로 늘어놓고 읽지 않은 것만 보기, 모두 읽음을 제공하는 목록입니다.

- 분류: 알림과 상태
- 관련: [APopover](APopover.md), [AToast](AToast.md), [AAlert](AAlert.md), [AAvatar](AAvatar.md)

## 쓰는 경우

- 위쪽 막대의 종 버튼을 누르면 여는 알림 목록
- 알림 전체 페이지에서 받은 알림을 날짜별로 보여 주는 경우

## 쓰지 않는 경우

- 방금 한 동작의 결과를 잠깐 알리는 경우 → AToast
- 페이지 안에 계속 보여 줄 상태 안내 → AAlert
- 활동 기록을 표로 검색, 정렬하는 경우 → ADataTable

## 규칙

- 종 버튼과 `APopover`(`align="end"`, `placement="bottom"`, `:panel-width="440"`)는 호출부가 둔다. `#content` 안에 `role="dialog"` `aria-label="알림"` 과 `flex flex-col w-110 h-120 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-hidden` 를 준 틀을 두고 그 안에 ANotificationList 를 넣는다.
- 종 버튼 이름은 읽지 않은 개수를 담는다("알림, 읽지 않은 알림 2개"). 종 위 빨간 점(`bg-status-danger-solid`)은 `aria-hidden` 이다.
- 항목은 `who`(사람 또는 출처) + `text`(무엇을 했는지 한 문장), `target`(대상 과제), `meta`(번호 · 상태) 순으로 채운다. 대상 종류에 맞는 Lucide 아이콘을 `icon` 에 준다.
- `group` 은 오늘, 이번 주, 이전 중 하나로 준다. 다른 묶음을 쓰면 `groupOrder` 를 함께 넘긴다.
- `@select` 에서 그 알림의 `unread` 를 false 로 바꾸고 팝오버를 닫은 뒤 대상 화면으로 이동한다. `@read-all` 에서 모든 알림의 `unread` 를 false 로 바꾼다.
- 알림 종류가 둘 이상이면 `tabs` 를 준다(나에게 온 알림, 관찰 중인 과제). 하나뿐이면 주지 않는다.
- 목록을 APopover 안에 직접 조립하지 않는다.
- 틀에 높이(`h-120`)를 꼭 준다. 없으면 알림이 많을 때 팝오버가 화면 밖으로 길어진다.
- `select` 에서 읽음 처리를 빠뜨리지 않는다. 빠뜨리면 파란 점과 종의 빨간 점이 남는다.

## 타입

```ts
interface ANotificationListProps {
  /** 알림 항목. [{ id, who, text, time, avatar, initials, icon, target, meta, unread, group, tab }] */
  items: RndNotificationItem[]
  /** 날짜 묶음 순서. 항목의 group 이 이 목록에 없으면 보이지 않는다 */
  groupOrder?: string[]
  /** 알림 종류 탭. [{ value, label }]. 비우면 탭 줄을 그리지 않고 모든 항목을 보인다 */
  tabs?: { value: string; label: string }[]
  /** 선택된 탭 값(v-model:tab). 주지 않으면 첫 탭에서 시작한다 */
  tab?: string
  /** 읽지 않은 것만 보기(v-model:unread-only) */
  unreadOnly?: boolean
  /** 제목. 영역 이름으로도 읽힌다 */
  title?: string
  /** 탭 묶음 이름 */
  tabsLabel?: string
  /** 읽지 않은 것만 스위치 글자 */
  unreadOnlyLabel?: string
  /** 모두 읽음 버튼 글자 */
  readAllLabel?: string
  /** 보일 알림이 없을 때 문구 */
  emptyText?: string
  /** 읽지 않은 것만 켰는데 없을 때 문구 */
  emptyUnreadText?: string
}

interface ANotificationListEmits {
  select: (item: RndNotificationItem) => void
  'read-all': () => void
  'update:tab': (value: string) => void
  'update:unreadOnly': (value: boolean) => void
}

/** Notification List 알림 하나 */
interface RndNotificationItem {
  id?: string | number
  /** 보낸 사람 이름 또는 알림 출처(예: 평가 일정). 굵게 보인다 */
  who: string
  /** who 뒤에 이어지는 문장 */
  text: string
  /** 언제 왔는지(예: 10분 전) */
  time?: string
  /** 사진 주소. 없으면 initials 또는 who 앞 두 글자 */
  avatar?: string
  initials?: string
  /** 대상 앞에 붙는 Lucide 아이콘 */
  icon?: any
  /** 알림 대상(과제 이름 등) */
  target?: string
  /** 대상 아래 보조 정보(번호, 상태) */
  meta?: string
  unread?: boolean
  /** 날짜 묶음 이름. groupOrder 에 있는 값 */
  group: string
  /** tabs 를 줄 때 이 알림이 속한 탭 값 */
  tab?: string
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { Receipt } from '@lucide/vue'
import { ANotificationList, APopover } from '@mobigen/rnd-design-system'

const open = ref(false)
const items = ref([
  {
    id: 1,
    tab: 'mine',
    group: '오늘',
    who: '박서준',
    text: '님이 사업비 집행 내역을 올렸습니다',
    time: '10분 전',
    icon: Receipt,
    target: '의료 영상 판독 보조 AI 실증',
    meta: 'RS-2024-00412 · 2분기 집행',
    unread: true
  }
])
const tabs = [
  { value: 'mine', label: '나에게 온 알림' },
  { value: 'watch', label: '관찰 중인 과제' }
]
function select(n, close) {
  n.unread = false
  close()
}
function readAll() {
  items.value.forEach((n) => (n.unread = false))
}
</script>

<template>
  <APopover v-model="open" align="end" placement="bottom" :panel-width="440">
    <template #trigger="{ toggle }">
      <!-- 종 버튼 -->
    </template>
    <template #content="{ close }">
      <div role="dialog" aria-label="알림" class="flex flex-col w-110 h-120 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-hidden">
        <ANotificationList :items="items" :tabs="tabs" @select="select($event, close)" @read-all="readAll" />
      </div>
    </template>
  </APopover>
</template>
```

## 참고

- 팝오버 틀(`role="dialog"`, 테두리, 그림자, 너비와 높이)은 호출부가 감쌉니다. 같은 목록을 알림 전체 페이지에도 그대로 쓰기 위해서입니다.
- 감싸는 틀에 높이(`h-120` 등)를 주면 제목 줄과 탭은 고정되고 목록만 스크롤됩니다.
- 읽음 처리는 하지 않습니다. `select` 와 `read-all` 을 받아 호출부가 `unread` 를 바꿉니다.
- `tabs` 를 주면 항목의 `tab` 값이 선택된 탭과 같은 것만 보입니다. 비우면 탭 줄 없이 모두 보입니다.
- `groupOrder` 에 없는 `group` 값의 항목은 보이지 않습니다.
- 모두 읽음 버튼은 탭과 상관없이 읽지 않은 알림이 하나라도 있으면 켜집니다.
- 읽지 않은 항목은 오른쪽 파란 점으로 보이고, 화면 읽기 프로그램에는 "읽지 않음"을 먼저 읽어 줍니다.
- 아바타는 `avatar` 사진, 없으면 `initials`, 그것도 없으면 `who` 앞 두 글자입니다. 이름이 바로 옆에 있어 아바타는 읽지 않습니다.
