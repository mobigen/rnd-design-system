# RND Design System: LLM 작업 안내

이 폴더는 `@mobigen/rnd-design-system` 으로 화면을 만드는 LLM이 읽는 문서다. 사람이 읽는 문서 사이트와 내용은 같고, 판단 규칙과 금지 사항을 중심으로 줄여 적었다.

## 읽는 순서

1. [rules.md](rules.md): 반드시 지킬 규칙(토큰, 화면 구성, 데이터 표기, 화면 동작). 화면 작업마다 먼저 읽는다.
2. [quality.md](quality.md): 규칙만 지킨 화면을 한 단계 더 다듬는 기준. 프로토타입처럼 보이는 실수와 예시 데이터 쓰는 법이 있다.
3. [patterns/](patterns/README.md): 페이지를 새로 만들 때 가장 가까운 화면 예시(목록, 상세, 입력 폼, 대시보드, 로그인, 앱 레이아웃 2종). 구성과 전체 코드가 있다.
4. [choosing.md](choosing.md): 상황별로 어떤 컴포넌트를 쓰는지 정한 표.
5. [components/<이름>.md](components/README.md): 쓰려는 컴포넌트의 판단 규칙, 타입, 예시, 알려진 한계. 컴포넌트마다 하나씩 있다.
6. 동작이 그래도 분명하지 않으면 `../components/<이름>.vue` 소스의 주석을 읽는다.
7. [checklist.md](checklist.md): 끝내기 전에 화면을 띄워 하나씩 점검한다.

## 작업별로 읽을 파일

| 작업 | 읽을 파일 |
| --- | --- |
| 화면(페이지) 새로 만들기 | rules.md → quality.md → patterns/ 에서 가장 가까운 예시 → choosing.md → 쓸 컴포넌트마다 components/<이름>.md → 끝나면 checklist.md |
| 기존 화면에 입력 폼 추가 | rules.md 의 "폼" → choosing.md 의 "값 입력" → 입력 컴포넌트의 components/<이름>.md |
| 컴포넌트 하나를 쓰는 방법 | components/<이름>.md |
| 색, 간격, 글자 크기 정하기 | rules.md 의 "토큰" → `../styles/tokens.css` |
| 컴포넌트 props 확인 | components/<이름>.md 의 "타입" (원본은 `../types/index.d.ts`) |
| 목록형 props 의 항목 모양 확인 | `../types/index.d.ts` 의 `Rnd*` 타입 (`RndOption`, `RndTableColumn` 등) |
| 버전 올리기 | `../CHANGELOG.md` 의 **호환성** 항목 |
| 날짜, 숫자, 금액 쓰는 형식 | rules.md 의 "데이터 표기" |
| 화면이 비어 보이거나 밋밋할 때 | quality.md |
| 디자인 시스템에 없는 것을 만들어야 할 때 | rules.md 의 "시스템에 없는 것" |
| 과제 프로젝트에 이 안내를 연결하기 | [setup.md](setup.md) |

## 패키지 안의 파일

| 경로 | 내용 | 직접 고치지 않음 |
| --- | --- | --- |
| `components/A*.vue` | 컴포넌트 소스. import 는 패키지 진입점에서 한다 | 예 |
| `types/index.d.ts` | props, 이벤트, 슬롯, ref 메서드 타입. 소스에서 자동 생성 | 예 |
| `styles/index.css` | 스타일 진입점. 테마, 토큰, 폰트, 기본 리셋 | 예 |
| `styles/tokens.css` | 모든 토큰의 CSS 변수와 다크 테마 값 | 예 |
| `tokens/*.json` | 토큰 원본 | 예 |
| `CHANGELOG.md` | 버전별 변경 내용 | 예 |

패키지 파일은 `node_modules` 안에 있으므로 고치지 않는다. 디자인 시스템을 바꿔야 하면 "시스템에 없는 것" 절차를 따른다.
