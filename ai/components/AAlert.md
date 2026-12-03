<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AAlert

Alert는 페이지 안의 정해진 위치에 놓여 현재 상태나 알아야 할 내용을 전달하는 알림 요소입니다. 주로 저장 완료, 입력 확인 요청, 작업 실패처럼 화면을 벗어나지 않고 알려야 하는 내용에 사용됩니다. 정보·성공·경고·오류 네 가지 유형을 색과 아이콘으로 구분하여 사용자가 내용의 중요도를 한눈에 알아보게 합니다.

- 분류: 알림과 상태
- 관련: [AToast](AToast.md), [AAlertDialog](AAlertDialog.md), [AEmptyState](AEmptyState.md), [ABadge](ABadge.md)

## 쓰는 경우

- 페이지나 폼 위의 정해진 자리에 남겨 두는 안내, 경고 (권한 없음, 점검 예정)
- 목록 불러오기 실패처럼 페이지 안에서 계속 보여야 하는 오류(`variant="danger"`)
- 폼 제출이 실패했을 때 폼 위에 보이는 전체 오류

## 쓰지 않는 경우

- 방금 한 동작의 결과를 잠깐 알리는 경우 → AToast
- 실행 전에 확인을 받아야 하는 경우 → AAlertDialog
- 입력 하나의 오류 → 해당 입력의 `error` prop
- 데이터가 없거나 검색 결과가 없는 경우 → AEmptyState

## 규칙

- `variant` 는 의미대로 고른다: 안내 `info`, 완료 `success`, 주의 `warning`, 실패 `danger`. `warning`, `danger` 는 `role="alert"` 로 그려져 나타나는 즉시 화면 읽기 도구가 읽으므로 실제 주의와 실패에만 쓴다.
- `title` 에는 무슨 일이 일어났는지, `description` 에는 원인과 해결 방법을 쓴다.
- 기본 슬롯은 버튼 줄이다. "다시 시도" 같은 `AButton` 만 넣고 설명 글은 `description` 으로 넘긴다.
- `closable` 을 켜면 `@close` 에서 상태 값을 바꿔 `v-if` 로 지운다. 닫아도 다시 보여야 하는 오류에는 `closable` 을 켜지 않는다.
- `bg-status-*-bg` 로 알림 상자를 직접 만들지 않는다.

## 타입

```ts
interface AAlertProps {
  variant?: 'info' | 'success' | 'warning' | 'danger'
  /** title 슬롯을 쓰면 생략할 수 있다 */
  title?: string
  description?: string
  /** 참이면 닫기 버튼을 그린다. 실제로 숨기는 것은 close 이벤트를 받은 호출부가 한다 */
  closable?: boolean
  closeLabel?: string
}

interface AAlertEmits {
  close: () => void
}

interface AAlertSlots {
  title?: (props: Record<string, never>) => any
  default?: (props: Record<string, never>) => any
}
```

## 예시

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

## 참고

- `closable`은 닫기 버튼과 `close` 이벤트만 제공한다. 알림을 숨기는 것은 호출부가 한다.
