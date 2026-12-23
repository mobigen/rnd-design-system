# ai-src

LLM용 컴포넌트 문서 `ai/components/*.md` 의 원본 중 사람이 쓰는 부분이다. 패키지에는 들어가지 않는다.

`npm run build:ai` 가 이 폴더의 판단 규칙에 아래 내용을 합쳐 `ai/components/` 를 만든다. `ai/components/` 는 직접 고치지 않는다.

| 합치는 내용 | 원본 |
| --- | --- |
| 설명 첫 문단, 예시 코드, 참고(Notes) | `docs/components/A<이름>.md` |
| props, 이벤트, 슬롯, ref 메서드 타입 | `types/index.d.ts` |
| 알려진 한계 | `BACKLOG.md` 에서 컴포넌트 이름이 들어간 행 |

## 형식

`components/A<이름>.md` 하나에 컴포넌트 하나다. 컴포넌트 소스가 있는데 이 파일이 없거나, 형식이 틀리면 `build:ai` 와 `release:check` 가 실패한다.

```markdown
category: 선택
related: ACombobox, ARadioGroup

## 쓰는 경우
- 폼에서 정해진 선택지 가운데 하나를 고르는 경우

## 쓰지 않는 경우
- 선택지가 2 ~ 5개이고 한눈에 비교해야 하는 경우 → ARadioGroup

## 규칙
- `label` 을 준다. 화면에 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다.
```

| 항목 | 내용 |
| --- | --- |
| `category` | 동작 실행, 값 입력, 선택, 이동과 전환, 겹쳐 띄우기, 알림과 상태, 데이터 보여 주기 중 하나. `ai/choosing.md` 의 표 제목과 같다 |
| `related` | 함께 쓰거나 헷갈리기 쉬운 컴포넌트. 없는 이름이면 빌드가 실패한다 |
| 쓰는 경우 | 대표 상황 2 ~ 4개. 첫 항목이 `ai/components/README.md` 목록에 실린다 |
| 쓰지 않는 경우 | 헷갈리기 쉬운 상황과 대신 쓸 것(`→`) |
| 규칙 | LLM이 틀리기 쉬운 사용법. 접근성 이름, v-model 값 형태, 호출부가 구현할 것, 조합 방법 |

## 쓰는 기준

- 한다체로 짧게 쓴다. 목록 항목은 한 줄이다.
- prop, 값, 이벤트는 타입 선언에 실제로 있는 것만 쓴다.
- docs 의 Notes 와 같은 내용은 반복하지 않는다. 생성 파일에 Notes 가 함께 들어간다.
- 숫자 기준은 `ai/choosing.md` 와 맞춘다.

## 화면 예시

`patterns/<이름>.md` 는 LLM용 화면 예시 `ai/patterns/<이름>.md` 의 원본이다. 코드는 문서 사이트 데모 `docs/.vitepress/theme/demos/patterns/<이름>.vue` 에서 가져온다. 같은 이름의 두 파일이 함께 있어야 하고, 하나만 있으면 `build:ai` 와 `release:check` 가 실패한다.

```markdown
title: 목록 화면
summary: 여러 건을 검색하고 걸러서 표로 보고, 골라서 한꺼번에 처리하는 화면

## 쓰는 경우
## 화면 구성
## 규칙
## 흔한 실수
```

- 네 제목이 모두 있어야 한다. `summary` 는 `ai/patterns/README.md` 목록에 실린다.
- 데모 `.vue` 는 과제 코드와 같게 `@mobigen/rnd-design-system` 에서 import 한다. `vue`, `@lucide/vue` 말고 다른 곳을 import 하면 빌드가 실패한다.
- 화면 예시를 추가하면 문서 사이트 `docs/patterns/<이름>.md` 와 `docs/patterns/index.md`, 사이드바(`docs/.vitepress/config.mjs`)에도 넣는다.
