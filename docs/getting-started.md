# Installation

Vue 3.5 이상, Vite, Tailwind CSS v4(`@tailwindcss/vite`) 프로젝트에서 씁니다.

<div class="steps">

### 설치

GitHub 저장소의 버전 태그로 설치합니다. 저장소를 읽을 권한만 있으면 되고 토큰이나 `.npmrc` 는 필요 없습니다.

```bash
npm install github:mobigen/rnd-design-system#v0.3.0
```

### 스타일 불러오기

CSS 진입점에서 Tailwind 다음에 불러옵니다.

```css
@import 'tailwindcss';
@import '@mobigen/rnd-design-system/styles/index.css';
```

### 컴포넌트 쓰기

```vue
<script setup>
import { AButton, AInput } from '@mobigen/rnd-design-system'
</script>

<template>
  <AInput v-model="keyword" placeholder="검색어" />
  <AButton variant="primary" @click="search">검색</AButton>
</template>
```

</div>

## 토큰 쓰기

색, 간격, 크기는 Semantic 토큰 유틸리티로만 지정합니다. 이 유틸리티로 지정한 곳은 다크 테마에서도 함께 바뀝니다.

```html
<!-- 권장 -->
<div class="bg-bg-surface text-text-primary border border-border-default rounded-md p-4"></div>

<!-- 쓰지 않음: 임의 값, Primitive -->
<div class="bg-[#ffffff] text-[13px] bg-slate-100"></div>
```

| 토큰 | 유틸리티 예 |
| --- | --- |
| `color-*` | `bg-action-primary`, `text-text-secondary`, `border-border-default` |
| `text-<단계>-size` | `text-sm`, `text-2xl` |
| `control-height-*`, `icon-size-*` | `h-control-md`, `w-icon-md` |
| `space-*`, `radius-*`, `elevation-*` | `p-4`, `gap-2`, `rounded-md`, `shadow-elevation-2` |
| 유틸리티가 없는 토큰 | `duration-(--duration-fast)`, `z-(--z-modal)` |

전체 값은 [Token Reference](tokens.md)에 있습니다.

## 화면 설정

| 설정 | 방법 |
| --- | --- |
| 다크 테마 | `<html data-theme="dark">` |
| 밀도 | 상위 요소에 `data-density="compact"`. 값은 `compact`, `comfortable`(기본), `spacious` |

<details class="code-fold">
<summary>버전 올리기, CI, 폐쇄망</summary>

**버전 올리기**: 태그를 바꿔 다시 설치합니다. 1.0.0 전에는 사용하는 쪽 코드를 고쳐야 할 수 있으니 `CHANGELOG.md` 의 **호환성** 항목을 먼저 봅니다. 버전은 [태그 목록](https://github.com/mobigen/rnd-design-system/tags)에 있습니다.

```bash
npm install github:mobigen/rnd-design-system#v0.3.0
```

**CI**: CI 에도 저장소를 읽을 권한이 있어야 합니다. 없으면 `npm ci` 가 인증 오류로 멈춥니다.

**GitHub 에 접속할 수 없는 환경**: 접속되는 PC 에서 `.tgz` 를 만들어 과제 저장소의 `vendor/` 에 넣고 설치합니다.

```bash
git clone --branch v0.3.0 --depth 1 https://github.com/mobigen/rnd-design-system.git
cd rnd-design-system && npm pack
# 과제 저장소에서
npm install ./vendor/mobigen-rnd-design-system-0.3.0.tgz
```

</details>

<details class="code-fold">
<summary>TypeScript</summary>

타입 선언이 패키지에 들어 있습니다. 목록형 props 의 항목 타입도 함께 내보냅니다.

```ts
import { ATreeView, AInput, type RndTreeNode } from '@mobigen/rnd-design-system'

const items: RndTreeNode[] = [{ id: 'env', label: '환경', children: [{ id: 'air', label: '대기질' }] }]
const input = ref<InstanceType<typeof AInput> | null>(null)
```

`.vue` 파일 경로로 직접 import 하면 타입이 잡히지 않습니다. 패키지 진입점에서 가져옵니다.

</details>
