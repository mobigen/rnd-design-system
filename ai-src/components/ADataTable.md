category: 데이터 보여 주기
related: APagination, AEmptyState, ASkeleton, ASheet, ASelectionBar

## 쓰는 경우
- 파일 목록, 작업 이력, 사용자 목록처럼 같은 형식의 항목을 행과 열로 비교하는 경우
- 행 하나를 골라 옆 패널이나 ASheet 에 상세를 보여 주는 목록-상세 화면
- `multiple` 로 여러 행을 골라 ASelectionBar 로 한꺼번에 처리하는 목록

## 쓰지 않는 경우
- 항목마다 형식이 다르거나 요약 카드로 보여 주는 경우 → ACard
- 계층이 있는 항목 → ATreeView
- 설정값 몇 개를 이름-값으로 보여 주는 경우 → ACard 안에 직접 배치

## 규칙
- 행마다 고유한 `id` 를 넣는다. 서버 데이터에 없으면 받은 뒤 만들어 넣는다.
- `v-model` 은 선택된 행의 `id` 하나다(없으면 `null`). `multiple` 을 켜면 `id` 배열이고 초깃값은 `[]` 로 둔다.
- 여러 행 선택은 `multiple` 로 켠다. 체크박스 열은 표가 그리므로 `cell-<key>` 슬롯에 ACheckbox 를 직접 넣지 않는다.
- `multiple` 이면 `rowSelectLabel` 에 행을 구분하는 함수(`(row) => row.name + ' 선택'`)를 넘긴다. 기본값은 모든 행이 같은 이름이다.
- 선택해서 할 일이 없는 표는 `:selectable="false"` 로 둔다. 기본값이 `true` 라 그대로 두면 행이 클릭 대상처럼 보인다.
- 표의 접근성 이름은 `aria-label` 속성으로 준다. 화면에 표 제목이 보여도 표와 연결되지 않는다.
- 상태는 `cell-<key>` 슬롯에 `ABadge` 로, 행 동작은 같은 슬롯에 `AButton size="sm"` 이나 ADropdownMenu 로 넣는다. 슬롯 안 버튼을 눌러도 행이 선택되지 않는다.
- 열 너비는 `width` 에 grid 트랙 값(`'120px'`, `'2fr'`)으로 주고, 숫자 열은 `align: 'right'` 로 둔다.
- 데이터가 없을 때는 `empty` 슬롯에 `AEmptyState` 를 `:bordered="false"` 로 넣는다. 불러오는 중에는 표 대신 ASkeleton 을 보인다.
- 정렬할 열은 `sortable: true` 로 두고 `v-model:sort` 로 상태(`{ key, direction }` 또는 `null`)를 받는다. 표는 머리 표시만 바꾸고 `rows` 를 정렬하지 않으므로, 호출부가 그 값으로 전체 데이터를 정렬한 뒤 지금 쪽의 행을 넘긴다. 기본 정렬이 있으면 `sort` 초깃값에 넣어 머리에 보이게 한다.
- 이름, 날짜, 숫자 열처럼 기준이 분명한 열만 `sortable` 로 둔다. 배지, 행 동작 열에는 두지 않는다.
- 쪽 넘기기 기능은 없다. 표 아래 APagination 으로 붙인다.
