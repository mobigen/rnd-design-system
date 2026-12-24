category: 동작 실행
related: AAlertDialog, ADropdownMenu, ATooltip

## 쓰는 경우
- 저장, 제출, 삭제, 내보내기처럼 누르면 동작이 실행되는 곳
- 대화상자, 카드, 폼 아래의 확인과 취소
- 표의 행이나 카드 안의 작은 동작(`size="sm"`)

## 쓰지 않는 경우
- 다른 페이지로 이동만 하는 경우 → `<a>` 링크 (`text-link hover:underline`)
- 자주 쓰지 않는 동작이 셋 이상인 경우 → ADropdownMenu 로 묶는다
- 켜고 끄는 설정 → ASwitch
- 보기 방식 전환 → ASegmentedControl

## 규칙
- 한 영역(대화상자, 카드, 폼, 페이지 헤더)에 `variant="primary"` 는 하나만 둔다. 나머지는 `secondary`, 덜 중요하면 `ghost` 다.
- `outline` 은 primary 다음으로 눈에 띄어야 하는 동작(내보내기, 미리보기, 조회)에 쓴다. 한 영역에 하나만 두고, 취소나 닫기처럼 물러나는 동작에는 `secondary` 를 쓴다.
- 되돌릴 수 없는 동작은 `variant="danger"` 로 두고, 누르면 AAlertDialog 로 확인받은 뒤 실행한다.
- `variant="inverse"` 는 ASelectionBar 처럼 어두운 면 위에 놓을 때만 쓴다. 흰 면에서는 쓰지 않는다.
- 버튼 순서는 오른쪽 끝에 primary, 그 왼쪽에 secondary 다.
- 폼 제출 버튼은 `type="submit"` 을 명시한다. 기본값은 `button` 이다.
- 처리 중에는 `loading` 을 켠다. 같은 요청이 두 번 가지 않게 클릭이 막힌다.
- `iconOnly` 에는 `aria-label` 을 주고 ATooltip 으로 같은 이름을 보여 준다. 안의 아이콘에는 `aria-hidden="true"` 를 붙인다.
- 아이콘은 `:size="16"` 이다. `iconOnly` 에서만 20 을 쓴다.
- 문구는 동작을 나타내는 동사로 쓴다("저장", "삭제"). 무엇을 하는지 모호한 "확인" 은 피한다.
