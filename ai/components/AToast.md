<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AToast

Toast는 방금 실행한 동작의 결과를 화면 한쪽에 잠깐 보여 주는 알림입니다. 주로 저장 완료, 업로드 실패처럼 짧게 알리고 지나가도 되는 내용에 사용됩니다. 실행 취소 같은 후속 동작 버튼을 함께 둘 수 있으며, 화면에 띄우고 없애는 시점은 사용하는 쪽에서 정합니다.

- 분류: 알림과 상태
- 관련: [AAlert](AAlert.md), [AAlertDialog](AAlertDialog.md), [AButton](AButton.md)

## 쓰는 경우

- 저장 완료, 업로드 실패처럼 방금 한 동작의 결과를 잠깐 알리는 경우
- 삭제 직후 실행 취소처럼 짧은 후속 동작을 함께 제안하는 경우

## 쓰지 않는 경우

- 페이지 안 정해진 자리에 계속 남아야 하는 안내, 경고, 실패 → AAlert
- 실행 전에 확인을 받아야 하는 경우 → AAlertDialog
- 입력값 오류 → 해당 입력의 `error` prop
- 사용자가 반드시 읽고 조치해야 하는 실패 → AAlert `variant="danger"`

## 규칙

- AToast 는 모양만 그린다. 화면 고정 위치, 자동 사라짐, 여러 개 쌓기는 호출부가 만든다.
- 호출부는 토스트 목록을 배열로 들고, `Teleport to="body"` 안의 고정 위치 컨테이너(`fixed`, `z-(--z-modal)`)에 `v-for` 로 그린다. 자동 사라짐은 타이머로 배열에서 지운다.
- `title` 은 필수다. 결과를 한 문장으로 쓰고("데이터셋을 저장했습니다"), 덧붙일 내용만 `description` 에 쓴다.
- 결과 상태는 `variant` 로 나타낸다(`success`, `danger` 등). `warning`, `danger` 는 보조기기에 바로 읽히므로 실제 경고와 실패에만 쓴다.
- `closable` 은 닫기 버튼과 `close` 이벤트만 준다. `close` 를 받아 호출부 배열에서 지운다.
- 후속 동작은 `actionLabel` 과 `action` 이벤트로 하나만 둔다. 버튼을 여러 개 넣지 않는다.
- 토스트를 앱 전역에서 띄우려면 목록과 추가, 삭제 함수를 composable 하나로 모아 둔다.

## 타입

```ts
interface AToastProps {
  title: string
  description?: string
  actionLabel?: string
  /** default 는 아이콘 없는 기본 모양. 그 외에는 AAlert 와 같은 상태 아이콘이 왼쪽에 붙는다 */
  variant?: 'default' | 'info' | 'success' | 'warning' | 'danger'
  /** 참이면 닫기 버튼을 그린다. 실제로 숨기는 것은 close 이벤트를 받은 호출부가 한다 */
  closable?: boolean
  closeLabel?: string
  /** CSS 너비 값 */
  width?: string
}

interface AToastEmits {
  action: () => void
  close: () => void
}

interface AToastSlots {
  default?: (props: Record<string, never>) => any
}
```

## 예시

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

## 참고

- 표시용 박스다. 화면 고정 배치, 자동 사라짐, 여러 토스트 쌓기는 호출부가 구현한다.
- `closable`은 닫기 버튼과 `close` 이벤트만 제공한다. 토스트를 숨기는 것은 호출부가 한다.

## 알려진 한계

- `info`의 모양이 `AAlert`와 다르다. `AAlert`의 `info`는 아이콘이 중립 색(`text-primary`)이고, `AToast`의 `info`는 아이콘에 `status-info-text` 색을 쓴다.
- 버튼 스타일을 `AButton`과 별도로 정의한다. `AButton`의 모양이 바뀌면 함께 고쳐야 한다.
