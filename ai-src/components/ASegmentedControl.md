category: 선택
related: ARadioGroup, ALineTabs, AMenubar, AButton

## 쓰는 경우
- 같은 내용의 보기 방식 2 ~ 3개를 바꾸는 경우 (목록/격자, 정렬 순서, 밀도)
- 툴바, 카드 머리에서 누르는 즉시 화면에 반영되는 가벼운 선택

## 쓰지 않는 경우
- 폼에서 저장할 값을 고르는 경우 → ARadioGroup
- 한 대상의 다른 정보를 나눠 보는 경우 (개요, 분석, 이력) → ALineTabs
- 한 화면 안에서 작업 영역, 모드 전환 (상단 메뉴 막대) → AMenubar
- 서비스 기능 영역 사이 이동 → ANavigationMenu

## 규칙
- `ariaLabel` 을 준다("보기 방식"). 라벨을 보여 주는 슬롯이 없다.
- `v-model` 은 필수이고 `options` 중 하나의 `value` 로 시작한다. 빈 값으로 시작하지 않는다.
- `options` 는 `{ value, label, disabled }` 배열이다. 아이콘 슬롯이 없으므로 `label` 은 짧은 글자로 쓴다.
- 고르면 즉시 화면에 반영한다. 적용 버튼을 따로 두지 않는다.
- 같은 툴바의 다른 컨트롤과 높이를 `size` 로 맞춘다. `sm` 은 `h-control-sm`, `md` 는 `h-control-md` 다.
