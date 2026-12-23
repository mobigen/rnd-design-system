category: 알림과 상태
related: ADataTable, ASkeleton, AAlert, AButton

## 쓰는 경우
- 검색이나 필터 결과가 0건인 경우
- 아직 등록한 데이터가 없는 목록, 표, 카드 자리
- 상위 조건을 골라야 열리는 영역처럼 지금은 보여 줄 것이 없는 좁은 자리(`size="sm"`)

## 쓰지 않는 경우
- 불러오는 중 → ASkeleton 또는 ASpinner
- 불러오기 실패, 권한 없음 같은 오류 → AAlert (`variant="danger"`)
- 방금 한 동작의 결과 알림 → AToast

## 규칙
- `title` 에는 상황을, `description` 에는 이유와 다음에 할 수 있는 일을 쓴다.
- 다음 동작이 있으면 `default` 슬롯에 `AButton variant="secondary"` 로 넣는다(필터 해제, 첫 항목 만들기).
- 점선 테두리(`bordered`)는 기본으로 꺼져 있다. 카드나 표 안에서는 켜지 않는다. ADataTable 은 `empty` 슬롯에 넣는다.
- md 크기는 아이콘을 겹친 카드 그림으로 그린다. 상황에 맞는 아이콘을 준다(검색 결과 없음 `SearchX`, 받은 것 없음 `Inbox`, 파일 없음 `FileX`).
- 설명 문장 안에 짧은 복구 동작을 넣을 때는 `description` 슬롯에 글자 버튼(`button` 에 `underline`)을 넣는다. 동작이 화면의 주요 다음 단계면 `default` 슬롯의 AButton 을 쓴다.
- `icon` 에는 `@lucide/vue` 컴포넌트를 넘긴다(`:icon="SearchX"`). 문자열 이름은 그려지지 않는다.
- `description` 의 줄바꿈은 `\n` 문자로 넣는다. HTML 태그는 글자로 보인다.
- 사이드바처럼 좁은 자리에는 `size="sm"` 을 쓰고 설명 한 줄만 둔다.
