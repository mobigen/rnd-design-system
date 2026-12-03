# 규칙

화면 코드를 쓰기 전에 읽는다. 위에 있을수록 중요하다.

## 가장 중요한 규칙

1. **있는 컴포넌트를 먼저 쓴다.** 버튼, 입력, 선택, 표, 대화상자, 알림을 직접 만들지 않는다. [choosing.md](choosing.md) 에서 먼저 찾는다.
2. **색, 간격, 크기, 그림자는 토큰으로만 정한다.** hex 값, `text-[13px]`, `h-[30px]` 같은 임의 값과 Tailwind 기본 색(`text-gray-500`, `bg-blue-600`)을 쓰지 않는다.
3. **Semantic 토큰을 쓴다.** `bg-slate-100`, `text-primary-600` 같은 Primitive 토큰은 다크 테마에서 바뀌지 않으므로 화면에서 쓰지 않는다.
4. **props 는 추측하지 않는다.** `types/index.d.ts` 에 없는 prop 이나 값은 동작하지 않는다.
5. **접근성 이름을 빠뜨리지 않는다.** 라벨 없는 입력, 아이콘만 있는 버튼, 제목 없는 대화상자에는 `aria-label`(컴포넌트 prop 은 `ariaLabel`)을 준다.

## 설치와 불러오기

- 컴포넌트는 패키지 진입점에서 import 한다: `import { AButton } from '@mobigen/rnd-design-system'`. `.vue` 경로로 import 하면 타입이 잡히지 않는다.
- CSS 진입점에서 `@import 'tailwindcss';` 다음에 `@import '@mobigen/rnd-design-system/styles/index.css';` 를 둔다.
- 아이콘은 `@lucide/vue` 만 쓴다. 다른 아이콘 세트를 섞지 않는다.

## 토큰

| 대상 | 쓰는 유틸리티 | 쓰지 않는 것 |
| --- | --- | --- |
| 글자색 | `text-text-primary`, `text-text-secondary`, `text-text-tertiary`, `text-text-disabled` | `text-gray-*`, `text-[#...]` |
| 면 | `bg-bg-canvas`(페이지), `bg-bg-surface`(카드, 패널), `bg-bg-surface-hover` | `bg-white`, `bg-gray-50` |
| 테두리 | `border-border-default`, `border-border-strong`(입력) | `border-gray-200` |
| 상태 | 글자 `text-status-{success,warning,danger,info}-text`, 연한 면 `bg-status-*-bg`, 채움(막대, 점) `bg-status-*-solid` | 글자색 토큰으로 면 채우기 |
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

- 페이지 바탕은 `bg-bg-canvas`, 그 위 묶음은 `ACard` 또는 `bg-bg-surface border border-border-default rounded-lg` 로 만든다.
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

## 시스템에 없는 것

앱 셸(사이드바와 상단 막대), 페이지 헤더, 차트처럼 디자인 시스템에 아직 없는 것은 다음 순서로 처리한다.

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
