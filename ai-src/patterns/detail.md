title: 상세 화면
summary: 데이터 한 건의 요약 지표와 정보를 탭으로 나눠 보여 주고 수정, 삭제하는 화면

## 쓰는 경우
- 목록에서 한 건을 골라 들어가는 화면 (과제 상세, 데이터셋 상세, 모델 상세)
- 한 대상의 정보가 많아 개요, 참여 인력, 이력처럼 나눠 보여야 하는 화면

## 화면 구성
1. 바깥: `flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface`
2. 페이지 헤더: `ABreadcrumb`(마지막 항목은 제목과 같은 문구), 제목 `h1 text-3xl font-bold` 과 상태 `ABadge`, 소속 정보 한 줄, 오른쪽에 삭제(`secondary`)와 수정(`primary`)
3. 요약 줄: `grid grid-cols-3 border-y border-border-subtle`, 칸 사이 `border-l`. 값은 `text-2xl font-bold tabular-nums` 와 판단 문장
4. 탭: `ALineTabs` 의 기본 슬롯에서 `value` 로 내용을 나눈다
5. 개요 탭: 소제목 `h2 text-lg font-semibold` 아래 `ADescriptionList layout="vertical" :columns="3"`. 항목마다 라벨 위, 값 아래
6. 이력 탭: `ol` 의 왼쪽 세로선(`border-l`)에 점을 찍는 목록
7. 삭제: `AAlertDialog confirm-variant="danger"` 로 확인하고 결과는 `AToast` 로 알린다

## 규칙
- 사람 열(연구책임자, 이름)은 셀 슬롯에서 `AAvatar size="sm"`(이름 첫 글자, `aria-hidden="true"`) 와 이름을 `flex items-center gap-2` 로 나란히 둔다.
- 정보 묶음을 `ACard` 로 감싸지 않는다. 소제목과 여백(`gap-4`, 탭 내용 `pt-4`)으로 나눈다.
- `ALineTabs` 는 탭 목록과 패널을 나란히 그리므로 `div` 로 감싼다. 감싸지 않으면 바깥 `gap` 이 탭과 내용 사이에 더해진다.
- 탭 내용은 `ALineTabs` 기본 슬롯에 넣는다. `role="tabpanel"` 요소를 따로 만들지 않는다.
- 헤더의 삭제 버튼은 `secondary` 로 둔다. 실제로 지우는 `danger` 버튼은 확인 창 안에 있다.
- 요약 줄은 대시보드의 지표 줄과 같은 모양이다. 세 칸을 넘기지 않는다.
- 토스트는 `Teleport to="body"` 안의 고정 위치 컨테이너(`fixed right-6 bottom-6 z-(--z-modal)`)에 그리고 타이머로 지운다.
- 읽기 전용 표는 `:selectable="false"` 로 둔다.

## 흔한 실수
- 항목과 값을 표(`ADataTable`)로 그린다 → 한 건의 속성은 정의 목록으로 쓴다.
- 탭마다 카드 격자를 만든다.
- 삭제 버튼을 확인 없이 바로 실행한다.
- 주 버튼 옆에 채운 `danger` 버튼을 나란히 둔다.
