# Alert

Alert는 페이지 안의 정해진 위치에 놓여 현재 상태나 알아야 할 내용을 전달하는 알림 요소입니다. 주로 저장 완료, 입력 확인 요청, 작업 실패처럼 화면을 벗어나지 않고 알려야 하는 내용에 사용됩니다. 정보·성공·경고·오류 네 가지 유형을 색과 아이콘으로 구분하여 사용자가 내용의 중요도를 한눈에 알아보게 합니다.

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

- `closable`은 닫기 버튼과 `close` 이벤트만 제공한다. 알림을 숨기는 것은 호출부가 한다.
