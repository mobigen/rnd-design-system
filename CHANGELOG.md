# Changelog

버전 규칙은 [Semantic Versioning](https://semver.org/lang/ko/)을 따른다. 1.0.0 전에는 다음처럼 쓴다.

- 0.x.0: 컴포넌트 추가, props 이름 변경처럼 사용하는 쪽 코드를 고쳐야 할 수 있는 변경
- 0.x.y: 버그 수정, 토큰 값 조정, 문서 수정

변경 사항은 위에서부터 최신순으로 적는다. 사용하는 쪽 코드를 고쳐야 하는 항목은 **호환성** 으로 표시한다.

## [Unreleased]

## [0.2.0] - 2026-12-02

### 추가

- `AInput`: `clearable` prop. 값이 있을 때 지우기 버튼을 보여 주고, 누르면 값을 비운 뒤 `clear` 이벤트를 보낸다. 버튼 이름은 `clearLabel`로 바꾼다.

### 변경

- `ABreadcrumb`: 링크 항목에 마우스를 올리면 밑줄을 표시한다.
- 기본 자간 토큰 `font-letter-spacing`(-0.1px)을 추가하고 페이지 전체에 적용한다. 코드 글자(`code`, `pre` 등)는 제외한다.
- 데이터 시각화 범주 색 8개(`color-viz-1`~`8`)를 채도가 높은 색으로 바꾼다. 5번은 rose 에서 pink 로, 8번은 cyan 에서 sky 로 바뀐다.
- **호환성** Primitive 색 `color-info-*`의 이름을 색상명에 맞춰 `color-cyan-*`으로 바꾼다. 값은 같고, 역할 토큰 `color-status-info-*`는 그대로다. `--color-info-*`를 직접 쓴 곳은 `--color-cyan-*`으로 고친다.

## [0.1.0] - 2026-11-30

첫 배포 버전.

### 추가

- 디자인 토큰 14개 파일과 CSS 변수, Tailwind v4 테마, 다크 테마(`data-theme="dark"`)
- Vue 3 컴포넌트 48개
- TypeScript 선언 파일(`types/index.d.ts`). 컴포넌트 48개의 props, 이벤트, 슬롯, ref 메서드 타입과 공통 항목 타입(`RndOption`, `RndTreeNode` 등)
- 스타일 진입점 `@mobigen/rnd-design-system/styles/index.css` (테마, 토큰, Pretendard 폰트, 기본 리셋)
- Figma 변수 등록용 토큰 데이터 `figma/tokens.json`
