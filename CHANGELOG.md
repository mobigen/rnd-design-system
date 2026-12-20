# Changelog

버전 규칙은 [Semantic Versioning](https://semver.org/lang/ko/)을 따른다. 1.0.0 전에는 다음처럼 쓴다.

- 0.x.0: 컴포넌트 추가, props 이름 변경처럼 사용하는 쪽 코드를 고쳐야 할 수 있는 변경
- 0.x.y: 버그 수정, 토큰 값 조정, 문서 수정

변경 사항은 위에서부터 최신순으로 적는다. 사용하는 쪽 코드를 고쳐야 하는 항목은 **호환성** 으로 표시한다.

## [Unreleased]

### 추가

- LLM 작업 안내 `ai/` 를 패키지에 넣는다. 지켜야 할 규칙(`rules.md`), 상황별 컴포넌트 선택표(`choosing.md`), 과제 프로젝트 연결 방법(`setup.md`), 컴포넌트별 문서(`components/`)가 있다. 컴포넌트별 문서는 쓰는 경우, 쓰지 않는 경우, 규칙, 타입, 예시, 알려진 한계를 한 파일에 모은 것이다.
- 상태 채움 색 토큰 `color-status-{success,warning,danger,info}-solid`. 진행 막대, 상태 점처럼 면을 채울 때 쓴다. 글자색 토큰(`-text`)을 채움에 대신 쓰지 않는다.
- `AProgress`: `tone` prop(primary, success, warning, danger, info).
- `AAvatar`: `size`에 `xl`(56px), `2xl`(80px) 추가.
- `ADataTable`: 열 옵션 `wrap`. 긴 글을 말줄임하지 않고 줄바꿈한다.
- `ADataTable`: `multiple` prop 으로 여러 행을 고른다. 맨 앞에 체크박스 열과 전체 선택이 생기고 `v-model` 은 id 배열이 된다. 문구는 `selectAllLabel`, `rowSelectLabel` 로 바꾼다. `ASelectionBar` 와 함께 쓴다.
- `AAlertDialog`: `loading`, `closeOnConfirm` prop. `closeOnConfirm` 을 끄면 확인을 눌러도 닫히지 않아 처리 중 표시를 창 안에 보여 줄 수 있다.
- `ADropdownMenu`: 트리거 `size`(sm, md, lg, xl), 트리거 접근성 이름 `ariaLabel`.
- `ALineTabs`: 패널 슬롯. 슬롯을 주면 `role="tabpanel"` 패널을 그리고 탭과 연결한다. 접근성 이름 `ariaLabel`.
- `AMenubar`: 접근성 이름 `ariaLabel`. 루트에 `role="toolbar"` 를 붙인다.
- `ACalendar`, `ADatePicker`: `locale` prop.
- `ATreeView`: 지연 로딩. 노드의 `hasChildren`, `loading` 과 `expand` 이벤트로 펼칠 때 하위 항목을 불러온다.
- `ATagInput`: `maxReachedLabel`. 최대 개수에 닿으면 입력칸을 읽기 전용으로 바꾸고 알린다.
- `AFileUpload`: `ariaLabel`, `requiredLabel`. 여러 파일을 받을 때 같은 이름의 파일은 `reject`(사유 `duplicate`)로 거절한다.
- A2UI 렌더러 PoC `@mobigen/rnd-design-system/a2ui`. 에이전트가 보낸 A2UI v1.0 메시지를 디자인 시스템 컴포넌트로 그린다. 카탈로그는 14종이고, 에이전트에 줄 카탈로그 문서 `a2ui/catalog.json`(작성 규칙 포함), 프레임워크와 무관한 `a2ui/core`, 확인용 `a2ui/fixtures`도 내보낸다. `@a2ui/web_core`(~0.18.0)와 `zod`는 선택 peer 의존성이라 A2UI를 쓰지 않는 과제는 설치하지 않아도 된다. 사용법은 `a2ui/README.md`, 설계와 한계는 `A2UI_POC_DESIGN.md`에 있다. 저장소에서는 `npm run build:a2ui`, `npm run check:a2ui`(`release:check`에 포함)를 쓰고, 카탈로그 개발 서버의 `/a2ui.html`에서 확인한다.
- A2UI 에이전트 시스템 프롬프트 `@mobigen/rnd-design-system/a2ui/system-prompt.md`. 메시지 형식 요약(`a2ui/catalog/protocol.md`)과 `catalog.json`을 합친 생성물로, LLM 을 부르는 서버가 그대로 넣는다. 사용법은 `a2ui/README.md`의 "에이전트 쪽"에 있다.
- 문서 사이트에 A2UI 페이지(`/a2ui`). 언제 쓰는지, 설치, 프론트와 서버 설정, 카탈로그 대응표와 라이브 예시가 있다.
- A2UI LLM 평가 도구. `eval/a2ui/`의 시나리오 10개를 `npm run eval:a2ui:generate`(Claude API)로 생성하고 `npm run eval:a2ui`로 스키마, 렌더, 작성 규칙을 채점한다. 패키지에는 넣지 않는다.
- 문서 사이트를 https://rnd-design-system.pages.dev/ (Cloudflare Pages)에 공개한다. GitHub Pages 용 워크플로 `.github/workflows/docs.yml` 도 두며, 하위 경로는 빌드할 때 `DOCS_BASE` 로 준다.

### 변경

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
