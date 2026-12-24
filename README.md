# RND Design System

앞으로 진행할 국책 과제의 웹 화면에 공통 기준으로 쓰는 디자인 시스템 패키지입니다.
첫 과제의 서비스 프런트엔드(`web` 저장소)에 있던 디자인 토큰과 컴포넌트를 독립 패키지로 떼어 낸 것이고, 지금은 이 저장소가 원본입니다.

## 구성

| 폴더                                      | 내용                                                                        | 수정 방법            |
| ----------------------------------------- | --------------------------------------------------------------------------- | -------------------- |
| `tokens/`                                 | 디자인 토큰 원본 (JSON, 14개 파일)                                          | 직접 수정            |
| `styles/tokens.css`                       | CSS 변수                                                                    | 자동 생성(수정 금지) |
| `styles/theme.css`                        | Tailwind v4 `@theme` 브릿지                                                 | 자동 생성(수정 금지) |
| `styles/index.css`                        | 스타일 진입점 (테마 + 토큰 + 폰트 + 기본 리셋)                              | 직접 수정            |
| `components/`                             | Vue 3 컴포넌트 54개 (`A` 접두사)                                            | 직접 수정            |
| `playground/`                             | A2UI 확인 화면 (개발·확인용, 배포 대상 아님)                                | 직접 수정            |
| `figma/tokens.json`                       | 토큰 전체를 실제 값으로 풀어 둔 JSON                                        | 자동 생성(수정 금지) |
| `figma/variables.json`                    | Figma 변수 등록용 데이터 (`npm run build:figma`)                            | 자동 생성(수정 금지) |
| `docs/`                                   | 가이드 문서이자 문서 사이트의 원본 (`docs/tokens.md` 는 자동 생성)          | 직접 수정            |
| `docs/.vitepress/`                        | 문서 사이트 설정·테마·컴포넌트 라이브 예시(`theme/demos/`)                  | 직접 수정            |
| `scripts/build-tokens.mjs`                | 토큰 빌드·검증 스크립트                                                     | 직접 수정            |
| `types/index.d.ts`                        | 컴포넌트 TypeScript 선언 (`npm run build:types`)                            | 자동 생성(수정 금지) |
| `scripts/types/`                          | 타입 생성에 쓰는 공통 항목 타입(`shared.d.ts`)과 보강 목록(`overrides.mjs`) | 직접 수정            |
| `ai/`                                     | 과제 프로젝트의 LLM이 읽는 안내 (규칙, 선택표, 화면 예시). 패키지에 포함    | 직접 수정            |
| `a2ui/`                                   | A2UI 렌더러 (`…/a2ui`). 사용법은 `a2ui/README.md`                           | 직접 수정            |
| `a2ui/catalog/*.json`, `system-prompt.md` | 에이전트에 줄 A2UI 카탈로그와 시스템 프롬프트 (`npm run build:a2ui`)        | 자동 생성(수정 금지) |
| `eval/a2ui/`                              | A2UI LLM 평가 시나리오, 프롬프트, 출력과 채점 결과. 패키지에 넣지 않습니다  | 직접 수정            |
| `AGENTS.md`                               | 이 저장소를 고치는 LLM이 읽는 안내 (`CLAUDE.md` 는 이 파일을 불러옵니다)    | 직접 수정            |

## 사용 환경

| 항목         | 버전                           |
| ------------ | ------------------------------ |
| Node.js      | 18 이상                        |
| Vue          | 3.5 이상                       |
| Tailwind CSS | 4.3 이상 (`@tailwindcss/vite`) |
| 브라우저     | 최신 Chrome / Edge / Safari    |

## 명령어

| 명령어                        | 용도                                                                |
| ----------------------------- | ------------------------------------------------------------------- |
| `npm run dev`                 | 토큰 빌드 후 A2UI 확인 화면 실행 (기본 `http://localhost:5173`)     |
| `npm run build:tokens`        | `tokens/*.json` → CSS · Tailwind 테마 · Figma JSON · 토큰 문서 생성 |
| `npm run check:tokens`        | 생성 파일이 원본과 일치하는지 검사 (파일 변경 없음)                 |
| `npm run build:figma`         | Figma 변수 등록용 데이터 생성 → `figma/variables.json`              |
| `npm run build:types`         | 컴포넌트 소스에서 TypeScript 선언 생성 → `types/index.d.ts`         |
| `npm run check:types`         | 선언 파일이 컴포넌트와 일치하는지 검사 (파일 변경 없음)             |
| `npm run build`               | 토큰 검사 후 카탈로그 정적 빌드 → `dist/`                           |
| `npm run docs:dev`            | 문서 사이트 개발 서버 실행                                          |
| `npm run docs:build`          | 문서 사이트 정적 빌드 → `docs/.vitepress/dist/`                     |
| `npm run docs:preview`        | 빌드한 문서 사이트 미리 보기                                        |
| `npm run format`              | Prettier 적용                                                       |
| `npm run build:a2ui`          | 에이전트용 카탈로그와 시스템 프롬프트 생성 → `a2ui/catalog/`        |
| `npm run check:a2ui`          | A2UI 카탈로그 최신 여부와 렌더러 코어 검사                          |
| `npm run eval:a2ui:generate`  | Claude API 로 A2UI 평가 시나리오 생성 (API 키 필요, 비용 발생)      |
| `npm run eval:a2ui -- <폴더>` | 생성한 A2UI 메시지 채점 → `report.md`                               |
| `npm test`                    | 컴포넌트 동작·접근성 테스트 (`tests/`)                              |
| `npm run test:watch`          | 파일을 고칠 때마다 테스트를 다시 실행                               |
| `npm run release:check`       | 태그 전 검사 (서식, 토큰, 타입, A2UI, 테스트, 설치될 파일 목록)     |

## 문서 사이트

`docs/` 의 Markdown 을 VitePress 로 묶은 사이트입니다. `npm run docs:dev` 로 띄웁니다.

- 사이트 화면(상단 메뉴, 사이드바, 목차, 홈)은 RND 토큰과 컴포넌트로 만들었습니다.
- 컴포넌트 메뉴는 `docs/components/list.md` 의 목록 표에서 자동으로 만들어집니다. 컴포넌트를 추가하면 그 표에 한 줄을 넣습니다.
- 컴포넌트 페이지의 라이브 예시는 `docs/.vitepress/theme/demos/<컴포넌트명>.vue` 이고, 문서에서 `<Demo name="AButton" />` 으로 넣습니다.
- 상단의 해·달 버튼으로 라이트·다크 테마를 전환합니다. 선택은 브라우저에 저장되고, 저장값이 없으면 시스템 설정을 따릅니다.
- 검색은 빌드 때 만드는 로컬 색인으로 브라우저 안에서 동작합니다(서버 불필요). 상단 검색 버튼, `⌘K` / `Ctrl+K`, `/` 로 엽니다.
- 색상·타이포·간격 페이지는 `tokens/*.json` 을 직접 읽어 그리므로 토큰을 고치면 함께 바뀝니다.
- 공개 주소와 배포 방법은 아래 [배포 > 문서 사이트](#문서-사이트-1)에 있습니다.
- 하위 경로로 빌드할 때는 `DOCS_BASE=/rnd-design-system/ npm run docs:build` 처럼 `DOCS_BASE` 를 줍니다. 주지 않으면 루트(`/`) 기준으로 빌드합니다.

## 테스트

`tests/` 에 Vitest 테스트가 있습니다. 브라우저 대신 jsdom 에서 컴포넌트를 띄우고, 접근성 규칙은 axe-core 로 검사합니다.

- `a11y-all.test.js`: 모든 컴포넌트를 문서 State 절과 같은 값(`docs/.vitepress/theme/playground/configs.js`)으로 띄워 접근성 규칙을 검사합니다. 컴포넌트를 추가하고 configs 에 넣으면 자동으로 검사 대상이 됩니다.
- `A<이름>.test.js`: 상태가 많은 컴포넌트(ASelect, ADialog, ATreeView, ADataTable)의 키보드 조작, 포커스 이동, 내보내는 값을 검사합니다.
- jsdom 은 화면을 그리지 않으므로 색 대비, 크기, 위치는 검사하지 못합니다. 이런 변경은 문서 사이트에서 눈으로 확인합니다.

## TypeScript 선언

`types/index.d.ts` 는 `scripts/build-types.mjs` 가 컴포넌트 소스를 읽어 만듭니다. 컴포넌트의 props, 이벤트, 슬롯, `defineExpose` 를 바꾸면 `npm run build:types` 를 실행합니다.

- props 의 이름, 타입, 필수 여부, validator 의 허용 값, 앞 주석은 자동으로 읽습니다.
- 배열 항목의 모양, 이벤트 전달 값, 슬롯 전달 값처럼 소스만으로 알 수 없는 타입은 `scripts/types/overrides.mjs` 에 적습니다. 여러 컴포넌트가 함께 쓰는 항목 타입(`RndOption`, `RndTreeNode` 등)은 `scripts/types/shared.d.ts` 에 둡니다.
- 전달 값 타입이 없는 이벤트가 있으면 생성 스크립트가 목록을 보여 주고 실패합니다.

## 배포

패키지 레지스트리에 올리지 않고 Git 태그로 배포합니다. 과제 프로젝트는 [mobigen/rnd-design-system](https://github.com/mobigen/rnd-design-system) 저장소의 태그를 지정해 설치합니다.

```bash
npm install github:mobigen/rnd-design-system#v0.3.0
```

설치할 때 npm 이 태그 시점의 코드를 받아 `package.json` 의 `files` 목록에 있는 파일만 설치합니다. 설치하는 쪽에서는 빌드하지 않으므로 생성 파일(`styles/tokens.css`, `styles/theme.css`, `types/index.d.ts`, `figma/tokens.json`)도 커밋해야 합니다.

1. `CHANGELOG.md` 의 `[Unreleased]` 내용을 새 버전 제목 아래로 옮깁니다.
2. `npm version <patch|minor> --no-git-tag-version` 으로 `package.json` 버전을 올립니다.
3. `npm run release:check` 를 실행합니다. 생성 파일이 원본과 다르거나, 타입 선언이 컴포넌트와 맞지 않거나, 테스트가 실패하면 멈춥니다.
4. 통과하면 커밋하고 `main` 에 병합합니다.
5. `main` 에서 버전과 같은 이름의 태그를 만들어 올립니다.

```bash
git tag -a v0.3.0 -m "v0.3.0"
git push origin v0.3.0
```

한 번 올린 태그는 옮기거나 지우지 않습니다. 이미 설치한 과제의 lock 파일이 그 태그의 커밋을 가리키기 때문입니다. 잘못 배포했으면 다음 패치 버전으로 고칩니다.

### 문서 사이트

문서 사이트는 GitHub Pages(<https://docs.iris.tools/rnd-design-system/>)에 있습니다. `main` 에 push 하면 `.github/workflows/docs.yml` 이 `release:check` 를 통과시킨 뒤 빌드해서 2 ~ 3분 안에 배포합니다. 검사가 실패하면 배포하지 않습니다. 저장소 Settings > Pages 의 Source 는 "GitHub Actions" 여야 합니다. 배포 결과는 저장소 Actions 탭의 Docs 에서 봅니다.

`package.json` 의 `private: true` 는 레지스트리에 실수로 올리는 것을 막는 설정이며 Git 태그 설치에는 영향이 없습니다.

## 문서

- [시작하기](docs/getting-started.md): 서비스에 설치하고 쓰는 방법
- [LLM 작업 안내](ai/README.md): 과제 프로젝트에서 LLM으로 화면을 만들 때 읽는 규칙과 컴포넌트 선택표
- [변경 이력](CHANGELOG.md): 버전별 변경 사항
- [토큰 레퍼런스](docs/tokens.md): 전체 토큰 값 (자동 생성)
- [컴포넌트](docs/components/README.md): 컴포넌트별 props · 사용 예
- [서비스 전환 메모](MIGRATION.md): 기존 `web` 저장소를 이 패키지로 전환할 때 달라지는 점. 전환이 끝나면 지웁니다
- [Figma 라이브러리 관리 메모](figma/README.md): Figma 파일 구성, 변수·컴포넌트 대응, 갱신 절차

## 현재 상태

- 토큰의 라이트 값은 서비스 저장소와 동일합니다. z-index 토큰 4개, Semantic 색상 2개(`color-border-emphasis`, `color-focus-ring-subtle`),
  다크 테마 값(`data-theme="dark"`)을 추가했습니다.
- 컴포넌트 36개 중 31개는 서비스 저장소에서 가져와 접근성(키보드 조작, ARIA, 포커스 관리)과 동작 버그를 고친 것이고,
  5개(`AAvatar`, `ALabel`, `ANavigationMenu`, `AProgress`, `ASlider`)는 이 패키지에서 새로 만든 것입니다.
  기본 상태의 모양은 서비스 버전과 동일합니다(카탈로그 44개 섹션의 위치·크기·색을 비교해 확인).
- primary 컬러는 600 단계를 `#233577` 로 확정했습니다. 나머지 단계는 이 색을 기준으로 계산했습니다.
- 확인 필요: 데이터 시각화 팔레트(원본 주석 "approximated")를 확정했는지.
- Figma 라이브러리는 변수·스타일 전체와 컴포넌트 원본 35종, 컴포넌트별 문서 프레임 36개까지 만들었습니다.
  Popover 를 제외한 모든 코드 컴포넌트에 대응하는 Figma 원본이 있습니다([figma/README.md](figma/README.md) 참고).
- 배포 방식: Git 태그. 최신 버전은 `v0.3.0` 입니다.
