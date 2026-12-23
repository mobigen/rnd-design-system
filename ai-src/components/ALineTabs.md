category: 이동과 전환
related: AMenubar, ANavigationMenu, ASegmentedControl, ACard

## 쓰는 경우
- 한 대상의 여러 정보를 나눠 보는 경우 (개요, 분석, 이력)
- 상세 화면에서 같은 대상의 내용을 영역별로 바꿔 보는 경우
- 탭이 많아 폭을 넘칠 수 있는 경우 (가로 스크롤된다)

## 쓰지 않는 경우
- 서비스의 큰 기능 영역 사이 이동 → ANavigationMenu
- 한 화면 안에서 작업 영역, 모드 전환 (상단 메뉴 막대) → AMenubar
- 같은 내용의 보기 방식 2 ~ 3개 전환 (목록/격자, 정렬 순서) → ASegmentedControl
- 순서대로 입력하는 여러 단계 → AStepper

## 규칙
- 탭 내용은 기본 슬롯에 넣는다. 슬롯의 `value` 로 `v-if` 분기하면 패널의 `role="tabpanel"` 과 탭 연결은 컴포넌트가 붙인다. 호출부가 `role="tabpanel"` 요소를 따로 만들지 않는다.
- `tabs` 는 `{ label, value, disabled }` 배열이다. `value` 를 주고, `v-model` 은 그 `value` 문자열과 비교한다. 숫자 값은 쓰지 않는다.
- `value` 를 생략하면 `label` 이 값이 된다. 문구가 바뀌면 값도 바뀌므로 `value` 를 명시한다.
- `v-model` 초기값을 생략하면 마운트할 때 첫 활성 탭 값이 채워진다. 처음 보여 줄 탭이 정해져 있으면 그 값을 초기값으로 준다.
- 화면에 탭 목록을 설명하는 제목이 없으면 `ariaLabel` 을 준다.
- 탭에 아이콘, 개수 배지를 넣는 슬롯은 없다. 문구만 쓴다.
