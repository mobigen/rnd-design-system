<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ALabel

Label은 입력 요소의 이름을 표시하는 요소입니다. Input, Select, Textarea는 자체 `label` 속성으로 같은 모양의 이름을 달 수 있으므로, 주로 그 밖의 입력 요소에 이름을 붙일 때 사용됩니다. 필수 입력 표시와 비활성 상태를 지원하여 다른 입력 요소와 같은 모양을 유지합니다.

- 분류: 값 입력
- 관련: [AFormField](AFormField.md), [AInput](AInput.md), [ASwitch](ASwitch.md)

## 쓰는 경우

- 이름 기능이 없는 입력(직접 만든 입력, 네이티브 요소)에 화면에 보이는 이름을 붙이는 경우
- 설정 행처럼 이름은 왼쪽, ASwitch 는 오른쪽에 떨어뜨려 두는 경우
- 다른 입력의 `label` 과 같은 모양의 이름이 필요한 경우

## 쓰지 않는 경우

- `AInput`, `ASelect`, `ATextarea`, `ANumberInput`, `ADatePicker`, `ATagInput` 의 이름 → 각 컴포넌트의 `label` prop
- 이름과 함께 도움말, 오류 문구가 필요한 경우 → AFormField
- 체크박스 묶음, 라디오 묶음 전체의 이름 → AFormField
- 이름을 화면에 보이지 않는 경우 → 입력 요소의 `aria-label`

## 규칙

- `htmlFor` 에 연결할 입력 요소의 `id` 를 준다. `id` 가 실제 입력 요소에 붙는지 확인한다(ASwitch 는 `id` 가 스위치 버튼에 붙는다).
- `htmlFor` 를 주지 않으면 입력과 연결되지 않는다. 연결 없이 제목 글자로만 쓰지 않는다.
- `required` 를 켜면 연결된 입력에도 `required` 또는 `aria-required="true"` 를 같이 준다.
- 입력이 비활성이면 `disabled` 를 함께 켜서 이름 색을 맞춘다.
- 이름 문구는 기본 슬롯으로 넣는다. `text-*` 클래스로 크기나 색을 바꾸지 않는다.

## 타입

```ts
interface ALabelProps {
  /** 연결할 입력 요소의 id */
  htmlFor?: string
  disabled?: boolean
  /** 참이면 내용 뒤에 필수 표시(별표)를 붙인다 */
  required?: boolean
}

interface ALabelSlots {
  default?: (props: Record<string, never>) => any
}
```

## 예시

```vue
<script setup>
import { ALabel } from '@mobigen/rnd-design-system'
</script>

<template>
  <ALabel html-for="notify">알림 받기</ALabel>
  <ALabel disabled>비활성</ALabel>
  <ALabel html-for="owner" required>담당자</ALabel>
</template>
```

## 참고

- `required` 는 별표만 보여준다. 별표는 보조기기에 읽히지 않으므로, 연결된 입력 요소에 `required` 나 `aria-required` 를 따로 지정해야 한다. (`AInput` · `ASelect` · `ATextarea` 는 자체 `required` prop 이 별표와 네이티브 `required` 를 함께 처리한다.)
