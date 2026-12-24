<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# 컴포넌트

컴포넌트마다 파일이 하나다. 쓸 컴포넌트의 파일을 열어 "쓰지 않는 경우" 와 "규칙" 을 먼저 읽는다.

## 동작 실행

| 컴포넌트 | 대표 상황 |
| --- | --- |
| [AButton](AButton.md) | 저장, 제출, 삭제, 내보내기처럼 누르면 동작이 실행되는 곳 |
| [ACommand](ACommand.md) | 단축키로 여는 빠른 실행 창에서 기능 이름을 입력해 바로 실행하는 경우 |
| [AContextMenu](AContextMenu.md) | 파일, 표의 행, 캔버스 위 요소처럼 특정 대상에 바로 할 수 있는 동작을 우클릭 메뉴로 띄우는 경우 |
| [ADropdownMenu](ADropdownMenu.md) | 계정 메뉴, 더보기 메뉴처럼 자주 쓰지 않는 동작을 버튼 하나에 모으는 경우 |
| [ASelectionBar](ASelectionBar.md) | 목록에서 여러 항목을 골라 한꺼번에 내려받기, 삭제, 이동하는 경우 |

## 값 입력

| 컴포넌트 | 대표 상황 |
| --- | --- |
| [ACalendar](ACalendar.md) | 일정, 예약 화면처럼 달력을 화면에 펼쳐 둔 채 날짜를 고르는 경우 |
| [ADatePicker](ADatePicker.md) | 등록일, 마감일처럼 폼에서 날짜 하나를 받는 경우 |
| [AFileUpload](AFileUpload.md) | 데이터 파일 등록, 첨부파일 제출처럼 파일을 받는 폼 |
| [AFormField](AFormField.md) | ACheckbox 묶음처럼 라벨 기능이 없는 입력에 라벨, 도움말, 오류를 붙이는 경우 |
| [AInput](AInput.md) | 이름, 이메일, 제목처럼 한 줄 글자를 받는 폼 항목 |
| [ALabel](ALabel.md) | 이름 기능이 없는 입력(직접 만든 입력, 네이티브 요소)에 화면에 보이는 이름을 붙이는 경우 |
| [ANumberInput](ANumberInput.md) | 개수, 주기, 임계값처럼 계산에 쓰는 숫자 |
| [ASlider](ASlider.md) | 음량, 투명도, 비율처럼 정확한 숫자보다 대략적인 크기가 중요한 값 |
| [ATagInput](ATagInput.md) | 검색 키워드, 데이터 태그처럼 개수가 정해지지 않은 짧은 값을 여러 개 받는 경우 |
| [ATextarea](ATextarea.md) | 메모, 설명, 문의 내용처럼 여러 줄로 길어질 수 있는 글 |

## 선택

| 컴포넌트 | 대표 상황 |
| --- | --- |
| [ACheckbox](ACheckbox.md) | 저장 버튼을 눌러야 적용되는 켜고 끄기, 약관 동의 |
| [AChoiceCard](AChoiceCard.md) | 요금제, 배포 방식, 데이터 유형처럼 고르기 전에 설명을 읽어야 하는 선택(`multiple` 이면 여러 개) |
| [ACombobox](ACombobox.md) | 툴바에서 라벨 없이 정렬 기준, 표시 개수를 바꾸는 경우 |
| [AFilterChip](AFilterChip.md) | 검색 결과나 목록 위에서 유형, 상태, 분야 같은 조건을 켜고 끄며 결과를 좁히는 경우 |
| [ARadioGroup](ARadioGroup.md) | 폼에서 선택지 2 ~ 5개 가운데 하나를 고르고, 모두 펼쳐 비교해야 하는 경우 |
| [ASegmentedControl](ASegmentedControl.md) | 같은 내용의 보기 방식 2 ~ 3개를 바꾸는 경우 (목록/격자, 정렬 순서, 밀도) |
| [ASelect](ASelect.md) | 폼에서 정해진 선택지 가운데 하나를 고르는 경우 (지역, 분류, 담당자) |
| [ASwitch](ASwitch.md) | 알림 받기, 자동 저장처럼 누르는 즉시 적용되는 켜고 끄기 설정 |
| [ATreeView](ATreeView.md) | 데이터 카탈로그 분류, 파일 구조, 조직도처럼 계층이 있는 항목을 탐색하는 경우 |

## 이동과 전환

| 컴포넌트 | 대표 상황 |
| --- | --- |
| [ABreadcrumb](ABreadcrumb.md) | 메뉴가 여러 단계로 깊은 관리 화면에서 페이지 제목 위에 현재 위치를 보여 주는 경우 |
| [ALineTabs](ALineTabs.md) | 한 대상의 여러 정보를 나눠 보는 경우 (개요, 분석, 이력) |
| [AMenubar](AMenubar.md) | 한 화면 안에서 작업 영역이나 모드를 전환하는 상단 메뉴 막대 |
| [ANavigationMenu](ANavigationMenu.md) | 화면 상단에 놓는 서비스의 주 메뉴 |
| [APagination](APagination.md) | 표, 검색 결과처럼 항목이 많은 목록 아래에서 쪽을 넘기는 경우 |
| [ASideNav](ASideNav.md) | 사이드바형 레이아웃의 왼쪽 주 메뉴. 메뉴가 6개를 넘거나 과제, 관리처럼 묶음으로 나눠야 하는 업무 시스템 |
| [AStepper](AStepper.md) | 데이터 등록, 신청서 작성, 초기 설정처럼 순서대로 입력하는 여러 단계 화면의 위쪽 |

## 겹쳐 띄우기

| 컴포넌트 | 대표 상황 |
| --- | --- |
| [AAlertDialog](AAlertDialog.md) | 삭제, 초기화, 권한 해제처럼 되돌릴 수 없는 동작을 실행하기 직전의 확인 |
| [ADialog](ADialog.md) | 이름 바꾸기, 짧은 설정처럼 입력 항목이 몇 개 안 되는 작업을 현재 화면에서 처리하는 경우 |
| [AHoverCard](AHoverCard.md) | 사람 이름, 프로젝트명, 링크에 마우스를 올렸을 때 상세 화면으로 가기 전에 요약을 미리 보여 주는 경우 |
| [APopover](APopover.md) | 버튼 옆에 작은 설정, 필터 조건을 띄우는 경우 |
| [ASheet](ASheet.md) | 목록이나 표를 보면서 한 항목의 상세 정보를 확인하거나 편집하는 경우 |
| [ATooltip](ATooltip.md) | 아이콘만 있는 버튼처럼 이름이 화면에 보이지 않는 요소에 이름을 보여 주는 경우 |

## 알림과 상태

| 컴포넌트 | 대표 상황 |
| --- | --- |
| [AAlert](AAlert.md) | 페이지나 폼 위의 정해진 자리에 남겨 두는 안내, 경고 (권한 없음, 점검 예정) |
| [ABadge](ABadge.md) | 표의 상태 열, 목록 항목의 상태(완료, 실패, 대기) |
| [AEmptyState](AEmptyState.md) | 검색이나 필터 결과가 0건인 경우 |
| [ANotificationList](ANotificationList.md) | 위쪽 막대의 종 버튼을 누르면 여는 알림 목록 |
| [AProgress](AProgress.md) | 파일 업로드, 데이터 처리, 내보내기처럼 진행률을 알 수 있는 작업 |
| [ASkeleton](ASkeleton.md) | 목록, 카드, 상세 화면처럼 불러온 뒤의 화면 구성이 정해져 있는 곳의 첫 로딩 |
| [ASpinner](ASpinner.md) | 짧은 조회처럼 끝나는 시점을 알 수 없는 처리 |
| [AToast](AToast.md) | 저장 완료, 업로드 실패처럼 방금 한 동작의 결과를 잠깐 알리는 경우 |

## 데이터 보여 주기

| 컴포넌트 | 대표 상황 |
| --- | --- |
| [AAccordion](AAccordion.md) | FAQ처럼 제목을 먼저 보여 주고 내용은 필요할 때만 펼치는 경우 |
| [AAvatar](AAvatar.md) | 댓글 작성자, 담당자, 참여자 목록처럼 사람을 구분해 보여 주는 곳 |
| [ACard](ACard.md) | 대시보드에서 요약 정보를 칸 단위로 나누는 경우 |
| [ACodeBlock](ACodeBlock.md) | API 요청과 응답 예시, 연동 설정값, 쿼리 예시처럼 그대로 복사해 쓰는 내용 |
| [ADataTable](ADataTable.md) | 파일 목록, 작업 이력, 사용자 목록처럼 같은 형식의 항목을 행과 열로 비교하는 경우 |
| [ADescriptionList](ADescriptionList.md) | 상세 화면에서 한 대상의 기본 정보(번호, 기관, 기간, 담당자)를 이름과 값으로 보여 주는 경우 |
| [AGantt](AGantt.md) | 과제, 사업, 계약처럼 기간이 있는 항목 여러 개를 같은 시간 축에서 비교하는 경우 |
| [AMediaCard](AMediaCard.md) | 자료실, 성과물(논문, 특허, SW), 공지, 가이드처럼 같은 형식의 글을 격자로 훑어보는 경우 |
| [AResourceList](AResourceList.md) | 데이터셋, 테이블, 모델, API, 파일처럼 데이터 자원을 훑어보고 하나를 골라 여는 경우 (데이터 카탈로그, 자원 관리) |
