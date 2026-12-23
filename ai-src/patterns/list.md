title: 목록 화면
summary: 여러 건을 검색하고 걸러서 표로 보고, 골라서 한꺼번에 처리하는 화면

## 쓰는 경우
- 과제 목록, 데이터셋 목록, 사용자 관리처럼 같은 형식의 데이터가 여러 건인 화면
- 검색, 상태 필터, 일괄 내보내기나 삭제가 필요한 화면

## 화면 구성
1. 바깥: `flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface`
2. 페이지 헤더: `ABreadcrumb`, 제목 `h1 text-3xl font-bold`, 설명 `text-base text-text-secondary`(대상과 건수), 오른쪽에 주요 버튼 `AButton variant="primary"` 하나
3. 목록 영역: `section flex flex-col gap-4`. 카드로 감싸지 않는다
4. 도구 줄: 검색 `AInput search clearable`, 필터 `AFilterChip` 묶음, 오른쪽 끝에 전체 건수
5. 표: `ADataTable multiple`. 이름 열은 두 줄(이름 `font-medium`, 아래에 번호 `text-sm text-text-secondary`)
6. 쪽 넘기기: 표 바로 아래 `APagination`
7. 일괄 동작: `ASelectionBar` (화면 아래에 떠 있다), 삭제는 `AAlertDialog` 로 확인

## 규칙
- 사람 열(연구책임자, 이름)은 셀 슬롯에서 `AAvatar size="sm"`(이름 첫 글자, `aria-hidden="true"`) 와 이름을 `flex items-center gap-2` 로 나란히 둔다.
- 상태 열은 모두 `ABadge` 로 보이고 색의 세기로 순서를 둔다. 문제가 있는 상태는 `warning`, `danger`, 정상 진행은 `primary`, 끝난 상태는 `neutral` 이다.
- 검색 입력에 보이는 라벨이 없으면 `aria-label` 을 준다.
- 필터 칩 묶음은 `role="group"` 과 `aria-label` 을 준 요소로 감싼다. 칩의 켜짐 상태는 호출부 배열로 계산한다.
- 표에는 `aria-label` 을 주고, `multiple` 이면 `rowSelectLabel` 에 행을 구분하는 함수를 넘긴다.
- 날짜, 번호, 금액 셀은 `tabular-nums` 로 자릿수를 맞춘다.
- 결과가 없으면 `empty` 슬롯에 `AEmptyState` 를 두고, `description` 슬롯의 글자 버튼("조건을 모두 해제")으로 필터를 비운다.
- 검색어, 필터, 쪽 크기가 바뀌면 `page` 를 1로 되돌리고 선택을 비운다.
- `APagination` 의 문구(`prevLabel`, `nextLabel`, `perPageLabel`, `perPageText`, `pageText`)를 모두 한국어로 넘긴다.
- 선택 막대의 삭제는 `variant="danger"` 로 두고 확인 창을 거친다. 확인 창 제목에 지울 건수를 쓴다.
- 서버에서 불러오는 중에는 표 자리에 `ASkeleton` 을 보인다.

## 흔한 실수
- 표를 카드 상자로 감싸고 그 바깥을 회색 바탕으로 둔다.
- 상태마다 서로 다른 진한 색(`success`, `info`, `warning`)을 붙여 문제 있는 행이 묻힌다.
- 표 안에 체크박스 열을 직접 만든다 → `multiple` 을 켠다.
- 쪽 번호 버튼을 직접 만든다 → `APagination` 을 그대로 쓴다.
- 결과가 없을 때 빈 표만 남긴다.
