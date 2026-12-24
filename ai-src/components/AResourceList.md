category: 데이터 보여 주기
related: AMediaCard, ADataTable, ASegmentedControl, ADropdownMenu

## 쓰는 경우
- 데이터셋, 테이블, 모델, API, 파일처럼 데이터 자원을 훑어보고 하나를 골라 여는 경우 (데이터 카탈로그, 자원 관리)
- 같은 목록을 카드 격자와 한 줄 목록 중 사용자가 골라 보게 하는 경우
- 자원마다 규모(행 수, 용량), 컬럼, 담당자, 수정 시점을 함께 보여 주는 경우

## 쓰지 않는 경우
- 열 기준으로 정렬하거나 여러 행을 골라 한꺼번에 처리해야 하는 경우 → ADataTable
- 대표 이미지가 있는 글(자료실, 공지)을 보여 주는 경우 → AMediaCard
- 자원 하나의 속성을 자세히 보여 주는 경우 → ADescriptionList

## 규칙
- 보기 전환은 목록 위 오른쪽에 `ASegmentedControl`(카드 / 목록)을 두고 그 값을 `view` 에 넘긴다. 고른 값은 다음 방문에도 남긴다.
- 목록 위 도구 줄은 검색 `AInput size="md"`, 정렬 `ASelect size="md"`, 보기 전환 `ASegmentedControl`(기본 `sm`)으로 높이를 32px 로 맞춘다. `ASelect` 는 기본이 `xl` 이라 `size` 를 빠뜨리면 높이가 어긋난다.
- 상세로 가는 주소가 있으면 항목에 `href` 를 주고, 화면 안에서 여는 경우(시트, 대화상자)는 `@open` 을 받는다. 항목을 `a` 나 `button` 으로 다시 감싸지 않는다.
- 더보기 메뉴는 `#actions="{ item }"` 슬롯에 `ADropdownMenu` 를 `icon-only` `variant="ghost"` `size="sm"` `align="end"` 로 넣고, `aria-label` 에 항목 이름을 넣는다.
- `type` 은 dataset, table, model, api, file 중 하나로 준다. 아이콘 칸 색은 하나로 정해져 있어 바꾸지 않는다.
- `stats` 는 2 ~ 3개까지 둔다. 데이터셋과 테이블은 행, 컬럼, 용량(또는 갱신 주기), 모델은 파라미터, 대표 지표, 용량, API 는 엔드포인트, 호출 수, 응답 시간이다. 같은 종류끼리는 이름과 순서를 같게 한다.
- 값은 화면에 그대로 보이므로 호출부가 미리 줄여 쓴다 ('2.1M', '48 GB', '2일 전').
- `fields` 는 대표 컬럼 4 ~ 5개만 넣고 전체 수는 `fieldCount` 로 준다. 컬럼이 없는 모델과 API 는 비운다.
- `status` 는 상태가 있는 자원에만 쓴다. 공개, 완료는 success, 진행 중은 info, 점검과 경고는 warning, 실패는 danger, 비공개와 보관은 neutral 이다.
- 카드 열 수는 `columns` 를 주지 않고 기본값 auto 에 맡긴다. 화면 폭에 따라 열이 늘고 줄며 5열을 넘지 않는다. 열 수를 꼭 고정해야 할 때만 2 ~ 5 를 준다.
- 항목이 수십 개를 넘으면 아래에 `APagination` 을 둔다.
