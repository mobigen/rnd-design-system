# 규칙

화면 코드를 쓰기 전에 읽는다. 위에 있을수록 중요하다.

## 가장 중요한 규칙

1. **있는 컴포넌트를 먼저 쓴다.** 버튼, 입력, 선택, 표, 대화상자, 알림을 직접 만들지 않는다. [choosing.md](choosing.md) 에서 먼저 찾는다.
2. **색, 간격, 크기, 그림자는 토큰으로만 정한다.** hex 값, `text-[13px]`, `h-[30px]` 같은 임의 값과 Tailwind 기본 색(`text-gray-500`, `bg-blue-600`)을 쓰지 않는다.
3. **Semantic 토큰을 쓴다.** `bg-slate-100`, `text-primary-600` 같은 Primitive 토큰은 다크 테마에서 바뀌지 않으므로 화면에서 쓰지 않는다.
4. **props 는 추측하지 않는다.** `types/index.d.ts` 에 없는 prop 이나 값은 동작하지 않는다.
5. **접근성 이름을 빠뜨리지 않는다.** 라벨 없는 입력, 아이콘만 있는 버튼, 제목 없는 대화상자에는 `aria-label`(컴포넌트 prop 은 `ariaLabel`)을 준다.
6. **규칙을 지키는 것과 잘 만든 것은 다르다.** 화면을 짜기 전에 [quality.md](quality.md) 의 기준을 읽고, 끝내기 전에 [checklist.md](checklist.md) 로 점검한다. 화면을 실제로 띄워 보지 않고 끝내지 않는다.

## 설치와 불러오기

- 컴포넌트는 패키지 진입점에서 import 한다: `import { AButton } from '@mobigen/rnd-design-system'`. `.vue` 경로로 import 하면 타입이 잡히지 않는다.
- CSS 진입점에서 `@import 'tailwindcss';` 다음에 `@import '@mobigen/rnd-design-system/styles/index.css';` 를 둔다.
- 아이콘은 `@lucide/vue` 만 쓴다. 다른 아이콘 세트를 섞지 않는다.

## 토큰

| 대상 | 쓰는 유틸리티 | 쓰지 않는 것 |
| --- | --- | --- |
| 글자색 | `text-text-primary`, `text-text-secondary`, `text-text-tertiary`, `text-text-disabled` | `text-gray-*`, `text-[#...]` |
| 면 | `bg-bg-surface`(본문 바탕), `bg-bg-canvas`(본문 위에 뜬 영역의 바깥, 드물게), `bg-bg-surface-hover` | `bg-white`, `bg-gray-50` |
| 주 메뉴 면 | 상단 메뉴 막대 `bg-nav-bg`, 현재 위치 `bg-nav-bg-active`, 글자 `text-nav-text`, `text-nav-text-active`, 표시 막대 `bg-nav-indicator`. 사이드바는 `ASideNav` (직접 만들지 않는다) | 메뉴에 `bg-(--color-primary-700)` 같은 Primitive |
| 글 카드 표지 | `AMediaCard` 의 `cover` 를 쓴다. 직접 그릴 때만 `bg-linear-to-br from-cover-<이름>-from to-cover-<이름>-to` | 그라데이션 색을 임의로 고르기 |
| 일정 막대 | `AGantt` 를 쓴다. 직접 그릴 때만 `bg-timeline-elapsed`, `bg-timeline-remaining`, `bg-timeline-milestone`, `bg-timeline-today` | 진행 막대 색을 임의로 고르기 |
| 테두리 | 둘러싸는 테두리(카드, 표, 팝오버) `border-border-default`, 영역 사이 구분선, 행 사이 선, 메뉴 항목 묶음 사이 선, 패널 머리와 바닥 선 `border-border-subtle`(`bg-border-subtle`), 입력 `border-border-strong` | `border-gray-200` |
| 상태 | 글자 `text-status-{success,warning,danger,info}-text`, 넓은 연한 면(알림) `bg-status-*-bg`, 작은 면(배지, 칩) `bg-status-*-bg-strong`, 채움(막대, 점) `bg-status-*-solid` | 글자색 토큰으로 면 채우기, 배지에 `bg-status-*-bg` |
| 분류(배지, 태그) | `tone-{blue,purple,...}-bg/-text` 또는 `ABadge tone` | 상태 색으로 분류 표시 |
| 간격 | `p-4`, `gap-2` 등 4px 단위 스케일 (`space-0-5` ~ `space-16`) | `p-[18px]` |
| 글자 크기 | `text-2xs`(11) `text-xs`(12) `text-sm`(13) `text-base`(14, 본문) `text-md`(16) `text-lg`(18) `text-xl`(20) `text-2xl`(24) `text-3xl`(28) | `text-[15px]` |
| 컨트롤 높이 | `h-control-xs` ~ `h-control-xl` (24 ~ 40px) | `h-[38px]` |
| 모서리 | `rounded-sm`(4) `rounded-md`(6) `rounded-lg`(8) `rounded-xl`(12) `rounded-full` | `rounded-[10px]` |
| 그림자 | `shadow-elevation-1`(살짝 뜬 요소) `-2`(드롭다운, 토스트) `-3`(대화상자) | `shadow-lg` |
| 겹침 순서 | `z-(--z-dropdown)` `z-(--z-toolbar)` `z-(--z-popover)` `z-(--z-modal)` | `z-50` |
| 아이콘 크기 | 16(버튼, 입력, 표 안) 20(아이콘 버튼, 카드 제목) 24(페이지 제목) | 그 밖의 크기 |

- 유틸리티가 없는 토큰은 변수 단축 표기로 쓴다: `duration-(--duration-fast)`.
- 필요한 값이 토큰에 없으면 가장 가까운 토큰을 쓰고, "시스템에 없는 것" 절차로 보고한다.

## 화면 구성

- PC 전용이다. 앱 가장 바깥에 `min-w-(--bp-min)`(1280px)을 주고 더 좁은 화면은 가로 스크롤로 둔다. 모바일, 태블릿용 반응형 규칙을 만들지 않는다.
- 본문 바탕은 흰 면(`bg-bg-surface`)이고 좌우 여백은 `px-(--layout-margin)`(40px), 위아래는 `py-8` 이다. 위쪽 막대도 같은 좌우 여백을 쓴다.
- 칸은 12열 `grid grid-cols-12 gap-(--layout-gutter)` 에 `col-span-*` 로 나누고, 같은 폭이면 `grid-cols-2`~`grid-cols-4` 를 쓴다. 입력 폼은 `max-w-(--content-max-width-form)`(720px)을 넘기지 않는다. 묶음은 상자로 감싸지 않고 소제목, 여백(`gap-8` ~ `gap-12`), 가는 선(`border-t`, `border-y`)으로 나눈다.
- `ACard` 는 내용이 서로 독립된 덩어리이고 따로 옮기거나 고를 수 있을 때만 쓴다(설정 묶음 고르기, 대시보드 위젯 고르기). 같은 종류의 영역을 카드로 늘어놓지 않는다.
- 글자 크기로 위계를 만든다: 페이지 제목 `text-3xl font-bold`, 소제목 `text-lg font-semibold`, 본문 `text-base`, 라벨과 보조 글 `text-sm text-text-secondary`.
- 숫자 지표는 `text-3xl font-bold tabular-nums` 로 크게 쓰고 아래에 판단 문장 한 줄을 붙인다("계획 69%보다 5%p 낮음"). 지표 여러 개는 한 줄에 놓고 `border-l` 로 나눈다.
- 남색 면(`bg-nav-bg`)은 상단 메뉴형의 메뉴 막대와 `ASelectionBar` 에만 쓴다. 사이드바와 본문 영역에는 남색 면이나 배경을 깔지 않는다. 주 색은 버튼, 링크, 현재 위치 표시에 쓴다.
- 상태는 `ABadge` 로 보이되 색의 세기로 순서를 둔다. 문제 상태는 `warning`, `danger`, 정상은 `primary`, 끝난 상태는 `neutral` 이다.
- 앱 틀은 `patterns/layout-sidebar.md`(왼쪽 메뉴는 `ASideNav`), `patterns/layout-topnav.md` 를 그대로 쓴다.
- 한 영역에 `variant="primary"` 버튼은 하나만 둔다. 나머지는 `secondary` 또는 `ghost` 다.
- 되돌릴 수 없는 동작은 `variant="danger"` 버튼으로 실행하고, 실행 전에 `AAlertDialog` 로 확인받는다.
- 화면 최소 폭은 1280px(`bp-min`)이다. 폼 본문 최대 폭은 720px(`max-w-(--content-max-width-form)`)이다.
- 다크 테마는 `<html data-theme="dark">` 로 바뀐다. Semantic 토큰만 썼다면 따로 처리할 것이 없다.
- 표처럼 촘촘한 영역의 밀도는 상위 요소의 `data-density="compact | comfortable | spacious"` 로 바꾼다.

## 폼

- `AInput`, `ASelect`, `ATextarea`, `ANumberInput`, `ADatePicker`, `ATagInput` 은 `label`, `hint`, `error` prop 을 직접 받는다. `AFormField` 로 감싸지 않는다.
- 체크박스 묶음, 라디오 묶음처럼 라벨 기능이 없는 입력만 `AFormField` 로 감싼다.
- 오류 문구는 `error` prop 으로 넘긴다. 입력 아래에 빨간 글자를 직접 그리지 않는다.
- 제출 버튼은 `type="submit"` 을 명시한다. `AButton` 의 기본 `type` 은 `button` 이다.

## 상태 표시

| 상황 | 쓰는 것 |
| --- | --- |
| 불러오는 중, 화면 구성이 정해져 있음 | `ASkeleton` |
| 불러오는 중, 짧은 처리 | `ASpinner` 또는 `AButton loading` |
| 진행률을 알 수 있음 | `AProgress` |
| 데이터가 없음, 검색 결과 없음 | `AEmptyState` (빈 화면으로 두지 않는다) |
| 실패 | 페이지 안 `AAlert variant="danger"`, 방금 한 동작이면 `AToast variant="danger"` |

`AToast` 는 모양만 그린다. 화면 고정 위치, 자동 사라짐, 여러 개 쌓기는 호출부가 만든다.

## 문구

- 버튼은 동작을 동사로 쓴다: "저장", "삭제", "내보내기". "확인"만으로 무엇을 하는지 알 수 없으면 쓰지 않는다.
- 오류 문구는 원인과 해결 방법을 쓴다: "파일이 10MB를 넘습니다. 10MB 이하로 줄여 주세요."
- 컴포넌트의 기본 문구 중 영어인 것(`placeholder` 등)은 화면 언어에 맞게 넘긴다.

## 데이터 표기

한 서비스 안에서 같은 종류의 값은 같은 모양으로 쓴다. 한 표 안에서 형식을 섞지 않는다.

| 값 | 쓰는 형식 | 쓰지 않는 형식 |
| --- | --- | --- |
| 날짜 | `2026-12-22` | `2026.12.22`, `12/22`, `2026년 12월 22일`(본문 문장 안이 아니면) |
| 일시 | `2026-12-22 14:10` (24시간) | `오후 2:10`, 초 단위 |
| 연월 | `2026-12` | `2026.12` |
| 기간 | `2026-04-01 ~ 2028-12-31` (물결 앞뒤 한 칸) | `2026-04-01-2028-12-31` |
| 최근 활동 시각 | 알림, 활동 기록에서만 `10분 전`, `어제`, 7일이 넘으면 날짜 | 표의 수정일에 상대 시각 |
| 남은 기한 | `D-3`, 당일 `D-day`, 지나면 `3일 지남` | `-3일` |
| 수량 | 천 단위 쉼표와 단위: `1,240건`, `12명` | `1240`, 단위 없는 숫자 |
| 비율과 차이 | `69%`, 비율끼리의 차이는 `5%p` | `0.69`, 비율 차이에 `%` |
| 금액 | 표와 상세는 정확한 값 `1,450,000,000원`, 요약 지표는 `14.5억 원` | 같은 화면에서 두 형식 섞어 표의 합계와 지표가 달라 보이게 하기 |
| 빈 값 | `-` (0 과 다르다. 0 은 `0건`) | 빈칸, `null`, `undefined`, `N/A` |
| 사람 | 이름, 필요하면 소속이나 역할을 둘째 줄에 | 아이디나 이메일만 |

- 숫자 열은 오른쪽 정렬(`align: 'right'`)하고 `tabular-nums` 를 준다. 날짜 열은 왼쪽 정렬이다.
- 날짜를 화면에 쓸 때는 형식 함수 하나(예: `formatDate`)를 만들어 모든 곳에서 같이 쓴다. 곳곳에서 `toLocaleDateString()` 을 부르지 않는다(브라우저 언어마다 모양이 달라진다).

## 화면 동작

여러 화면에 공통인 동작이다. 화면 예시에서만 지키는 것이 아니라 비슷한 화면이면 모두 지킨다.

- 검색어, 필터를 바꾸면 1쪽으로 돌아가고 선택한 행을 비운다. 표 위의 결과 건수("전체 14건")도 새로 고친다.
- 검색어는 입력하는 대로 거른다. 서버를 불러야 하면 300ms 안팎으로 모아서 부른다. 걸린 조건이 있으면 "조건 모두 해제" 를 둔다.
- 저장, 삭제, 등록 버튼은 처리하는 동안 `loading` 을 켜서 두 번 눌리지 않게 한다. 끝나면 `AToast` 로 결과를 알린다("데이터 소스 2건을 삭제했습니다").
- 삭제 확인 창 제목에는 대상과 개수를 쓴다("데이터 소스 2건을 삭제할까요?"). 본문에는 되돌릴 수 없다는 점과 영향을 받는 대상을 쓴다.
- 입력 폼에서 저장하지 않고 나가려 하면 `AAlertDialog` 로 확인한다. 고친 것이 없으면 묻지 않는다.
- 입력 오류는 제출할 때 한꺼번에 검사하고, 첫 오류 입력으로 포커스를 옮긴다. 고치기 시작하면 그 입력의 오류만 지운다.
- 대화상자는 Esc, 바깥 클릭, 취소로 닫히고, 닫히면 연 버튼으로 포커스가 돌아간다(컴포넌트가 처리한다). 처리 중에는 닫히지 않게 한다.
- 표에서 한 행을 누르면 상세로 가거나 옆 패널(`ASheet`)을 연다. 행 안의 버튼, 메뉴는 행 선택과 따로 동작한다(컴포넌트가 처리한다).
- 처음 불러올 때는 화면 틀을 유지한 채 `ASkeleton` 을 보이고, 다시 불러올 때(필터 변경)는 이전 결과를 남겨 두고 표 위에 얇은 진행 표시(`AProgress`)나 `ASpinner` 를 잠깐 보인다. 화면 전체를 비우지 않는다.

## 시스템에 없는 것

페이지 헤더, 위쪽 막대, 차트, 토스트 쌓기처럼 디자인 시스템에 아직 없는 것은 다음 순서로 처리한다.

1. 기존 컴포넌트와 토큰만으로 조합한다. 임의 값을 쓰지 않는다.
2. 과제 저장소의 `src/components/` 같은 과제 전용 위치에 둔다. `node_modules` 를 고치지 않는다.
3. 과제 저장소의 `docs/DS_GAPS.md` 에 아래 형식으로 한 항목씩 적는다. 디자인 시스템 담당자가 이 파일을 모아 반영한다.

```markdown
## <짧은 제목>
- 대상: 컴포넌트 이름 또는 토큰 (없으면 "새 컴포넌트")
- 상황: 어떤 화면에서 무엇을 하려 했는지
- 한계: 디자인 시스템으로 안 된 점
- 대신 한 것: 직접 만든 파일 경로, 쓴 토큰
```
