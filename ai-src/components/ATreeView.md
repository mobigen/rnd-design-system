category: 선택
related: ASelect, ADataTable, ACheckbox

## 쓰는 경우
- 데이터 카탈로그 분류, 파일 구조, 조직도처럼 계층이 있는 항목을 탐색하는 경우
- 계층 안에서 항목 하나를 골라 옆 영역에 상세를 보여 주는 경우
- 상위 항목 단위로 하위 항목을 한꺼번에 고르는 경우(`checkable`)

## 쓰지 않는 경우
- 계층 없는 선택지에서 고르는 경우 → ASelect
- 항목마다 여러 속성을 비교해야 하는 경우 → ADataTable
- 서비스 기능 영역 사이 이동 → ANavigationMenu

## 규칙
- `ariaLabel` 을 준다. 트리가 무엇의 목록인지 쓴다("데이터 카탈로그").
- `items` 는 `{ id, label, children, hasChildren, loading, icon, count, disabled }` 배열이다. `id`, `label` 은 필수다.
- 하위 항목을 서버에서 나눠 받으면 `hasChildren: true` 로 화살표를 보이고, `expand` 에서 불러와 `children` 을 채운다. 빈 `children: []` 만으로는 화살표가 나오지 않는다.
- 펼침은 `v-model:expanded` 로 묶는다. 묶지 않으면 화살표를 눌러도 펼쳐지지 않는다. 처음부터 펼칠 항목은 그 배열에 id 를 넣어 둔다.
- 선택은 `v-model`(id 하나), 체크는 `checkable` 과 `v-model:checked`(id 배열)로 따로 묶는다. 체크를 켜도 선택은 별개로 동작한다.
- 선택한 노드 전체가 필요하면 `select` 이벤트를 받는다. `v-model` 에는 id 만 들어온다.
- 줄 오른쪽 동작은 `actions` 슬롯에 둔다. 아이콘 버튼에는 노드 이름을 넣은 `aria-label` 을 준다("대기질 하위 항목 추가").
- `icon` 에는 `@lucide/vue` 아이콘 컴포넌트를 넘긴다. 아이콘을 모두 숨기려면 `:show-icons="false"` 를 준다.
