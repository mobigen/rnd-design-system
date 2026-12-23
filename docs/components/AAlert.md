# Alert

Alert는 페이지의 정해진 자리에 놓여 현재 상태나 알아야 할 내용을 알리는 알림 상자입니다.

## State

<ClientOnly><Playground name="AAlert" /></ClientOnly>

## Code

```vue
<script setup>
import { AAlert } from '@mobigen/rnd-design-system'
</script>

<template>
  <AAlert variant="info" title="Heads up!" description="You can add components to your app using the cli." />
  <AAlert variant="success" title="결제가 완료되었습니다." description="영수증이 등록된 이메일로 발송되었습니다." />
  <AAlert variant="danger" title="결제에 실패했습니다." description="카드 정보를 확인한 후 다시 시도해 주세요." />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `variant` | info, success, warning, danger |
| `title` | String |
| `description` | String |
| `closable` | true, false |
| `closeLabel` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `close` | 없음 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `title` | 없음 |
| `default` | 없음 |

## Notes

- `closable`은 닫기 버튼을 그리고 `close` 이벤트를 보낼 뿐입니다. 알림은 호출부가 숨깁니다.
