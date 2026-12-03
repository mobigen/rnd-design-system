<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AFormField

Form Field는 입력 요소 하나에 라벨, 도움말, 오류 메시지를 함께 붙이는 묶음입니다. 주로 체크박스 묶음이나 직접 만든 입력처럼 라벨 기능이 없는 요소에 사용됩니다. 어느 입력에서든 라벨과 메시지의 위치, 색, 간격을 같게 맞춰 화면마다 오류 표시가 달라지지 않게 합니다.

- 분류: 값 입력
- 관련: [ACheckbox](ACheckbox.md), [ALabel](ALabel.md), [AInput](AInput.md)

## 쓰는 경우

- ACheckbox 묶음처럼 라벨 기능이 없는 입력에 라벨, 도움말, 오류를 붙이는 경우
- 과제에서 직접 만든 입력 요소에 디자인 시스템과 같은 라벨과 메시지 모양을 맞추는 경우

## 쓰지 않는 경우

- `AInput`, `ASelect`, `ATextarea`, `ANumberInput`, `ADatePicker`, `ATagInput`, `AFileUpload` → 각 컴포넌트의 `label`, `hint`, `error` prop
- 체크박스 하나(약관 동의) → ACheckbox 만 쓴다
- 라디오 묶음 → ARadioGroup (`ariaLabel`)

## 규칙

- 기본 슬롯의 `attrs` 를 입력 요소에 `v-bind="attrs"` 로 붙인다. 붙이지 않으면 라벨, 오류 문구가 입력과 연결되지 않는다.
- 묶음은 `role="group"` 요소에 `v-bind="attrs"` 와 `:aria-labelledby="labelId"` 를 준다. 라벨이 `<label for>` 라서 `div` 에는 이름이 붙지 않는다.
- 오류는 `error` 로 넘긴다. 입력 아래에 빨간 글자를 직접 그리지 않는다.
- `disabled` 는 라벨 색만 바꾼다. 안쪽 입력에도 슬롯의 `disabled` 값을 직접 넘긴다.

## 타입

```ts
interface AFormFieldProps {
  label?: string
  /** 입력 요소에 붙일 id. 지정하지 않으면 자동 생성된다 */
  id?: string
  hint?: string
  /** 값이 있으면 도움말 대신 빨간 글자로 보이고 슬롯의 invalid 가 참이 된다 */
  error?: string
  required?: boolean
  disabled?: boolean
}

interface AFormFieldSlots {
  default?: (props: { id: string; labelId: string; describedBy: string | undefined; invalid: boolean; required: boolean; disabled: boolean; attrs: Record<string, any> }) => any
}
```

## 예시

```vue
<script setup>
import { AFormField, ACheckbox } from '@mobigen/rnd-design-system'
</script>

<template>
  <AFormField label="알림 받을 방법" hint="하나 이상 고릅니다." required>
    <template #default="{ attrs }">
      <div role="group" v-bind="attrs" :aria-labelledby="`${attrs.id}-label`">
        <ACheckbox>이메일</ACheckbox>
        <ACheckbox>문자 메시지</ACheckbox>
      </div>
    </template>
  </AFormField>
</template>
```

## 참고

- `attrs`에는 `id`, `aria-describedby`, `aria-invalid`, `aria-required`가 들어 있다. 입력 요소에 `v-bind="attrs"`로 붙이면 라벨, 메시지와 연결된다.
- Input, Select, Textarea처럼 `label` 속성이 있는 컴포넌트는 Form Field로 감싸지 않고 그대로 쓴다.
