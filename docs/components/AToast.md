# Toast

Toast는 방금 실행한 동작의 결과를 화면 한쪽에 잠깐 보여 주는 알림입니다.

## State

<ClientOnly><Playground name="AToast" /></ClientOnly>

## Examples

<Demo name="AToast" />

화면 고정 위치, 쌓기, 자동 닫힘은 `AToast`에 없습니다. 아래처럼 쓰는 쪽에서 감싸서 만듭니다.

```vue
<Teleport to="body">
  <TransitionGroup
    tag="div"
    class="fixed right-6 bottom-6 z-(--z-modal) flex flex-col items-end gap-3"
    enter-active-class="transition-[opacity,transform] duration-(--duration-slow)"
    leave-active-class="transition-[opacity,transform] duration-(--duration-base)"
    enter-from-class="translate-y-4 opacity-0"
    leave-to-class="translate-y-2 opacity-0"
  >
    <AToast v-for="t in toasts" :key="t.id" closable :title="t.title" @close="dismiss(t.id)" />
  </TransitionGroup>
</Teleport>
```

## Code

```vue
<script setup>
import { AToast } from '@mobigen/rnd-design-system'

function undo() {
  // 실행 취소 처리
}
</script>

<template>
  <AToast
    title="Event has been created"
    description="Sunday, December 03, 2023 at 9:00 AM"
    action-label="Undo"
    @action="undo"
  />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `title` | String (필수) |
| `description` | String |
| `actionLabel` | String |
| `variant` | default, info, success, warning, danger |
| `closable` | true, false |
| `closeLabel` | String |
| `width` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `action` | 없음 |
| `close` | 없음 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- 표시용 박스입니다. 화면 고정 배치, 자동 사라짐, 여러 토스트 쌓기는 호출부가 만듭니다.
- `closable`을 켜면 닫기 버튼과 `close` 이벤트만 생깁니다. 토스트는 호출부가 숨깁니다.
