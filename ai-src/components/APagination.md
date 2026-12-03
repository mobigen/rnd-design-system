category: 이동과 전환
related: ADataTable, AEmptyState

## 쓰는 경우
- 표, 검색 결과처럼 항목이 많은 목록 아래에서 쪽을 넘기는 경우
- 한 쪽에 보여 줄 개수를 사용자가 고르게 하는 경우

## 쓰지 않는 경우
- 순서대로 입력하는 여러 단계 → AStepper
- 결과가 없는 목록 → AEmptyState (페이지 이동을 보이지 않는다)

## 규칙
- `v-model:page` 와 `v-model:per-page` 를 함께 쓴다. 페이지는 1부터 센다.
- 페이지 수는 `total`(전체 항목 수) 또는 `pageCount` 로 준다. 서버가 전체 개수를 주면 `total` 을 넘긴다.
- 목록을 자르거나 서버에 다시 요청하는 것은 호출부가 한다. `page`, `perPage` 가 바뀔 때 데이터를 불러온다.
- `perPage` 가 바뀌면 호출부가 `page` 를 1로 되돌린다. 컴포넌트는 범위를 넘을 때만 마지막 쪽으로 옮긴다.
- 한국어 화면에서는 `prevLabel`, `nextLabel`, `perPageLabel`, `perPageText`, `pageText` 를 모두 넘긴다. `perPageText` 와 `pageText` 는 문자열이 아니라 함수다.
- 쪽 번호 버튼은 없다. 이전, 다음과 현재 쪽 문구만 있다.
- 목록 바로 아래에 둔다. 목록과 떨어뜨려 페이지 맨 아래에 따로 두지 않는다.
