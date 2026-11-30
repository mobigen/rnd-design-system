# 서비스 전환 메모

> 서비스 전환 작업 때만 쓰는 메모라 문서 사이트에는 싣지 않는다. 전환이 끝나면 이 파일을 지운다.

기존 서비스 프런트엔드(`web` 저장소)가 자체 보유한 토큰·컴포넌트 대신 이 패키지를 쓰도록 전환하는 절차입니다.
아직 적용하지 않았습니다. 서비스 저장소는 이 작업에서 변경되지 않았습니다.

## 전제

- 패키지의 토큰 값은 서비스의 현재 버전과 동일합니다.
- 컴포넌트는 접근성과 동작 버그를 고친 버전입니다. 기본 상태의 모양은 같지만 동작이 달라진 부분이 있습니다(아래 "동작 변경" 참고).
- 패키지 배포 방식이 먼저 정해져야 합니다(확인 필요).

## 변경 내용

| 서비스 저장소 대상 | 조치 |
|---|---|
| `package.json` | `@mobigen/rnd-design-system` 의존성 추가. `pretendard` 제거 (폰트는 패키지에 포함) |
| `src/style.css` | `theme.css` 와 `tokens/*.css` import 14줄, 폼 리셋 규칙을 `@import '@mobigen/rnd-design-system/styles/index.css';` 한 줄로 교체 |
| `src/theme.css`, `src/tokens/` | 삭제 |
| `src/components/` | 삭제 |
| 화면·레이아웃의 import | `'../../components/AButton.vue'` → `import { AButton } from '@mobigen/rnd-design-system'` |
| `src/DesignGuide/` | 삭제하고 패키지의 카탈로그로 대체할지 결정 필요. 유지한다면 import 경로만 변경 |
| `CLAUDE.md`, `README.md` | 토큰·컴포넌트 위치 설명 갱신 |

## 공통 스타일 변경

| 대상 | 변경 |
|---|---|
| 스크롤바 | `styles/base.css` 가 모든 스크롤바를 얇은 막대(폭 8px, 보이는 굵기 4px)로 바꾸고 트랙 배경을 없앰. 색은 `border-strong`, 마우스를 올리면 `border-emphasis`. 패키지 스타일을 불러오는 화면 전체에 적용됨 |

## 토큰 변경

| 토큰 | 변경 |
|---|---|
| `color-bg-surface-hover` | `#eceff2` → `#f1f3f5` (hover 면을 더 옅게) |
| `color-bg-surface-hover-strong` | `#dbdee2` → `#e4e7ea` |
| `color-action-secondary-hover-bg` | 삭제. `color-bg-surface-hover` 를 쓴다 (유틸리티는 `bg-bg-surface-hover`). 서비스 코드에서 이 토큰을 직접 쓰는 곳이 있으면 함께 바꿔야 함 |

## 동작 변경

전환하면 서비스 화면에 아래 변화가 생깁니다.

| 컴포넌트 | 변경 |
|---|---|
| `AButton` | `type` 기본값이 `button`. form 제출 버튼은 `type="submit"` 을 명시해야 함 (현재 서비스에는 form 이 없음). 누르는 동안 크기가 97%로 살짝 줄어듦(색 변화도 120ms 전환). 항상 `inline-flex`가 되고 글자가 줄바꿈되지 않음. 아이콘과 글자를 나란히 놓으려고 버튼에 `inline-flex items-center gap-*` 를 직접 붙인 곳은 빼도 됨 |
| `ATextarea` | `maxlength` 를 준 입력은 아래 오른쪽에 글자 수(`12/100`)가 표시됨 |
| `ASelect` | 네이티브 `<select>` 대신 버튼과 목록으로 그림. 펼친 목록이 `ACombobox`와 같은 모양이 되고, 모바일에서 운영체제 선택 화면이 뜨지 않음. `name` 외의 속성은 `<select>`가 아니라 트리거 버튼에 붙음 (`@change` 대신 `v-model`/`@update:modelValue` 사용) |
| `ASelectionBar` | 막대가 어두운 면에서 밝은 면(흰 배경, 테두리, 그림자)으로 바뀜. 슬롯에 넣은 버튼에 밝은 글자색(`text-slate-300` 등)이나 어두운 hover(`hover:bg-slate-700`)를 직접 지정한 곳은 고쳐야 함 (파일 검색 화면의 "선택 해제" 버튼이 해당) |
| `ASwitch` | 라벨 문구를 눌러도 전환됨. Tab 으로 포커스되고 Space/Enter 로 전환됨 |
| `ARadioGroup`, `AChoiceCard` | Tab 으로 포커스되고 방향키로 선택이 바뀜 |
| `ADialog`, `AAlertDialog` | 열리면 포커스가 안으로 이동하고 Tab 이 밖으로 나가지 않음. Escape 로 닫힘 (`AAlertDialog` 는 취소 처리). 열려 있는 동안 배경 스크롤이 잠김 |
| `ACombobox`, `ADropdownMenu`, `AContextMenu` | 열리면 첫 항목으로 포커스가 이동. 방향키 이동, Escape 닫기. Tab 으로 벗어나면 닫힘 |
| `ADataTable` | Tab 으로는 표에 한 번만 멈추고 행 사이는 위·아래 방향키로 이동. Enter/Space 로 선택 |
| `ASegmentedControl` | Tab 으로는 선택된 항목에만 멈추고 방향키가 선택을 바꿈 |
| `ATooltip`, `AHoverCard` | 키보드 포커스로도 표시되고 Escape 로 숨김 |
| `AContextMenu` | 영역 바깥 클릭으로 닫힘 |
| `ALineTabs`, `AMenubar`, `ACalendar` | `v-model` 값을 바깥에서 바꾸면 따라감 (이전에는 초기값만 반영) |
| 전환 애니메이션 | 운영체제의 "동작 줄이기" 설정 시 꺼짐 (지속 시간을 토큰으로 바꿨기 때문) |
| `ACombobox` | 트리거에 펼침 화살표가 생기고, 선택 전 문구가 흐린 색으로 표시됨. 목록 폭이 트리거 폭과 같아짐 |
| `ACombobox`, `ADropdownMenu`, `AContextMenu` | 목록이 화면 최상위에 떠서 overflow 영역에서 잘리지 않고, 아래 자리가 없으면 위로 뜸 |
| `AContextMenu` | 스크롤하거나 창 크기를 바꾸면 닫힘 |
| `ADataTable` | 행이 없으면 "데이터가 없습니다" 문구가 보임(`emptyText` 로 변경). Tab 으로 돌아오면 마지막으로 포커스한 행에 멈춤 |
| `ACalendar` | Tab 으로는 날짜 격자에 한 번만 멈추고 날짜 사이는 방향키로 이동 |
| `ALineTabs` | Tab 으로는 선택된 탭에만 멈추고 탭 사이는 좌우 방향키로 이동 |
| `AEmptyState` | `size="sm"` 에서 무시되던 `title` 과 기본 슬롯이 표시됨 |
| `ASelectionBar` | 개수 배지 색이 한 단계 진해지고, 개수에 천 단위 구분 기호가 붙고, 나타날 때 전환 효과가 있음 |
| `APagination` | 페이지당 개수를 바꿔 현재 페이지가 범위를 넘으면 마지막 페이지로 이동 이벤트를 냄 |
| `AAvatar` 외 새 컴포넌트 | 해당 없음(서비스에 없던 컴포넌트) |
| `AInput`, `ASelect`, `ATextarea`, `ACheckbox` | `class`·`style` 외 속성과 이벤트 리스너가 바깥 래퍼가 아니라 실제 입력 요소에 붙음 |
| 입력류 오류 상태 | 포커스 중에도 오류 테두리 색이 유지됨 |
| `ATooltip`, `AHoverCard` | 화면 최상위에 떠서 overflow 영역에서 잘리지 않고, 자리가 없으면 반대쪽으로 뜸. 호버 카드는 닫힐 때 0.1초 지연 |
| `ADialog`, `AAlertDialog` | 본문이 길면 제목과 하단 버튼은 고정되고 본문만 스크롤됨 |
| `APopover` | 열려 있는 동안 Tab 이 트리거 → 패널 안 → 다음 요소 순으로 이어짐 |
| `AMenubar` | Tab 으로는 선택된 항목에만 멈추고 항목 사이는 좌우 방향키로 이동 |
| `ARadioGroup`, `AChoiceCard` | 비활성이면서 선택된 옵션에 점이 보임(이전에는 비활성이면 점이 없었음) |
| `ADataTable` | 긴 셀 내용이 한 줄 말줄임으로 표시됨. 셀 안의 버튼·링크를 눌러도 행 선택이 바뀌지 않음 |
| Vue 최소 버전 | 3.5 (`useId` 사용) |
| `AFilterChip`, `ASegmentedControl`, `AChoiceCard`, 입력류의 포커스 링 | Primitive 토큰 대신 Semantic 토큰을 쓰도록 바뀜. 라이트에서의 색은 같음 |

패키지에는 다크 테마(`data-theme="dark"`)가 추가됐습니다. 속성을 붙이지 않으면 기존과 같은 라이트 테마입니다.

패키지에는 서비스에 없던 컴포넌트 5개(`AAvatar`, `ALabel`, `ANavigationMenu`, `AProgress`, `ASlider`)가 추가로 들어 있습니다.
쓰지 않으면 서비스에 영향이 없습니다.

## 절차

1. 서비스 저장소에 작업 브랜치를 만듭니다.
2. 패키지를 설치하고 위 표대로 변경합니다.
3. `npm run build` 가 통과하는지 확인합니다.
4. 전환 전후로 주요 화면(파일 검색, 멀티모달 검색, 디자인 가이드)을 비교해 모양 차이가 없는지, 위 동작 변경이 화면 로직과 충돌하지 않는지 확인합니다.
5. 이후 토큰·컴포넌트 수정은 이 패키지에서만 하고, 서비스는 패키지 버전을 올려 반영합니다.

## 주의

- 전환 후에는 서비스 저장소에서 컴포넌트를 직접 고칠 수 없습니다. 급한 수정 경로(패키지 수정 → 배포 → 서비스 반영)가
  실무에서 감당 가능한 속도인지 배포 방식과 함께 검토해야 합니다.
- 서비스의 앱 전용 레이아웃(`src/layout/`의 헤더, 필터 사이드바, 명령 팔레트)은 이관 대상이 아닙니다.
- `theme.css` 가 유틸리티로 노출하는 색상이 "사용 중인 단계만"에서 "`colors.json` 전체"로 늘었습니다.
  기존 유틸리티는 모두 그대로 동작하며, 추가로 `bg-primary-200` 같은 클래스를 쓸 수 있게 됩니다.
