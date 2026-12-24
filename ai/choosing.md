# 컴포넌트 고르기

상황에 맞는 컴포넌트를 고르는 표다. 표에 없는 상황이면 [rules.md](rules.md) 의 "시스템에 없는 것" 을 따른다. 정확한 props 는 `../types/index.d.ts` 에서 확인한다.

## 동작 실행

| 상황 | 쓰는 것 | 쓰지 않는 것 |
| --- | --- | --- |
| 저장, 제출 같은 동작 | `AButton` (`primary` 는 영역당 하나) | `<button>` 직접 꾸미기 |
| 아이콘만 있는 버튼 | `AButton iconOnly` + `aria-label` + `ATooltip` | 이름 없는 아이콘 버튼 |
| 삭제처럼 되돌릴 수 없는 동작 | `AButton variant="danger"` → `AAlertDialog` 로 확인 | 확인 없이 바로 실행 |
| 자주 쓰지 않는 동작 여러 개(더보기) | `ADropdownMenu` | 버튼 여러 개 나열 |
| 행, 파일 같은 대상을 우클릭해 여는 동작 | `AContextMenu` (같은 동작을 다른 경로로도 둔다) | 우클릭으로만 실행 |
| 목록에서 여러 개를 골라 한꺼번에 처리 | `ADataTable multiple` + `ASelectionBar` | 표 위에 버튼 고정, 셀 슬롯에 `ACheckbox` 직접 넣기 |
| 이름으로 명령 찾기, 빠른 실행 | `ACommand` | |

## 값 입력

| 상황 | 쓰는 것 |
| --- | --- |
| 한 줄 글자 (이름, 이메일) | `AInput` |
| 검색어 | `AInput search` |
| 여러 줄 글자 | `ATextarea` |
| 숫자, 범위가 정해진 수치 | `ANumberInput` |
| 대략적인 비율, 크기 | `ASlider` |
| 개수가 정해지지 않은 짧은 값 여러 개 (키워드, 수신자) | `ATagInput` |
| 날짜 하나, 기간 (폼 안) | `ADatePicker` |
| 달력을 화면에 펼쳐 둔 채 고르기 | `ACalendar` |
| 파일 올리기 | `AFileUpload` |

## 선택

| 상황 | 쓰는 것 |
| --- | --- |
| 켜고 끄기, 누르는 즉시 적용 | `ASwitch` |
| 켜고 끄기, 저장 버튼을 눌러야 적용 / 약관 동의 | `ACheckbox` |
| 여러 개 중 여러 개 | `ACheckbox` 묶음 (`AFormField` 로 감쌈), 선택지가 많으면 `ASelect multiple` |
| 여러 개 중 하나, 2 ~ 5개를 모두 보여 줘야 함 | `ARadioGroup` |
| 여러 개 중 하나, 6개 이상 | `ASelect` (많으면 `searchable`) |
| 여러 개 중 하나, 고르기 전에 설명을 읽어야 함 (요금제, 방식) | `AChoiceCard` |
| 보기 방식 전환 2 ~ 3개 (목록/격자, 정렬 순서) | `ASegmentedControl` |
| 라벨 없이 간단히 값 바꾸기 (정렬 기준, 표시 개수) | `ACombobox` |
| 목록 위에서 조건을 켜고 끄며 결과 좁히기 | `AFilterChip` |
| 계층이 있는 항목 고르기, 탐색 | `ATreeView` |

`ASelect` 와 `ACombobox` 의 차이: 폼 안에서 라벨, 오류 표시가 필요하면 `ASelect`, 툴바처럼 라벨 없이 쓰면 `ACombobox` 다.

## 이동과 전환

| 상황 | 쓰는 것 |
| --- | --- |
| 서비스의 큰 기능 영역 사이 이동 (상단 주 메뉴) | `ANavigationMenu` |
| 메뉴가 많은 업무 시스템의 왼쪽 주 메뉴 | `ASideNav` |
| 한 화면 안에서 영역, 모드 전환 (상단 메뉴 막대) | `AMenubar` |
| 한 대상의 여러 정보를 나눠 보기 (개요, 분석, 이력) | `ALineTabs` (탭 패널은 호출부가 그린다) |
| 현재 위치 경로 | `ABreadcrumb` (페이지 제목 위) |
| 긴 목록 쪽 넘기기 | `APagination` |
| 순서대로 입력하는 여러 단계 | `AStepper` |

## 겹쳐 띄우기

| 상황 | 쓰는 것 |
| --- | --- |
| 짧은 입력, 확인이 필요한 작업 | `ADialog` |
| 되돌릴 수 없는 동작의 확인 | `AAlertDialog` |
| 목록을 보면서 상세 확인, 편집 (입력 항목이 많음) | `ASheet` |
| 버튼 옆의 작은 설정, 필터 조건 | `APopover` |
| 이름, 링크에 올렸을 때 미리 보기 | `AHoverCard` |
| 아이콘처럼 이름이 안 보이는 요소의 짧은 설명 | `ATooltip` (중요한 정보는 넣지 않는다) |

## 알림과 상태

| 상황 | 쓰는 것 |
| --- | --- |
| 페이지 안 정해진 자리의 안내, 경고, 실패 | `AAlert` |
| 방금 한 동작의 결과를 잠깐 알림 | `AToast` (위치와 사라짐은 호출부가 구현) |
| 종 버튼을 누르면 여는 받은 알림 목록 | `ANotificationList` (APopover 안의 `role="dialog"` 틀에 넣는다) |
| 항목의 상태 (완료, 실패) | `ABadge tone="success | danger | warning | info"` |
| 항목의 분류 (유형, 분야) | `ABadge tone="blue | purple | ..."` |
| 진행률 | `AProgress` (상태를 알릴 때 `tone`) |
| 진행 중, 끝을 모름 | `ASpinner` |
| 불러오는 동안 자리 표시 | `ASkeleton` |
| 내용 없음, 검색 결과 없음 | `AEmptyState` |

## 데이터 보여 주기

| 상황 | 쓰는 것 |
| --- | --- |
| 같은 형식의 항목을 행과 열로 비교 | `ADataTable` (두 줄 셀은 셀 슬롯, 긴 글은 열 `wrap`) |
| 한 대상의 속성을 이름과 값으로 나열 (기본 정보, 상세 정보) | `ADescriptionList` |
| 관련 내용 한 덩어리 (설정 묶음, 요약) | `ACard` |
| 같은 형식의 글을 격자로 훑어보기 (자료실, 성과물, 공지) | `AMediaCard` |
| 데이터셋, 테이블, 모델, API 같은 데이터 자원을 카드 또는 한 줄 목록으로 훑어보기 (데이터 카탈로그) | `AResourceList` (보기 전환은 `ASegmentedControl`). 검색, 필터까지 갖춘 화면 전체는 [patterns/catalog.md](patterns/catalog.md) |
| 긴 내용을 접어서 정리 (FAQ, 설정 그룹) | `AAccordion` |
| 사람 표시 | `AAvatar` (목록 28 ~ 40px, 프로필 `xl` `2xl`) |
| 코드, 설정값, API 예시 | `ACodeBlock` |
| 여러 항목의 기간과 평가 시점 비교 (과제 일정, 사업 기간) | `AGantt` |
| 입력 요소의 이름 (라벨 기능이 없는 입력) | `ALabel` 또는 `AFormField` |

## 아직 없는 것

아래는 디자인 시스템에 없다. 토큰과 기존 컴포넌트로 조합하고 `docs/DS_GAPS.md` 에 기록한다.

| 필요한 것 | 조합 방법 |
| --- | --- |
| 위쪽 막대 (경로, 알림) | `h-16 px-(--layout-margin) border-b border-border-subtle` 안에 `ABreadcrumb` 와 알림 `AButton`. 사이드바는 `ASideNav` 다. 코드는 [patterns/layout-sidebar.md](patterns/layout-sidebar.md), 상단 메뉴형은 [patterns/layout-topnav.md](patterns/layout-topnav.md) |
| 페이지 헤더 (제목, 설명, 주요 버튼) | `ABreadcrumb` + 제목 `text-3xl font-bold` + 설명 `text-base text-text-secondary` + 오른쪽 `AButton`. 코드는 [patterns/list.md](patterns/list.md) |
| 차트 (추이, 범주 비교) | 범주 색은 `--color-viz-1` ~ `--color-viz-8` 를 순서대로 쓴다. 기간 비교는 `AGantt` 다. 지표 줄은 [patterns/dashboard.md](patterns/dashboard.md) 에 예가 있다 |
| 토스트 쌓기, 자동 사라짐 | `AToast` 를 고정 위치 컨테이너(`z-(--z-modal)`, 대화상자 위에도 보이도록)에 넣고 타이머로 지운다 |
