<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ASwitch

Switch는 설정을 켜고 끄는 요소입니다. 주로 알림 받기나 자동 저장처럼 저장 버튼 없이 누르는 즉시 적용되는 설정에 사용됩니다. 켜짐과 꺼짐 상태가 모양으로 분명하게 구분되어 현재 설정 상태를 바로 알 수 있습니다.

- 분류: 선택
- 관련: [ACheckbox](ACheckbox.md), [ASegmentedControl](ASegmentedControl.md), [AButton](AButton.md)

## 쓰는 경우

- 알림 받기, 자동 저장처럼 누르는 즉시 적용되는 켜고 끄기 설정
- 목록이나 표의 행마다 기능을 바로 켜고 끄는 경우

## 쓰지 않는 경우

- 저장 버튼을 눌러야 적용되는 폼 안의 켜고 끄기, 약관 동의 → ACheckbox
- 둘 이상의 보기 방식 전환 → ASegmentedControl
- 누르면 한 번 실행되는 동작 → AButton

## 규칙

- `v-model` 값은 boolean 이다.
- `label` prop 이 없다. 라벨 문구는 기본 슬롯에 넣는다(`<ASwitch v-model="on">자동 저장</ASwitch>`).
- 슬롯 문구 없이 쓰면 `aria-label` 속성을 준다. `ariaLabel` prop 은 없다. 표의 행에서는 행 이름을 넣는다("대기질 수집 사용").
- `id`, `aria-describedby`, `data-*` 같은 속성은 실제 스위치 버튼에 붙는다. `class`, `style` 만 바깥 label 에 붙으므로 배치는 `class` 로 한다.
- 즉시 적용이므로 `update:modelValue` 에서 바로 저장한다. 저장에 실패하면 값을 되돌리고 AToast `variant="danger"` 로 알린다.
- 저장 중 다시 누르지 않게 하려면 처리하는 동안 `disabled` 를 켠다.

## 타입

```ts
interface ASwitchProps {
  modelValue?: boolean
  disabled?: boolean
  /** form 으로 제출할 때의 필드 이름. 비어 있으면 제출용 input 을 만들지 않는다 */
  name?: string
  /** 켜졌을 때 제출되는 값 */
  value?: string
  /** 꺼졌을 때 제출되는 값. 지정하지 않으면 꺼졌을 때는 아무 값도 제출하지 않는다 */
  offValue?: string
}

interface ASwitchEmits {
  'update:modelValue': (value: boolean) => void
}

interface ASwitchSlots {
  default?: (props: Record<string, never>) => any
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ASwitch } from '@mobigen/rnd-design-system'

const on = ref(true)
</script>

<template>
  <ASwitch v-model="on">Switch</ASwitch>
  <ASwitch :model-value="false" disabled>Disabled</ASwitch>
  <ASwitch v-model="on" name="autosave" value="yes">폼으로 제출</ASwitch>
</template>
```

## 참고

- `class`, `style`은 바깥 label에, `aria-label`, `id` 같은 나머지 속성은 실제 스위치 버튼에 전달된다. 라벨 문구 없이 쓸 때는 `aria-label`을 준다.
- `name`이 있으면 숨은 `<input type="hidden">`으로 값을 제출한다. 켜져 있으면 `value`를, 꺼져 있으면 `offValue`가 지정된 경우에만 `offValue`를 싣는다. `offValue`가 없으면 네이티브 checkbox처럼 꺼졌을 때 아무 값도 제출되지 않는다.
- 폼 값은 숨은 input으로 제출한다. 네이티브 checkbox가 아니므로 `required` 검증이나 `<form>` reset에는 반응하지 않는다.
