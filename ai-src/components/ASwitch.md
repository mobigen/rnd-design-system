category: 선택
related: ACheckbox, ASegmentedControl, AButton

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
