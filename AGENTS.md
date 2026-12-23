# AGENTS.md

이 저장소(`@mobigen/rnd-design-system`)를 고치는 LLM이 읽는 안내다. 폴더 구성과 명령어 전체는 [README.md](README.md) 에 있다.

이 패키지를 **설치해서 화면을 만드는** 쪽의 안내는 [ai/README.md](ai/README.md) 다. 그 폴더는 패키지에 포함되어 과제 프로젝트의 LLM이 읽는다.

## 원본과 생성물

생성물은 직접 고치지 않는다. 원본을 고친 뒤 명령으로 다시 만든다.

| 생성물 | 원본 | 명령 |
| --- | --- | --- |
| `styles/tokens.css`, `styles/theme.css`, `figma/tokens.json`, `docs/tokens.md` | `tokens/*.json` | `npm run build:tokens` |
| `figma/variables.json` | `tokens/*.json` | `npm run build:figma` |
| `types/index.d.ts` | `components/A*.vue`, `scripts/types/*` | `npm run build:types` |
| `ai/components/*.md` | `ai-src/components/*.md`, `docs/components/*.md`, `types/index.d.ts`, `BACKLOG.md` | `npm run build:ai` |
| `ai/patterns/*.md` | `ai-src/patterns/*.md`, `docs/.vitepress/theme/demos/patterns/*.vue` | `npm run build:ai` |
| `a2ui/catalog/catalog.json`, `a2ui/catalog/system-prompt.md` | `a2ui/core/catalog.js`, `a2ui/catalog/instructions.md`, `a2ui/catalog/protocol.md`, `a2ui/catalog/examples.js` | `npm run build:a2ui` |

읽지 않아도 되는 곳: `.backup/`, `reference/`, `dist/`, `docs/.vitepress/dist/`, `docs/.vitepress/cache/`, `node_modules/`.

## 작업별 절차

### 컴포넌트 prop 추가, 동작 변경

1. `components/A<이름>.vue` 를 고친다. prop 앞에 한 줄 주석을 단다(타입 선언의 설명이 된다).
2. 배열 항목 모양이 바뀌면 `scripts/types/shared.d.ts` 또는 `overrides.mjs` 를 고친다.
3. `npm run build:types`
4. `docs/components/A<이름>.md` 의 Props 표와 Notes, 필요하면 `docs/.vitepress/theme/playground/configs.js` 의 controls 를 고친다.
5. `ai-src/components/A<이름>.md` 의 쓰는 경우, 쓰지 않는 경우, 규칙을 바뀐 동작에 맞게 고치고 `npm run build:ai` 를 실행한다. 바뀐 prop 을 화면 예시(`docs/.vitepress/theme/demos/patterns/*.vue`)에서 쓰고 있으면 함께 고친다. 화면 전체에 해당하는 규칙이면 `ai/rules.md`, 컴포넌트 선택 기준이 바뀌면 `ai/choosing.md` 를 고친다.
6. 키보드 조작, 포커스, 내보내는 값이 바뀌면 `tests/A<이름>.test.js` 를 고치거나 새로 만든다. `npm test` 로 확인한다.
7. `CHANGELOG.md` 의 `[Unreleased]` 에 적는다. 사용하는 쪽 코드를 고쳐야 하면 **호환성** 을 붙인다.

### 컴포넌트 추가

위 절차에 더해 다음을 한다.

- `components/index.js` 에 export 를 추가한다.
- `docs/components/list.md` 목록 표에 한 줄을 넣는다(문서 사이트 메뉴와 All Components 카드가 이 표에서 만들어진다).
- `docs/components/A<이름>.md` 를 같은 형식(설명 1문장, State, Code, Props, Events, Slots, Notes)으로 만든다.
- `ai-src/components/A<이름>.md` 를 만든다. 형식은 [ai-src/README.md](ai-src/README.md) 에 있다.
- `ai/choosing.md` 의 알맞은 표에 넣는다. "아직 없는 것" 표에 있던 항목이면 거기서 뺀다.
- `docs/.vitepress/theme/playground/configs.js` 에 넣으면 `tests/a11y-all.test.js` 가 접근성 검사를 함께 한다. 열고 닫거나 값을 고르는 컴포넌트면 동작 테스트도 만든다.
- Figma 라이브러리 반영이 필요한지 사용자에게 알린다.

### 토큰 추가, 변경

1. 기존 토큰으로 해결되는지 `docs/tokens.md` 에서 먼저 확인한다.
2. `tokens/*.json` 을 고친다. 새 색은 Primitive 를 먼저 추가하고 Semantic 이 참조하게 한다. 다크 값은 `colors.json` 의 `variants` 에 둔다.
3. `npm run build:tokens && npm run build:figma`
4. 새 Semantic 색이면 `docs/.vitepress/theme/components/FoundationSemanticColors.vue` 의 `USAGE` 에 용도를 적는다.
5. 화면에서 쓰는 방법이 달라지면 `ai/rules.md` 의 토큰 표를 고친다.

### 배포

[README.md 의 배포](README.md#배포) 절차를 따른다. 태그는 사용자가 요청할 때만 만든다. 올린 태그는 옮기거나 지우지 않는다.

## 완료 조건

작업을 끝내기 전에 모두 통과시킨다. `release:check` 에는 `npm test` 가 들어 있고, `main` 에 push 하면 CI 도 같은 검사를 돌려 실패하면 문서 사이트를 배포하지 않는다.

```bash
npm run release:check
npm run docs:build
```

화면에 보이는 변경은 `npm run docs:dev`(포트 5180) 로 띄워 해당 컴포넌트 페이지에서 확인한다. `prettier --write` 를 `docs/**/*.md` 에 돌리지 않는다. 문서 표 정렬이 모두 바뀐다.

## 코드 규칙

- 컴포넌트 안에서도 색, 간격, 크기는 Semantic 토큰 유틸리티만 쓴다. 임의 값(`text-[13px]`)과 Primitive(`bg-slate-100`)를 쓰지 않는다.
- 키보드 조작, ARIA 속성, 포커스 표시(`focus-visible:outline-focus-ring`)를 빠뜨리지 않는다.
- 아이콘은 `@lucide/vue` 만 쓴다.
- 주석은 한국어로, 왜 그렇게 했는지를 적는다.

## 문서 문체

- 줄표(—)를 쓰지 않는다. 번역투("~를 통해", "~에 대해")를 피한다.
- 작업 이력("~로 변경했다", "이번에 추가")을 문서에 남기지 않는다. 이력은 CHANGELOG 에만 쓴다.
- 문서 사이트는 사람이 훑어보는 곳이다. 설명 글보다 데모를 앞에 두고, 자세한 규칙은 `ai-src/` 에 쓴다.
- 컴포넌트 문서 첫 설명은 합니다체 1문장이다: 무엇인지. 어디에 쓰는지는 `ai-src` 의 쓰는 경우에 적는다. Notes 는 사이트에서 접혀 보인다(`build:ai` 가 읽으므로 원본에서 지우지 않는다).
- 화면 예시 문서(`docs/patterns/*.md`)는 설명 1문장, 데모, `<PatternParts>`, 접은 코드만 둔다. 구성 설명은 `ai-src/patterns` 에 쓴다.
- 문서 사이트(`docs/`)의 사람이 읽는 문장은 Notes, 표 설명, 목록까지 모두 합니다체로 쓴다. 한 페이지 안에서 존댓말과 반말을 섞지 않는다. 코드 블록 안 글은 예외다.
- `ai/`, `ai-src/` 문서와 CHANGELOG 는 한다체로 쓴다.
- 확실하지 않은 내용은 "확인 필요" 로 표시한다.

## Git

- PR 없이 `main` 에 직접 커밋하고 push 한다. push 전에 `npm run release:check` 를 통과시킨다.
- 커밋과 push 는 사용자가 요청할 때만 한다.
