# Figma 라이브러리 관리 메모

문서 사이트에는 파일 링크만 둡니다. 이 문서는 Figma 파일을 고치거나 토큰을 다시 등록하는 사람을 위한 메모입니다.

- 파일: [Aurora Design System](https://www.figma.com/design/ct3LZZHVWOzPStGAEYm7GO/Aurora-Design-System)

## 구성

| 페이지         | 내용                                                                                                      |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| Cover          | 표지                                                                                                      |
| Components     | 컴포넌트별 문서 프레임 54개. 폭 792px, 6열 격자. 프레임마다 제목·설명·코드 이름·견본                      |
| Typography     | 타이포 스케일 견본                                                                                        |
| Colors         | Primitive 토큰, Semantic 색상, 데이터 시각화 색상 견본                                                    |
| Spacing & Size | 간격, 컨트롤·행 높이, 라운드, 그림자 견본                                                                 |
| Primitives     | 컴포넌트 원본(메인 컴포넌트) 53종                                                                         |
| Icons          | 컴포넌트와 화면에서 자주 쓰는 Lucide 아이콘 59종 (`icon/*`)과 아이콘 사용 규칙(크기, 선 두께, 색, 접근성) |

Components 페이지의 견본은 모두 Primitives 페이지 원본의 인스턴스입니다. 모양을 바꿀 때는 Primitives 에서 수정합니다.

## 변수

원본은 `tokens/*.json` 입니다. `npm run build:figma` 가 Figma 등록용 데이터(`figma/variables.json`)를 만듭니다.

| 컬렉션     | 모드                             | 개수 | 내용                                                          | 이름 규칙 (토큰 → 변수)                     |
| ---------- | -------------------------------- | ---- | ------------------------------------------------------------- | ------------------------------------------- |
| Primitives | Value                            | 90   | Primitive 토큰                                                | `color-slate-200` → `slate/200`             |
| Color      | Light / Dark                     | 129  | Semantic 색상, 데이터 시각화, 테이블·메뉴·일정·표지 색상      | `color-text-primary` → `text/primary`       |
| Typography | Value                            | 29   | 글꼴, 크기, 줄 높이, 굵기                                     | `text-sm-size` → `text/sm/size`             |
| Size       | Value                            | 50   | 간격, 컨트롤 높이, 라운드, 선 굵기, 레이아웃, 아이콘, z-index | `space-4` → `space/4`                       |
| Motion     | Value                            | 4    | 지속 시간, 이징                                               | `duration-fast` → `duration/fast`           |
| Density    | comfortable / compact / spacious | 4    | 밀도별 행 높이·셀 여백·글자 크기                              | `density-row-height` → `density/row-height` |

- 모든 변수에 코드 구문(`var(--토큰이름)`)이 들어 있어 Dev Mode 에서 CSS 변수 이름으로 표시됩니다.
- Primitive 토큰은 선택기에 나타나지 않도록 scope 를 비워 두었습니다. Semantic 변수는 용도에 맞는 scope 만 가집니다.
- Semantic 변수는 값을 복사하지 않고 Primitive 변수를 참조(alias)합니다.
- 줄 높이는 코드에서는 배수(1.4 등)이고 Figma 변수는 픽셀 값(크기 × 배수)입니다.

## 스타일

| 종류               | 이름                                                                                               | 내용                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 텍스트             | `Text/2xs` ~ `Text/3xl` (9개)                                                                      | Pretendard, 토큰의 크기·줄 높이·굵기                                               |
| 텍스트 (굵기 변형) | `Text/xs-semibold`, `Text/sm-medium`, `Text/sm-semibold`, `Text/base-medium`, `Text/base-semibold` | 컴포넌트가 같은 크기에 다른 굵기를 쓰는 조합. 토큰에는 없는 조합이며 스타일로만 둠 |
| 효과               | `Elevation/1` ~ `3`                                                                                | 토큰의 그림자 값                                                                   |

## 컴포넌트

Primitives 페이지의 원본과 코드 대응입니다.

| Figma 원본       | 변형                                                                                                  | 코드                |
| ---------------- | ----------------------------------------------------------------------------------------------------- | ------------------- |
| Accordion        | State(Closed, Open) 항목 하나                                                                         | `AAccordion`        |
| Alert            | Variant(Info, Success, Warning, Danger)                                                               | `AAlert`            |
| AlertDialog      | 없음                                                                                                  | `AAlertDialog`      |
| Avatar           | Type(Initials, Icon)                                                                                  | `AAvatar`           |
| Badge            | Tone(Default, Success, Danger)                                                                        | `ABadge`            |
| Breadcrumb       | 없음                                                                                                  | `ABreadcrumb`       |
| Button           | Variant(Primary, Outline, Secondary, Danger, Ghost, Inverse) × State(Default, Hover, Focus, Disabled) | `AButton`           |
| Calendar         | 없음 (단일 선택 상태)                                                                                 | `ACalendar`         |
| Card             | 없음                                                                                                  | `ACard`             |
| Checkbox         | State(Unchecked, Checked, Disabled)                                                                   | `ACheckbox`         |
| ChoiceCard       | State(Unselected, Selected, Disabled) 항목 하나                                                       | `AChoiceCard`       |
| CodeBlock        | 없음 (고정폭 글꼴 Roboto Mono)                                                                        | `ACodeBlock`        |
| Combobox         | State(Closed, Open)                                                                                   | `ACombobox`         |
| Command          | 없음                                                                                                  | `ACommand`          |
| ContextMenu      | 없음                                                                                                  | `AContextMenu`      |
| DataTable        | 없음                                                                                                  | `ADataTable`        |
| DatePicker       | 없음 (닫힌 입력칸)                                                                                    | `ADatePicker`       |
| DescriptionList  | 없음 (2열, horizontal)                                                                                | `ADescriptionList`  |
| Dialog           | 없음                                                                                                  | `ADialog`           |
| DropdownMenu     | State(Closed, Open)                                                                                   | `ADropdownMenu`     |
| EmptyState       | Size(md, sm)                                                                                          | `AEmptyState`       |
| FileUpload       | 없음 (끌어 놓기 영역과 파일 한 줄)                                                                    | `AFileUpload`       |
| FilterChip       | State(Default, Active, Disabled)                                                                      | `AFilterChip`       |
| FormField        | 없음 (Input 인스턴스를 감쌈)                                                                          | `AFormField`        |
| Gantt            | 없음 (기본, warning, danger 막대 세 줄과 오늘 선)                                                     | `AGantt`            |
| HoverCard        | 없음                                                                                                  | `AHoverCard`        |
| Input            | State(Default, Focus, Error, Disabled), Clearable(불리언)                                             | `AInput`            |
| Label            | State(Default, Disabled)                                                                              | `ALabel`            |
| LineTabs         | 없음                                                                                                  | `ALineTabs`         |
| MediaCard        | 없음 (그라데이션 표지)                                                                                | `AMediaCard`        |
| Menubar          | 없음                                                                                                  | `AMenubar`          |
| NavigationMenu   | 없음 (하위 메뉴는 닫힌 상태)                                                                          | `ANavigationMenu`   |
| NotificationList | 없음 (견본에는 팝오버 틀 포함)                                                                        | `ANotificationList` |
| NumberInput      | 없음                                                                                                  | `ANumberInput`      |
| Pagination       | 없음                                                                                                  | `APagination`       |
| Progress         | 없음                                                                                                  | `AProgress`         |
| Radio            | State(Unselected, Selected, Disabled) 항목 하나                                                       | `ARadioGroup`       |
| ResourceList     | View(Grid, List) 항목 하나                                                                            | `AResourceList`     |
| SegmentedControl | 없음                                                                                                  | `ASegmentedControl` |
| Select           | State(Default, Focus, Error, Disabled)                                                                | `ASelect`           |
| SelectionBar     | 없음                                                                                                  | `ASelectionBar`     |
| Sheet            | 없음 (오른쪽 패널)                                                                                    | `ASheet`            |
| SideNav          | 없음                                                                                                  | `ASideNav`          |
| Skeleton         | Variant(Text, Circle, Block)                                                                          | `ASkeleton`         |
| Slider           | State(Default, Disabled)                                                                              | `ASlider`           |
| Spinner          | Size(sm, md, lg)                                                                                      | `ASpinner`          |
| Stepper          | 없음 (가로, 3단계째 진행 중)                                                                          | `AStepper`          |
| Switch           | State(Off, On, Disabled)                                                                              | `ASwitch`           |
| TagInput         | 없음                                                                                                  | `ATagInput`         |
| Textarea         | State(Default, Focus, Error, Disabled)                                                                | `ATextarea`         |
| Toast            | 없음                                                                                                  | `AToast`            |
| Tooltip          | 없음                                                                                                  | `ATooltip`          |
| TreeView         | 없음 (펼친 상태, 선택 한 줄)                                                                          | `ATreeView`         |

- `APopover` 는 자체 스타일이 없는 위치 컨테이너라 원본이 없습니다. Components 페이지에 버튼과 달력을 조합한 예시가 있습니다.
- 색, 여백, 라운드, 높이, 글자 크기는 변수에 연결돼 있습니다.
- 제목·라벨 등 주요 문구는 텍스트 속성으로 바꿀 수 있습니다.

## 알려진 한계

- 변형이 "없음"인 원본은 대표 상태 하나만 그렸습니다. 메뉴 항목·탭·표의 행·달력 날짜는 개별 컴포넌트로 나누지 않아, 항목 수나 선택 위치를 바꾸려면 인스턴스를 풀거나 원본을 고쳐야 합니다.
- 처음 만든 원본 35종의 아이콘은 Icons 페이지의 컴포넌트와 연결돼 있지 않습니다. 각 원본 안에 벡터로 들어 있어 아이콘 교체 속성이 없습니다. 뒤에 추가한 18종은 Icons 페이지 아이콘의 인스턴스를 씁니다.
- 다크 테마는 Color 컬렉션의 Dark 모드로 들어 있습니다. 프레임의 변수 모드를 Dark 로 바꾸면 적용됩니다. 문서 프레임과 견본 페이지는 라이트로만 그려져 있습니다.

## 토큰이 바뀌었을 때

코드와 Figma 는 자동으로 동기화되지 않습니다.

1. `tokens/*.json` 을 고치고 `npm run build:tokens` 를 실행합니다.
2. `npm run build:figma` 로 `figma/variables.json` 을 다시 만듭니다.
3. Figma 파일의 변수에 반영합니다. 등록 스크립트는 이름이 같은 변수는 새로 만들지 않고 값·scope·코드 구문만 갱신합니다.
   삭제되거나 이름이 바뀐 토큰은 Figma 에서 수동으로 정리해야 합니다.
