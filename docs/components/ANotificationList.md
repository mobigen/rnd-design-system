# Notification List

Notification List는 받은 알림을 날짜 묶음별로 늘어놓고 읽지 않은 것만 보기, 모두 읽음을 제공하는 목록입니다.

## State

<ClientOnly><Playground name="ANotificationList" /></ClientOnly>

## Examples

<Demo name="ANotificationList" />

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `items` | `{ id?, who, text, time?, avatar?, initials?, icon?, target?, meta?, unread?, group, tab? }` 배열 (필수) |
| `groupOrder` | Array (기본 `['오늘', '이번 주', '이전']`) |
| `tabs` | `{ value, label }` 배열 (기본 없음) |
| `tab` | String (`v-model:tab`) |
| `unreadOnly` | Boolean (`v-model:unread-only`) |
| `title` | String (기본 `알림`) |
| `tabsLabel` | String (기본 `알림 종류`) |
| `unreadOnlyLabel` | String (기본 `읽지 않은 것만`) |
| `readAllLabel` | String (기본 `모두 읽음`) |
| `emptyText` | String (기본 `알림이 없습니다`) |
| `emptyUnreadText` | String (기본 `읽지 않은 알림이 없습니다`) |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `select` | 누른 알림 |
| `read-all` | 없음 |
| `update:tab` | 고른 탭의 `value` |
| `update:unreadOnly` | Boolean |

## Slots

없음

## Notes

- 팝오버 틀(`role="dialog"`, 테두리, 그림자, 너비와 높이)은 호출부가 감쌉니다. 같은 목록을 알림 전체 페이지에도 그대로 쓰기 위해서입니다.
- 감싸는 틀에 높이(`h-120` 등)를 주면 제목 줄과 탭은 고정되고 목록만 스크롤됩니다.
- 읽음 처리는 하지 않습니다. `select` 와 `read-all` 을 받아 호출부가 `unread` 를 바꿉니다.
- `tabs` 를 주면 항목의 `tab` 값이 선택된 탭과 같은 것만 보입니다. 비우면 탭 줄 없이 모두 보입니다.
- `groupOrder` 에 없는 `group` 값의 항목은 보이지 않습니다.
- 모두 읽음 버튼은 탭과 상관없이 읽지 않은 알림이 하나라도 있으면 켜집니다.
- 읽지 않은 항목은 오른쪽 파란 점으로 보이고, 화면 읽기 프로그램에는 "읽지 않음"을 먼저 읽어 줍니다.
- 아바타는 `avatar` 사진, 없으면 `initials`, 그것도 없으면 `who` 앞 두 글자입니다. 이름이 바로 옆에 있어 아바타는 읽지 않습니다.
