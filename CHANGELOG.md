# Changelog

버전 규칙은 [Semantic Versioning](https://semver.org/lang/ko/)을 따른다. 1.0.0 전에는 다음처럼 쓴다.

- 0.x.0: 컴포넌트 추가, props 이름 변경처럼 사용하는 쪽 코드를 고쳐야 할 수 있는 변경
- 0.x.y: 버그 수정, 토큰 값 조정, 문서 수정

변경 사항은 위에서부터 최신순으로 적는다. 사용하는 쪽 코드를 고쳐야 하는 항목은 **호환성** 으로 표시한다.

## [Unreleased]

### 추가

- ANotificationList 를 추가했다. 받은 알림을 날짜 묶음(오늘, 이번 주, 이전)별로 늘어놓고, 읽지 않은 것만 보기, 모두 읽음, 알림 종류 탭을 제공한다. 읽음 처리는 `select`, `read-all` 을 받아 호출부가 한다. 사이드바형, 상단 메뉴형 레이아웃 예시의 알림 패널을 이 컴포넌트로 바꿨다.
- All Components 에 ASideNav, AResourceList, ANotificationList, ADescriptionList 의 움직이는 썸네일을 넣었다.
- 화면 예시에 카탈로그 화면(`patterns/catalog`)을 추가했다. 요약 수치, 큰 검색과 자주 찾는 태그, 범위 탭(전체, 내 자원, 즐겨찾기), 왼쪽 필터, 적용된 조건 칩, AResourceList 결과와 즐겨찾기 버튼으로 이루어진다.
- 목록 화면 예시에 요약 수치(아이콘, 지난달 대비 증감, 비율 눈금), 범위 탭, 전문기관 선택, 내보내기 버튼을 넣었다.
- AResourceList 를 추가했다. 데이터셋, 테이블, 모델, API, 파일 같은 데이터 자원을 `view` 값에 따라 카드 격자(`grid`)나 한 줄 목록(`list`)으로 늘어놓는다. 카드는 종류 아이콘과 형식, 상태를 담은 머리 줄, 규모 숫자(`stats`), 컬럼 미리보기(`fields`), 담당자와 수정 시점을 보여 주고, 더보기 메뉴는 `actions` 슬롯에 넣는다. 카드 열 수는 기본(`columns="auto"`)으로 화면 폭에 맞춰 늘어나며 5열을 넘지 않는다.
- 문서 사이트 사이드바의 All Components 를 상자로 강조하고, 아직 열어 보지 않은 사람에게 점을 깜빡여 보여 준다.
- AButton 에 `variant="inverse"` 를 추가했다. 선택 막대처럼 어두운 면 위에 놓는 글자 버튼이다.
- 문서 사이트를 `main` push 때마다 GitHub Actions 로 GitHub Pages(`docs.iris.tools/rnd-design-system/`)에 자동 배포한다. 문서 검색이 쓰는 `search-insights` 를 개발 의존성에 넣어 CI 의 `npm ci` 실패를 고쳤다.
- 컴포넌트 테스트(`npm test`, Vitest + jsdom + axe-core)를 추가했다. 모든 컴포넌트를 문서 State 절과 같은 값으로 띄워 접근성 규칙을 검사하고, ASelect, ADialog, ATreeView, ADataTable 은 키보드 조작, 포커스 이동, 내보내는 값을 검사한다. `release:check` 와 CI 가 테스트를 돌리며, 실패하면 문서 사이트를 배포하지 않는다.
- 배포한 뒤 이미 열려 있던 문서 탭이 지워진 옛 파일을 불러오다 화면 예시가 비어 보이면 한 번 새로 고친다.

### 변경

- ADropdownMenu 트리거, APagination 이전·다음, AToast 액션, ASelectionBar 해제 버튼을 따로 정의하던 스타일 대신 `AButton` 으로 그린다. 버튼 모양을 바꾸면 한 곳만 고치면 된다. 이 때문에 ADropdownMenu 트리거 글자가 `font-medium` 이 되고, AToast 액션 글자는 `text-xs` 에서 `text-sm` 으로, APagination 버튼의 좌우 여백은 14px 에서 12px 로 바뀐다.
- 문서 사이트의 말투를 다듬었다. 컴포넌트 Notes 와 표 설명까지 모두 합니다체로 맞추고, 번역투("~에 대한", "제공한다", "해당")와 "~할 수 있습니다" 같은 표현을 줄였다. `ai/`, `ai-src/` 의 어색한 문장도 함께 고쳤다.
- A2UI 페이지의 동작 흐름과 플레이그라운드 사용법, LLM 페이지의 결과 점검을 글 목록 대신 그림과 카드(`GuideVisual`)로 보여 준다. Typography 페이지의 서체 설명과 단계별 쓰는 곳은 견본과 표 안으로 옮겼다.

### 수정

- AFormField 문서 예시의 체크박스에 글자가 보이지 않던 문제를 고쳤다. `ACheckbox` 는 글자를 기본 슬롯으로 받는데 `label` prop 으로 넘기고 있었다.

## [0.3.0] - 2026-12-23

### 추가

- LLM 안내 `ai/quality.md`(프로토타입처럼 보이는 실수, 위계, 예시 데이터 작성 기준)와 `ai/checklist.md`(끝내기 전 화면 띄워 보기, 상태별 확인, 키보드, 코드 검색, 결과 보고). `ai/rules.md` 에 "데이터 표기"(날짜, 일시, 기간, 수량, 금액, 빈 값)와 "화면 동작"(필터 변경, 중복 제출, 삭제 확인, 이탈 확인, 오류 포커스) 절을 더했다. 지침 파일 붙여 넣기 문구에 점검 한 줄을 더했다.
- `ASideNav`: 앱 왼쪽 주 메뉴. 과제 전환 머리(`title`, `subtitle`, `icon`, `switchable`), 메뉴 검색(`searchLabel`), 묶음 메뉴와 하위 메뉴(`items`), 건수와 배지(`count`, `badge`), 보조 링크(`links`), 계정 줄(`user`, `userMenu`). 사이드바형 레이아웃 예시가 이 컴포넌트를 쓴다.
- `ADataTable`: 열 머리 정렬. 열 옵션 `sortable` 과 `v-model:sort`(`{ key, direction }` 또는 `null`). 표는 화살표와 `aria-sort` 만 바꾸고 행 정렬은 호출부가 한다.
- `ACombobox`: 트리거 높이 `size`(sm, md, lg, xl, 기본 xl). 목록 위 도구 줄에서 검색 입력, 버튼과 높이를 맞춘다.
- `ADropdownMenu`: `iconOnly`. 트리거가 높이와 같은 폭의 정사각형이 되어 표의 행 메뉴로 쓴다.
- `ASelectionBar`: `reserveSpace`(기본 켬). 막대가 떠 있는 동안만 놓인 자리에 막대 높이만큼 빈 공간을 둬서 페이지 맨 아래 내용이 가려지지 않는다. 막대를 목록 맨 아래가 아닌 곳에 두었다면 위치를 옮기거나 이 값을 끈다.
- `ADescriptionList`: 항목 이름과 값을 짝지어 늘어놓는 읽기 전용 목록. `columns`(1~4), `layout`(horizontal, vertical), 빈 값 표시, `value` 슬롯, 항목별 `span`. 상세 화면 예시의 기본 정보를 이 컴포넌트로 바꿨다.
- LLM 작업 안내 `ai/` 를 패키지에 넣는다. 지켜야 할 규칙(`rules.md`), 상황별 컴포넌트 선택표(`choosing.md`), 과제 프로젝트 연결 방법(`setup.md`), 컴포넌트별 문서(`components/`)가 있다. 컴포넌트별 문서는 쓰는 경우, 쓰지 않는 경우, 규칙, 타입, 예시, 알려진 한계를 한 파일에 모은 것이다.
- 상태 채움 색 토큰 `color-status-{success,warning,danger,info}-solid`. 진행 막대, 상태 점처럼 면을 채울 때 쓴다. 글자색 토큰(`-text`)을 채움에 대신 쓰지 않는다.
- `AProgress`: `tone` prop(primary, success, warning, danger, info).
- `AAvatar`: `size`에 `xl`(56px), `2xl`(80px) 추가.
- `ADataTable`: 열 옵션 `wrap`. 긴 글을 말줄임하지 않고 줄바꿈한다.
- `ADataTable`: `multiple` prop 으로 여러 행을 고른다. 맨 앞에 체크박스 열과 전체 선택이 생기고 `v-model` 은 id 배열이 된다. 문구는 `selectAllLabel`, `rowSelectLabel` 로 바꾼다. `ASelectionBar` 와 함께 쓴다.
- `AAlertDialog`: `loading`, `closeOnConfirm` prop. `closeOnConfirm` 을 끄면 확인을 눌러도 닫히지 않아 처리 중 표시를 창 안에 보여 줄 수 있다.
- `ADropdownMenu`: 트리거 `size`(sm, md, lg, xl), 트리거 접근성 이름 `ariaLabel`, 트리거 모양 `variant`(secondary, ghost). ghost 는 테두리와 배경이 없다.
- `ALineTabs`: 패널 슬롯. 슬롯을 주면 `role="tabpanel"` 패널을 그리고 탭과 연결한다. 접근성 이름 `ariaLabel`.
- `AMenubar`: 접근성 이름 `ariaLabel`. 루트에 `role="toolbar"` 를 붙인다.
- `ACalendar`, `ADatePicker`: `locale` prop.
- `ATreeView`: 지연 로딩. 노드의 `hasChildren`, `loading` 과 `expand` 이벤트로 펼칠 때 하위 항목을 불러온다.
- `ATagInput`: `maxReachedLabel`. 최대 개수에 닿으면 입력칸을 읽기 전용으로 바꾸고 알린다.
- `AFileUpload`: `ariaLabel`, `requiredLabel`. 여러 파일을 받을 때 같은 이름의 파일은 `reject`(사유 `duplicate`)로 거절한다.
- A2UI 렌더러 PoC `@mobigen/rnd-design-system/a2ui`. 에이전트가 보낸 A2UI v1.0 메시지를 디자인 시스템 컴포넌트로 그린다. 카탈로그는 14종이고, 에이전트에 줄 카탈로그 문서 `a2ui/catalog.json`(작성 규칙 포함), 프레임워크와 무관한 `a2ui/core`, 확인용 `a2ui/fixtures`도 내보낸다. `@a2ui/web_core`(~0.18.0)와 `zod`는 선택 peer 의존성이라 A2UI를 쓰지 않는 과제는 설치하지 않아도 된다. 사용법은 `a2ui/README.md`, 설계와 한계는 `A2UI_POC_DESIGN.md`에 있다. 저장소에서는 `npm run build:a2ui`, `npm run check:a2ui`(`release:check`에 포함)를 쓰고, `npm run dev` 확인 화면에서 확인한다.
- A2UI 에이전트 시스템 프롬프트 `@mobigen/rnd-design-system/a2ui/system-prompt.md`. 메시지 형식 요약(`a2ui/catalog/protocol.md`)과 `catalog.json`을 합친 생성물로, LLM 을 부르는 서버가 그대로 넣는다. 사용법은 `a2ui/README.md`의 "에이전트 쪽"에 있다.
- `AMediaCard`: 위쪽 이미지(없으면 옅은 색 면)와 분류, 제목, 요약을 담은 글 카드. `href` 를 주면 카드 전체가 링크가 되고, `bookmarkable` 과 `v-model:bookmarked` 로 오른쪽 위 저장 버튼을 둔다.
- `AEmptyState`: md 크기의 아이콘을 겹친 카드 그림 안에 그리고 제목을 `text-lg` 로 키웠다. 설명 문장 안에 글자 버튼을 넣는 `description` 슬롯을 추가했다. **호환성**: `bordered` 기본값이 `false` 로 바뀌었다. 점선이 필요한 곳은 `bordered` 를 준다.
- `ASelectionBar`: 막대를 어두운 면(`bg-inverse-strong`)으로 바꿨다. 흰 본문 위에서 더 잘 보인다. 다크 테마의 밝기는 그대로다. **호환성**: 슬롯에 `variant="primary"` 버튼을 넣었다면 `secondary` 로 바꾼다. 짙은 남색이 막대에 묻힌다.
- 구분선 색 토큰 `color-border-subtle`(라이트 slate-100, 다크 slate-800). `border-default` 보다 옅다. 영역 사이 구분선과 표, 목록의 행 사이 선에 쓴다. `ADataTable` 행 사이, `AGantt` 행과 눈금, `AAccordion` 항목 사이 선과 화면 예시의 구분선을 이 토큰으로 바꿨다.
- 글 카드 표지 색 토큰 `color-cover-{blue,purple,warm,green,neutral}-{from,to}` 과 Primitive `color-{yellow,pink,orange,blue,indigo,purple,lime,teal}-300`. `AMediaCard` 의 이미지 없는 위쪽 면에 쓴다.
- `AGantt`: 여러 항목의 수행 기간과 평가 시점을 한 시간 축에 막대로 놓는 일정 차트. 오늘 선 기준으로 지난 기간과 남은 기간을 나누고, 늦어진 항목만 `tone` 으로 표시한다. 행 오른쪽 `aside` 슬롯에 D-day 나 상태를 둔다.
- 주 메뉴 면 토큰 `color-nav-{bg,bg-active,border,text,text-active,indicator}`. 사이드바와 로그인 브랜드 면에 쓰며 브랜드 색을 이 면에 모은다.
- 간트 차트 색 토큰 `color-timeline-{elapsed,remaining,milestone,today}`.
- 앱 주 메뉴 사이드바 폭 `nav-sidebar-width`(240px). 기존 `sidebar-width`(320px)는 필터, 상세 패널 같은 넓은 보조 영역에 쓴다.
- 화면 예시 7종(목록, 상세, 입력 폼, 대시보드, 로그인, 사이드바형 레이아웃, 상단 메뉴형 레이아웃). LLM 용 `ai/patterns/` 에 화면 구성, 규칙, 흔한 실수와 전체 코드를 넣고, 문서 사이트 Patterns 메뉴(`/patterns`)에서 같은 코드를 실제로 그려 보인다. 코드 원본은 문서 사이트 데모 하나이고 `npm run build:ai` 가 `ai/patterns/` 를 만든다. `check:ai` 가 원본과 생성물이 맞는지, 예시가 패키지 밖 모듈을 import 하지 않는지 검사한다. 문서 사이트 데모는 `@mobigen/rnd-design-system` 이름으로 컴포넌트를 import 할 수 있다.
- 문서 사이트에 "LLM으로 화면 만들기" 페이지(`/llm`). 과제 저장소에 `ai/` 를 연결하는 방법, 요청 예시와 결과 코드, 결과 점검표, A2UI 와의 차이를 안내한다. 사이드바 AI 묶음에서 A2UI 보다 앞에 둔다. 시작하기 페이지의 같은 절은 요약과 링크로 줄였다.
- 문서 사이트에 A2UI 페이지(`/a2ui`). 언제 쓰는지, 설치, 프론트와 서버 설정, 카탈로그 대응표와 라이브 예시가 있다.
- A2UI 확인 화면(`npm run dev`)에 "예시 요청". 요청 글 4개(회의실 예약, 과제 목록 표, 장애 신고, 학습 작업 상세)와 그 글로 LLM 이 만든 결과를 짝지어 두고, 고르면 결과 화면을 그린다. LLM 을 부르지 않으므로 API 키가 필요 없다. 예시는 `playground/a2ui-samples/` 에 있다.
- 문서 사이트 A2UI 페이지에 "직접 실행해 보기". 저장소를 받아 확인 화면을 띄우고, 예시 메시지와 예시 요청으로 화면을 만들어 보는 순서를 단계별로 안내한다. 문서 본문에 단계 번호 표시(`<div class="steps">`)를 쓸 수 있다.
- A2UI LLM 평가 도구. `eval/a2ui/`의 시나리오 10개를 `npm run eval:a2ui:generate`(Claude API)로 생성하고 `npm run eval:a2ui`로 스키마, 렌더, 작성 규칙을 채점한다. 패키지에는 넣지 않는다.
- 문서 사이트를 https://rnd-design-system.pages.dev/ (Cloudflare Pages)에 공개한다. GitHub Pages 용 워크플로 `.github/workflows/docs.yml` 도 두며, 하위 경로는 빌드할 때 `DOCS_BASE` 로 준다.

### 변경

- 문서 사이트 Icons 가이드: 크기와 색을 실제로 쓰이는 장면으로 보이고, 뜻별 아이콘 묶음(동작, 찾기와 정리, 이동, 상태, 대상)과 Do/Don't 를 더했다.
- A2UI 문서: 확인 화면에서 내가 쓰는 LLM 의 답(JSONL)을 붙여 넣어 그려 보는 방법을 더했다.
- 로그인 화면 예시: 브랜드 면을 화면 안쪽으로 들인 둥근 주 색 패널로 바꾸고, 빛 번짐, 기관 이름 알약, 다가오는 마감 카드 3개(가장 급한 것만 흰 카드)를 넣었다. 입력은 채움형(`variant="filled"`)이다.
- 사이드바형 레이아웃 예시: 사이드바를 흰 면으로 바꾸고 위쪽 선을 본문과 잇는다. 과제 전환, 메뉴 검색, 하위 메뉴 펼침, 건수와 마감 배지, 도움말, 사이드바 아래 계정 줄을 넣고, 현재 위치에 왼쪽 막대를 더했다. 계정 메뉴는 위쪽 막대에서 사이드바 아래로 옮겼다.
- `AFilterChip`: 고른 칩(`outline`)의 글자색을 진한 주 색에서 테두리와 같은 주 색(`text-action-primary`)으로 바꿨다.
- `ARadioGroup`, `AChoiceCard`: 고른 라디오 표시를 파란 테두리 원과 파란 점에서 주 색으로 채운 원과 흰 점으로 바꿨다.
- 화면 예시: 목록의 연구책임자 열과 상세의 참여 인력 이름 열에 이니셜 아바타(`AAvatar size="sm"`)를 넣었다.
- `AChoiceCard`: `multiple` prop 추가. 여러 카드를 고르며 `v-model` 은 value 배열, 표시는 원 안의 체크다.
- `ATagInput`: 태그를 흰 면과 테두리에서 옅은 파랑 면(`bg-tone-blue-bg`)에 파란 글자(`text-tone-blue-text`)로 바꿨다. 비활성 태그는 회색 면이다.
- `AButton`: `variant="outline"` 추가. 흰 면에 주 색 테두리와 글자이며, primary 다음으로 중요한 동작에 쓴다.
- `ASelectionBar`: 면을 검정에 가까운 색(`bg-inverse-strong`)에서 상단 메뉴 막대와 같은 남색(`nav-bg`)으로 바꿨다. 구분선과 테두리는 `nav-border`, 선택 해제 글자는 `nav-text` 다.
- `AFileUpload`: 아이콘 원을 옅은 하늘색(`bg-tone-blue-bg`)으로, 마우스를 올리면 면을 더 옅은 하늘색(`bg-tone-blue-bg/50`)으로, 파일을 끌어 오면 하늘색 면에 주 색 점선 테두리로 바꿨다. 오류일 때 아이콘 원은 옅은 빨강이다.
- `AFilterChip`: `variant` prop 추가. `solid` 는 고른 칩을 주 색으로 꽉 채운다. 기본값 `outline` 은 지금 모양 그대로다.
- 문서 사이트: Layout 페이지에 그리드 구성 그림(여백, 열, 열 사이), 화면 폭 치수를 넣은 앱 틀 그림, 사용 기준(Do, Don't)을 추가했다.
- `AFilterChip`: 알약 모양으로 바꿨다. 고르지 않은 칩은 회색 면에서 흰 면과 테두리로, 고른 칩은 꽉 찬 주 색에서 옅은 주 색 면과 주 색 테두리, 글자로 바꿨다. 개수 글자의 임의 색 값을 토큰으로 바꿨다.
- **호환성** 토큰: `layout-margin` 을 24px 에서 40px(`space-10`)로 바꿨다. 화면 예시와 `ai/` 규칙이 써 온 본문 좌우 여백(`px-10`)과 맞추고, 이제 `px-(--layout-margin)` 으로 쓴다. `layout-margin` 을 직접 쓴 화면은 여백이 넓어진다.
- 문서 사이트: Foundations 에 Layout 페이지를 추가했다(PC 전용, 화면 폭, 앱 틀, 12열 그리드). `ai/rules.md` 에 최소 폭(`min-w-(--bp-min)`)과 그리드 규칙을 넣었다.
- `ASpinner`: 선을 가늘게(24 기준 3 → 2) 하고 바탕 원을 `border-subtle` 로 옅게 했다. 움직이는 호는 약 100도다.
- 구분선을 `border-subtle` 로 맞췄다: `ADropdownMenu`, `AContextMenu` 의 묶음 사이 선과 제목 아래 선, `ASheet` 머리와 바닥 선, `ACommand` 검색칸 아래 선, `ACodeBlock` 머리 아래 선. 바깥 테두리와 입력 테두리는 그대로다.
- `AInput`: 회색으로 채운 모양 `variant="filled"` 를 추가했다. 검색창(`search clearable variant="filled"`)에 쓴다. 기본은 `outline` 이라 기존 화면은 그대로다.
- `AAccordion`: 열린 항목의 제목과 화살표를 주 색으로, 내용을 옅은 면에 둔다. 좌우 여백과 행 높이를 늘렸고 내용 글자색을 `text-text-secondary` 로 올렸다. 제목 앞 표시 `marker` prop(예: FAQ 의 `Q`)을 추가했다.
- 문서 사이트: 화면 예시 문서의 구성 표와 공통 원칙을 빼고, 쓰인 컴포넌트 칩(`PatternParts`)과 접은 코드로 바꿨다. 컴포넌트 문서의 첫 설명을 1문장으로 줄이고 Notes 를 접어 보인다. 같은 내용은 `ai/` 에 그대로 있다.
- 문서 사이트: LLM, A2UI, Installation, Icons 문서를 단계와 표 중심으로 줄이고 부가 설명은 접었다. Token Guide 는 Installation 의 "토큰 쓰기" 로 합쳐 지웠다.
- **호환성** 색: 위험 동작(`action-danger`), 위험 채움(`status-danger-solid`), 오늘 선(`timeline-today`)을 새 Primitive `red-500`(#bf4040)으로 바꿨다. 채도를 낮춰 주 색(`primary-500`)과 무게를 맞췄고 흰 글자 대비는 5.2:1 이다. `action-danger-hover` 는 `red-700` 이다. 상태 글자(`status-danger-text`)는 대비 때문에 `red-700` 그대로다.
- `ACalendar`, `ADatePicker`: 오늘 표시를 숫자 아래 점에서 주 색 테두리 원으로 바꿨다. 오늘을 선택하면 다른 선택 날짜와 같은 채운 원이다.
- 화면 예시: 사이드바형 레이아웃의 메뉴를 남색 면에서 옅은 회색 면(`bg-bg-canvas`)으로 바꾸고 현재 위치를 옅은 주 색 면으로 표시한다. 목록 화면의 상태 열은 모두 `ABadge` 로 보인다. `ai/rules.md` 의 색 규칙도 같이 고쳤다.
- **호환성** 색: 동작 색을 한 단계 밝혔다. `action-primary`, `link`, `timeline-elapsed`, `timeline-milestone` 이 `primary-600` 에서 `primary-500`(#4667b9)으로, hover, active 가 `primary-600` 으로 바뀌었다. 작은 버튼과 체크가 검정처럼 보이던 문제다. 메뉴 면(`nav-bg`)은 그대로다.
- **호환성** 색: 배지처럼 작은 면에 쓰는 `status-*-bg-strong`(100 단계)을 추가하고 `ABadge` 의 상태 톤이 이를 쓴다. 넓은 알림 면(`status-*-bg`)은 50 단계 그대로다. 대비를 지키려고 `status-warning-text` 를 새 Primitive `amber-800`(#855000)으로 바꿨다.
- **호환성** `ABadge`: `tone="default"` 가 검정 면에서 옅은 주 색 면(`tone-primary-*`)으로 바뀌었다.
- `ALineTabs`: 선택 밑줄이 글자색에서 `action-primary` 로 바뀌었다.
- **호환성** `ACard`: 기본 제목을 `text-2xl` 에서 `text-base` 로, 머리글과 본문 사이 간격을 `gap-6` 에서 `gap-4` 로 줄였다. 화면 안에 놓이는 묶음이 대화상자처럼 보이던 문제다. 큰 제목이 필요하면 `header` 슬롯에 직접 넣는다.
- 화면 예시 7종의 시각 방향을 바꿨다. 본문은 흰 바탕에 카드 대신 소제목, 여백, 가는 선으로 영역을 나누고, 페이지 제목은 `text-3xl font-bold` 다. 지표는 한 줄에 구분선으로 놓고 판단 문장을 붙인다. 브랜드 남색은 주 메뉴 면에만 쓴다. 예시 데이터는 국책 과제(연차, 전문기관, 사업비 집행률, 평가 일정)로 바꿨고 대시보드에 `AGantt` 를 넣었다. `ai/rules.md` 의 화면 구성 규칙도 같은 원칙으로 고쳤다.
- `npm run dev`(포트 5173)는 A2UI 확인 화면을 바로 연다. 문서 사이트와 내용이 겹치던 컴포넌트 카탈로그(`playground/DesignGuide.vue`)는 지웠다. 컴포넌트와 토큰은 문서 사이트(`npm run docs:dev`)에서 본다. 주소 `/a2ui.html` 은 없어지고 `/` 로 바뀌었다.
- A2UI 렌더러: `updateDataModel`이 배열, 객체 안쪽 경로를 고쳐도 상위 경로에 묶인 컴포넌트(`DataTable` rows 등)가 다시 그려진다. web_core 0.18.0 이 값을 제자리에서 바꿔 변경을 놓치던 문제를 호스트에서 피한다.
- A2UI 렌더러: `Column` 안 `Badge`가 화면 폭으로 늘어나지 않는다.
- A2UI 공식 문서(v1.0 명세, Basic Catalog 가이드, 연동 가이드)와 대조해 보완했다.
  - 렌더러가 `@accessibility`(label, description, live, hidden)를 ARIA 속성으로 붙인다. 입력과 버튼은 실제 조작 요소에 붙는다.
  - `openUrl`을 URL 보안 정책(상대 주소, 허용 밖 스킴, 공백, 역슬래시, 사용자 정보 차단)대로 직접 구현했다. `createRndCatalog({ allowedUrlOrigins })`로 허용 목록을 줄 수 있고, 서버 검사용 `checkOpenUrl`을 내보낸다.
  - 호스트에 `metadata()`, `dataModel()`을 더했다. 요청 metadata 에 넣을 `a2uiRendererCapabilities`, `a2uiRendererDataModel`(sendDataModel 인 surface 만)을 돌려준다.
  - 호스트 옵션 `maxMessageBytes`(메시지 크기 상한), `errorLimit`, `onErrorLimit`(같은 surface 오류 송신 상한).
  - CheckBox 가 `@checks` 오류 문구를 보인다.
  - README 와 시스템 프롬프트에 `callAgentFunction` 처리(`UNKNOWN_FUNCTION` 응답), 카탈로그 밖 함수 금지, `@accessibility` 사용법을 더했다.
- A2UI 카탈로그에 `DateTimeInput`, `Slider`, `Modal`을 더해 17종이 되었다. 날짜는 `ADatePicker`, 시간이 들어가면 브라우저 기본 입력, 범위 숫자는 `ASlider`, 창은 `ADialog`로 그린다. `Modal`은 여는 버튼의 action 을 보내지 않고 창만 연다. `Modal`에는 창 제목 `title`을 더했다. 작성 규칙과 채점기의 입력 목록도 함께 고쳤다.
- 문서 사이트 A2UI 데모에 "삭제 확인" 예시를 더했다. 시스템 프롬프트의 작성 예시 3을 그대로 쓴다.
- A2UI `Button`에 `variant: danger`와 `confirm`(확인 창)을 더했다. `confirm`이 있으면 렌더러가 `AAlertDialog`로 확인을 받은 뒤에만 action 을 보내고, 취소하면 아무것도 보내지 않는다. 작성 규칙, 작성 예시 3(삭제), 채점기 R17(되돌릴 수 없는 동작에 danger 와 confirm 없음)을 함께 더했다.
- A2UI 에이전트 프롬프트: 작성 예시 2개(입력 폼, 결과 표와 후속 처리)를 `system-prompt.md` 끝에 넣었다. 원본은 `a2ui/catalog/examples.js`이고 `check:a2ui`가 평가 채점기와 같은 규칙으로 검사한다.
- A2UI 작성 규칙: 입력 칸과 버튼의 역할 구분, 버튼 `context`에 처리에 필요한 값을 모두 싣는 규칙, 바뀔 수 있는 숫자는 `formatString` 등으로 화면에서 만드는 규칙을 더했다. `Switch` 설명은 "바로 적용"에서 "값은 저장 버튼으로 전한다"로 고쳤다. `Alert.variant`, `Badge.tone`, `Button.action`, `DataTable.columns`에 설명을 붙였다.
- A2UI 평가 채점기: R15(입력이 있는데 액션 버튼 없음), R16(입력 값이 어느 버튼 context 에도 없음)을 더했다.
- `a2ui/README.md`: 서버에서 LLM 답을 검사하고 틀리면 한 번 다시 쓰게 하는 예시.
- A2UI 렌더러: `Button` 라벨(자식 `Text`)이 버튼의 글자색과 크기를 따른다. primary 버튼에서 라벨이 배경에 묻혀 보이지 않던 문제다.
- `ADataTable`: 밀도별 행 높이를 최소 높이로 바꾼다. 한 줄 행은 높이가 그대로이고, 두 줄 셀은 행이 늘어난다.
- `ALineTabs`: 탭이 폭을 넘치면 잘리지 않고 가로로 스크롤한다. 선택된 탭은 보이는 위치로 옮긴다.
- `ACommand`: 입력창 글자를 11px에서 목록 항목과 같은 13px로 키운다.
- 기본 문구를 한국어로 바꾼다: `AAlertDialog`(제목, 설명, 버튼), `APagination`(이전, 다음, 페이지당 개수 문구), `ACommand`, `ACombobox`(placeholder). 문구 prop 을 넘기던 곳은 영향이 없다.
- `ACalendar`: `<html lang>` 이 없을 때 월과 요일 이름을 영어 대신 한국어로 표시한다.
- `ALineTabs`, `AMenubar`: `v-model` 초기값이 없으면 처음 화면에 표시된 항목 값을 `update:modelValue` 로 한 번 보낸다.
- `AContextMenu`: 메뉴 아이콘을 13px 에서 `ADropdownMenu` 와 같은 16px 로 키운다.

### 수정

- `ABadge`: 좁은 칸에서 글자가 한 자씩 줄바꿈되던 문제.
- `ALineTabs`: 부모에 `transform: scale` 이 걸리면 밑줄이 선택한 탭과 어긋나던 문제.
- `ACommand`: `groupLabel` 이 없을 때 검색칸 구분선과 첫 항목이 붙어 보이던 문제.
- A2UI: `updateDataModel`의 `value: null`이 안쪽 경로(`/form/name`)에서 키를 지우지 않고 `null`로 남기던 문제.
- A2UI: 함수 호출 오류에 `surfaceId`를 붙여 보내던 문제. v1.0 에서 `surfaceId`와 `functionCallId`는 함께 올 수 없다.
- `ADataTable`: 셀 슬롯 안의 `ACheckbox` 라벨을 눌러도 행이 함께 선택되지 않는다.
- `ATagInput`: `allowDuplicates` 에서 같은 태그가 둘 이상일 때 화면이 어긋나던 문제.
- `ASlider`: `showValue` 의 표시 값(단위 포함)을 보조기기에도 `aria-valuetext` 로 알린다.
- `ADropdownMenu`: 트리거 안의 아이콘과 글자를 세로 가운데로 맞춘다.
- 문서: `AFormField` 예시가 `ACheckbox` 에 없는 `label` prop 을 쓰던 것을 슬롯으로 고친다.
- `ASwitch`: `aria-label`, `id` 등 속성이 바깥 label 대신 실제 스위치 버튼에 전달된다. `class`, `style`은 이전처럼 label에 붙는다.

## [0.2.0] - 2026-12-02

### 추가

- `AInput`: `clearable` prop. 값이 있을 때 지우기 버튼을 보여 주고, 누르면 값을 비운 뒤 `clear` 이벤트를 보낸다. 버튼 이름은 `clearLabel`로 바꾼다.

### 변경

- `ABreadcrumb`: 링크 항목에 마우스를 올리면 밑줄을 표시한다.
- 기본 자간 토큰 `font-letter-spacing`(-0.1px)을 추가하고 페이지 전체에 적용한다. 코드 글자(`code`, `pre` 등)는 제외한다.
- 데이터 시각화 범주 색 8개(`color-viz-1`~`8`)를 채도가 높은 색으로 바꾼다. 5번은 rose 에서 pink 로, 8번은 cyan 에서 sky 로 바뀐다.
- **호환성** Primitive 색 `color-info-*`의 이름을 색상명에 맞춰 `color-cyan-*`으로 바꾼다. 값은 같고, 역할 토큰 `color-status-info-*`는 그대로다. `--color-info-*`를 직접 쓴 곳은 `--color-cyan-*`으로 고친다.

## [0.1.0] - 2026-11-30

첫 배포 버전.

### 추가

- 디자인 토큰 14개 파일과 CSS 변수, Tailwind v4 테마, 다크 테마(`data-theme="dark"`)
- Vue 3 컴포넌트 48개
- TypeScript 선언 파일(`types/index.d.ts`). 컴포넌트 48개의 props, 이벤트, 슬롯, ref 메서드 타입과 공통 항목 타입(`RndOption`, `RndTreeNode` 등)
- 스타일 진입점 `@mobigen/rnd-design-system/styles/index.css` (테마, 토큰, Pretendard 폰트, 기본 리셋)
- Figma 변수 등록용 토큰 데이터 `figma/tokens.json`
