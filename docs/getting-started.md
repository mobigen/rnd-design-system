# Installation

## 전제

- Vue 3.5 이상, Vite, Tailwind CSS v4(`@tailwindcss/vite`)를 쓰는 프로젝트

## 1. 설치

패키지는 GitHub Packages(`mobigen` 조직)에 있습니다. GitHub Packages 는 비공개 패키지가 아니어도 설치할 때 인증이 필요하므로, 처음 한 번 레지스트리 주소와 토큰을 설정합니다.

### 레지스트리 설정

프로젝트 루트의 `.npmrc` 에 아래 두 줄을 넣습니다.

```ini
@mobigen:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

토큰 값은 파일에 적지 않고 환경 변수 `NPM_TOKEN` 으로 넘깁니다. 그래서 이 `.npmrc` 는 저장소에 커밋해도 됩니다.

| 실행 위치      | 토큰                                                                                                                                                                        |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 개발자 PC      | GitHub Personal access token (classic, `read:packages` 권한). `mobigen` 조직이 SSO 를 쓰면 토큰에 SSO 승인도 해야 합니다. 셸 설정 파일에 `export NPM_TOKEN=...` 으로 둡니다 |
| GitHub Actions | 워크플로가 발급하는 `GITHUB_TOKEN` 을 씁니다. 아래 예시처럼 넘기고, 패키지 설정(Manage Actions access)에 과제 저장소를 추가해야 합니다                                      |

```yaml
permissions:
  contents: read
  packages: read
steps:
  - run: npm ci
    env:
      NPM_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### 패키지 설치

```bash
npm install @mobigen/rnd-design-system
```

### 버전 올리기

변경 내용은 패키지에 들어 있는 `node_modules/@mobigen/rnd-design-system/CHANGELOG.md` 에서 확인합니다.
1.0.0 전에는 0.x.0 버전에서 사용하는 쪽 코드를 고쳐야 할 수 있으므로, 올리기 전에 **호환성** 항목을 확인합니다.

```bash
npm install @mobigen/rnd-design-system@latest
```

## 2. 스타일 불러오기

프로젝트의 CSS 진입점에서 Tailwind 다음에 불러옵니다.

```css
@import 'tailwindcss';
@import '@mobigen/rnd-design-system/styles/index.css';
```

## 3. 컴포넌트 쓰기

```vue
<script setup>
import { AButton, AInput } from '@mobigen/rnd-design-system'
</script>

<template>
  <AInput v-model="keyword" placeholder="검색어" />
  <AButton variant="primary" @click="search">검색</AButton>
</template>
```

컴포넌트별 props 는 [컴포넌트 문서](components/README.md)를 참고하세요.

### TypeScript

타입 선언이 패키지에 들어 있어 별도 설치가 필요 없습니다. `<script setup lang="ts">` 에서 props, 이벤트, 슬롯 값이 검사되고 자동 완성됩니다.
템플릿까지 검사하려면 `vue-tsc` 와 에디터의 Vue 확장(Vue - Official)을 씁니다.

목록형 props 에 넘기는 항목 타입도 함께 내보냅니다.

```ts
import { ATreeView, type RndTreeNode, type RndOption } from '@mobigen/rnd-design-system'

const items: RndTreeNode[] = [{ id: 'env', label: '환경', children: [{ id: 'air', label: '대기질' }] }]
```

ref 로 부르는 메서드는 `InstanceType` 으로 타입을 얻습니다.

```ts
const input = ref<InstanceType<typeof AInput> | null>(null)
input.value?.focus()
```

타입 선언은 패키지 진입점(`@mobigen/rnd-design-system`)에만 있습니다. `.vue` 파일 경로로 직접 import 하면 타입이 잡히지 않습니다.

## 4. 화면에서 토큰 쓰기

화면 코드에서도 색·간격·크기는 토큰을 통해서만 지정합니다.

```html
<!-- 권장: 토큰과 연결된 유틸리티 -->
<div class="bg-bg-surface text-text-primary border border-border-default rounded-md p-4"></div>

<!-- 지양: 임의 값 -->
<div class="bg-[#ffffff] text-[13px] h-[30px]"></div>
```

필요한 값이 토큰에 없으면 임의 값을 쓰기 전에 [토큰 추가 절차](tokens-guide.md#토큰-추가변경-절차)를 따르세요.

## 다크 테마

`<html>` 에 `data-theme="dark"` 를 붙이면 다크 테마로 바뀝니다. 자세한 내용은 [Token Guide](tokens-guide.md#다크-테마)를 참고하세요.

```js
document.documentElement.setAttribute('data-theme', 'dark')
```

## 밀도 전환

테이블 등 밀도 토큰을 쓰는 영역은 상위 요소의 `data-density` 속성으로 전환합니다.

```html
<div data-density="compact">...</div>
```

값은 `compact`, `comfortable`(기본), `spacious` 입니다.
