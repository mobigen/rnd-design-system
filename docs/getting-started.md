# Installation

## 전제

- Vue 3.5 이상, Vite, Tailwind CSS v4(`@tailwindcss/vite`)를 쓰는 프로젝트
- 설치하는 PC 와 CI 에서 [mobigen/rnd-design-system](https://github.com/mobigen/rnd-design-system) 저장소를 읽을 수 있어야 합니다. 저장소를 클론할 수 있으면 됩니다.

## 1. 설치

패키지는 npm 레지스트리가 아니라 GitHub 저장소의 버전 태그로 설치합니다. 토큰이나 `.npmrc` 설정은 필요 없습니다.

```bash
npm install github:mobigen/rnd-design-system#v0.1.0
```

`package.json` 에는 아래처럼 기록되고, 설치 위치와 import 경로는 일반 npm 패키지와 같습니다(`node_modules/@mobigen/rnd-design-system`).

```json
"dependencies": {
  "@mobigen/rnd-design-system": "github:mobigen/rnd-design-system#v0.1.0"
}
```

설치할 수 있는 버전은 저장소의 [태그 목록](https://github.com/mobigen/rnd-design-system/tags)에서 확인합니다.

### CI 에서 설치할 때

CI 도 저장소를 읽을 수 있어야 합니다. CI 에 GitHub 접근 권한이 없으면 `npm ci` 가 인증 오류로 멈춥니다. 권한을 주는 방법은 CI 마다 다르므로 과제 환경에 맞게 설정합니다.

### 버전 올리기

`package.json` 의 태그를 새 버전으로 바꿔 다시 설치합니다.

```bash
npm install github:mobigen/rnd-design-system#v0.2.0
```

변경 내용은 `node_modules/@mobigen/rnd-design-system/CHANGELOG.md` 에서 확인합니다.
1.0.0 전에는 0.x.0 버전에서 사용하는 쪽 코드를 고쳐야 할 수 있으므로, 올리기 전에 **호환성** 항목을 확인합니다.

### GitHub 에 접속할 수 없는 환경

폐쇄망처럼 GitHub 에 접속할 수 없는 과제는 패키지 파일(`.tgz`)로 설치합니다. 접속할 수 있는 PC 에서 디자인 시스템 저장소를 해당 태그로 받은 뒤 `npm pack` 으로 파일을 만듭니다.

```bash
git clone --branch v0.1.0 --depth 1 https://github.com/mobigen/rnd-design-system.git
cd rnd-design-system && npm pack
```

만든 `mobigen-rnd-design-system-0.1.0.tgz` 를 과제 저장소의 `vendor/` 에 넣고 설치합니다.

```bash
npm install ./vendor/mobigen-rnd-design-system-0.1.0.tgz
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
