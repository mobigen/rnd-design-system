title: 대시보드
summary: 핵심 지표, 먼저 확인할 항목, 일정을 한 화면에 모아 현황을 보는 화면

## 쓰는 경우
- 과제 현황, 운영 현황, 데이터 품질 현황처럼 숫자와 판단을 함께 보는 화면
- 여러 항목 중 지금 손봐야 할 것을 골라 보여 주는 화면

## 화면 구성
1. 바깥: `flex flex-col gap-12 px-(--layout-margin) py-8 bg-bg-surface`
2. 페이지 헤더: 제목 `h1 text-3xl font-bold`, 아래에 기준일과 건수 `text-base text-text-secondary`, 오른쪽에 범위 `ASegmentedControl` 과 보조 버튼
3. 핵심 지표 줄: `grid grid-cols-4 border-y border-border-subtle`. 칸 사이는 `border-l` 로 나누고 칸마다 `py-6 px-8`
4. 먼저 확인할 항목: 소제목 `h2 text-lg font-semibold` 아래 `ul`. 행마다 상태 `ABadge`, 이름, 판단 문장, `ghost` 버튼, 행 사이 `border-b`
5. 일정: 소제목 아래 `AGantt`. 행 오른쪽 `aside` 슬롯에 다음 일정 D-day

## 규칙
- 지표 칸: 이름 `text-sm text-text-secondary`, 값 `text-3xl font-bold tabular-nums`, 아래에 판단 문장 한 줄("계획 69%보다 5%p 낮음").
- 판단 문장의 색은 상태 의미일 때만 `text-status-*-text` 를 쓴다. 나머지는 `text-text-secondary` 다.
- 증감을 보일 때는 색만으로 나타내지 않는다. `TrendingUp`/`TrendingDown` 아이콘(16)과 부호를 함께 쓴다.
- 계획 대비 실적은 얇은 막대(`h-1.5 rounded-full`)에 계획 위치를 세로 눈금(`w-0.5 bg-text-primary`)으로 겹쳐 보인다. 막대는 `aria-hidden="true"` 이고 수치는 글자로도 쓴다.
- "먼저 확인할 항목" 은 조건(계획보다 10%p 넘게 낮음, 14일 안 마감)을 코드에 적고 걸러 낸다. 전체 목록을 다시 보여 주지 않는다.
- 일정은 `AGantt` 를 쓰고 늦어진 항목에만 `tone` 을 준다. 정상 항목의 D-day 는 글자, 늦어진 항목만 `ABadge` 다.
- 범주 차트가 필요하면 색은 `--color-viz-1` 부터 순서대로 쓴다. 동적으로 고르는 클래스는 문자열 전체를 배열에 적는다(`'bg-(--color-viz-1)'`).
- 범위를 바꿔 다시 불러오는 동안 값 자리에 `ASkeleton` 을 두고 지표 줄에 `aria-busy` 를 준다.

## 흔한 실수
- 지표마다 카드 상자를 만들어 늘어놓는다 → 지표 줄 하나를 구분선으로 나눈다.
- 지표 칸마다 다른 색 배경, 그라데이션, 큰 아이콘을 깐다.
- 숫자만 보이고 그 숫자가 좋은지 나쁜지 쓰지 않는다.
- 모든 행에 상태 배지를 붙여 문제 있는 행이 눈에 띄지 않는다.
- 상태 색(`status-*`)을 범주 구분에 쓴다 → 범주는 `viz` 색이다.
