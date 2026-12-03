# 컴포넌트 개선 목록

컴포넌트 문서의 "알려진 한계"에서 뺀 항목이다. 쓰는 쪽에서 대응할 일이 아니라 디자인 시스템 안에서 고칠 내용만 모았다.

| 컴포넌트 | 내용 |
| --- | --- |
| AButton | `primary`를 뺀 variant는 `active` 색이 hover 색과 같아, 마우스로 누르고 있는 동안 색이 더 변하지 않는다. |
| ACommand | `groupLabel`은 목록(`listbox`)과 ARIA로 연결되어 있지 않다. |
| ACommand | 입력창 자체에는 포커스 스타일 클래스가 없다(`outline-none`). 포커스 표시는 `styles/base.css`의 `input:focus` 테두리 색 규칙에 의존하며, 입력창 테두리는 아래쪽(`border-b`)뿐이다. |
| AContextMenu | 키보드로 열었는지는 `contextmenu` 이벤트의 좌표·버튼 값으로 추정한다. 브라우저가 키보드 입력에 `button: 2`와 0이 아닌 좌표를 넘기면 그 좌표에 그대로 뜬다. |
| ADropdownMenu | 트리거 버튼은 `AButton`을 재사용하지 않고 같은 모양의 스타일과 `size`별 높이·여백·글자 크기를 따로 정의한다. `AButton`의 모양이 바뀌면 함께 고쳐야 한다. |
| AFilterChip | 활성 상태의 개수 글자색이 Semantic 토큰이 아닌 팔레트 값 `text-[var(--color-primary-100)]`이라 테마가 바뀌어도 따라 바뀌지 않는다. |
| APagination | `<select>`는 `styles/base.css`의 `select:focus` 규칙도 받아 포커스 중 테두리 색이 `focus-ring`으로 바뀐다. 이전/다음 버튼은 테두리 색이 그대로라 링 안쪽 모양이 조금 다르다. 마우스로 클릭해 포커스한 경우 `<select>`는 테두리 색만 바뀌고 링은 표시되지 않을 수 있다. |
| ASlider | 그려진 손잡이(20px)와 브라우저 네이티브 손잡이의 크기가 달라, 클릭한 위치와 손잡이 위치가 몇 픽셀 어긋날 수 있다(확인 필요). |
| AToast | `info`의 모양이 `AAlert`와 다르다. `AAlert`의 `info`는 아이콘이 중립 색(`text-primary`)이고, `AToast`의 `info`는 아이콘에 `status-info-text` 색을 쓴다. |
| ADropdownMenu(트리거), APagination, AToast(액션), ASelectionBar(해제 버튼) | 버튼 스타일을 `AButton`과 별도로 정의한다. `AButton`의 모양이 바뀌면 함께 고쳐야 한다. |

## 토큰·문서 결정 필요

| 항목 | 내용 |
| --- | --- |
| 다크 테마 | 값은 새로 정한 것이며 디자인 검토와 명도 대비 전수 측정을 하지 않았다. |
| 크기 토큰 | 서비스 화면에 컨트롤 높이 단계에 없는 `38px`, 타이포 최소 단계(11px)보다 작은 `10px`이 쓰인다. 토큰에 추가할지 기존 단계로 맞출지 결정 필요. |
| z-index | 서비스 화면의 `z-[70]`, `z-[80]`에 해당하는 토큰이 없다. |
| 데이터 시각화 팔레트 | 원본에 임시값이라는 주석이 있다. 확정 필요. |
| Chart 컴포넌트 | 보류. SVG로 직접 만들지(막대·선·도넛, 의존성 없음), ECharts를 감쌀지(기능 많음, 용량 큼) 정한 뒤 추가한다. |
| 패키지 배포 | 배포 방식이 정해지지 않아 문서에는 tarball 설치만 안내한다. |
| Figma | 개인 계정 초안(파일 키 `3DPV8FbPWBAXgnJTxDrCQM`)이 남아 있어 정리 필요. 라이브러리 게시와 Code Connect 연결은 하지 않았다. 원본 치수를 브라우저 렌더링과 픽셀 단위로 대조하지 않았다. |
