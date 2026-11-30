# Spacing & Sizing

간격, 컨트롤 높이, 모서리, 그림자입니다. 전체 값은 [Token Reference](../tokens.md)에 있습니다.

## 간격

`space-*` 토큰은 Tailwind 기본 간격 스케일과 값이 같습니다. `p-4`, `gap-2` 처럼 기본 유틸리티를 그대로 씁니다.

<FoundationSpacing kind="spacing" />

## 컨트롤과 행 높이

버튼·입력 같은 컨트롤 높이는 `h-control-xs` ~ `h-control-xl`, 표의 행 높이는 `h-row-compact` 등으로 씁니다.

<FoundationSpacing kind="sizing" />

## 모서리

`rounded-sm` ~ `rounded-xl`, `rounded-full` 로 씁니다.

<FoundationSpacing kind="radius" />

## 그림자

떠 있는 정도에 따라 3단계입니다. `shadow-elevation-1` ~ `3` 으로 씁니다.

| 단계 | 용도 |
|---|---|
| 1 | 스위치 손잡이, 메뉴바처럼 살짝 뜬 요소 |
| 2 | 드롭다운, 팝오버, 토스트 |
| 3 | 다이얼로그, 선택 막대 |

<FoundationSpacing kind="elevation" />
