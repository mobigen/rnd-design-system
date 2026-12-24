title: 카탈로그 화면
summary: 데이터셋, 모델, API 같은 자원을 검색하고 걸러서 카드나 목록으로 보는 화면

## 쓰는 경우
- 데이터 카탈로그, 모델 저장소, API 목록처럼 자원마다 종류, 규모, 담당자를 함께 보여 줘야 하는 화면
- 사용자가 무엇을 찾을지 먼저 검색하는 화면. 행을 골라 한꺼번에 처리하는 일이 주된 화면이면 목록 화면(`ADataTable`)을 쓴다

## 화면 구성
1. 바깥: `flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface`
2. 페이지 헤더: 제목 `h1 text-3xl font-bold`, 설명 한 줄, 오른쪽에 보조 버튼(`secondary`)과 주요 버튼(`primary`) 하나씩
3. 요약 수치: `dl grid grid-cols-4 gap-4`. 칸마다 `rounded-xl border border-border-subtle p-5` 안에 이름(`text-sm font-medium text-text-secondary`)과 오른쪽 아이콘 칸(`size-8 rounded-lg bg-tone-primary-bg text-tone-primary-text`), 큰 값(`text-3xl font-bold tabular-nums`), 지난달 대비 증감(화살표 + 값, 좋은 변화는 `text-status-success-text`, 나쁜 변화는 `text-status-danger-text`), 오른쪽 아래 비율 눈금 20칸(칠한 칸 `bg-border-strong`, 빈 칸 `bg-border-subtle`. 숫자보다 튀지 않게 회색으로 둔다, `role="img"` 와 `aria-label`)
4. 검색: `AInput search clearable size="lg"` 를 `max-w-2xl` 칸에 두고, 아래에 자주 찾는 태그 `AFilterChip` 묶음
5. 범위 탭: `ALineTabs`(전체, 내 자원, 즐겨찾기). 탭 이름 뒤에 건수를 붙인다
6. 본문: `flex gap-10 items-start`. 왼쪽 `aside sticky top-8 w-56` 필터, 오른쪽 결과 영역
7. 왼쪽 필터: 종류와 상태는 `ACheckbox` 와 오른쪽 끝 건수, 갱신 시점과 공개 범위는 `ARadioGroup`. 묶음 사이는 `h-px bg-border-subtle` 선
8. 결과 줄: 왼쪽에 "자원 N건"과 적용된 조건 칩(`AFilterChip active`) 그리고 초기화 버튼, 오른쪽에 정렬 `ASelect size="md"` 와 보기 전환 `ASegmentedControl`
9. 결과: `AResourceList`. `actions` 슬롯에 즐겨찾기 버튼과 `ADropdownMenu`
10. 쪽 넘기기: 결과 바로 아래 `APagination`

## 규칙
- 결과 줄의 정렬과 보기 전환은 높이 32px 로 맞춘다(`ASelect size="md"`, `ASegmentedControl` 기본 `sm`).
- 범위 탭 건수는 다른 필터와 상관없이 센다. 필터 체크박스 옆 건수는 자기 조건만 뺀 결과로 센다.
- 검색은 이름뿐 아니라 설명과 태그에서도 찾는다. 태그 칩은 다시 누르면 꺼진다.
- 적용된 조건은 결과 줄에 칩으로 모두 보이고, 칩을 누르면 그 조건만 꺼진다.
- 즐겨찾기 버튼은 `AButton variant="ghost" size="sm" icon-only` 에 `aria-label`(자원 이름 포함)과 `aria-pressed` 를 준다. 켜진 별은 `fill="currentColor"` 와 `text-status-warning-solid`(면 채움용 호박색)다. 글자용 `text-tone-yellow-text` 는 어두워 칙칙하다.
- 조건, 범위, 정렬, 쪽 크기가 바뀌면 `page` 를 1로 되돌린다.
- 결과가 없으면 `AEmptyState` 에 "조건 모두 해제" 버튼을 둔다.
- 보기 방식 기본값은 목록이다. 고른 값은 다음 방문에도 남긴다.

## 흔한 실수
- 요약 수치에 증감 색을 오름은 초록, 내림은 빨강으로 고정한다. 문제 건수가 늘면 나쁜 변화이므로 빨강이다.
- 검색창을 정렬 선택과 같은 크기로 도구 줄 구석에 둔다. 이 화면에서는 검색이 첫 동작이다.
- 정렬 `ASelect` 에 `size` 를 빠뜨려 기본 `xl` 높이로 어긋난다.
- 적용된 조건을 왼쪽 필터에만 보여 줘서 지금 무엇으로 걸렀는지 한눈에 알 수 없다.
