# Typography

글꼴은 Pretendard 이고, 크기는 11px 부터 28px 까지 9단계입니다. 단계마다 줄 높이와 기본 굵기가 정해져 있습니다.

## 스케일

Tailwind 유틸리티 `text-2xs` ~ `text-3xl` 로 씁니다. 크기와 줄 높이가 함께 적용됩니다.

```html
<h1 class="text-2xl font-semibold">제목</h1>
<p class="text-base text-text-secondary">본문</p>
```

<FoundationTypography />

## 굵기

토큰은 단계마다 기본 굵기 하나만 정의합니다. 컴포넌트는 같은 크기에 `font-medium`(500), `font-semibold`(600)를 더해 쓰기도 합니다.

| 용도 | 조합 |
|---|---|
| 본문 | `text-base` (400) |
| 버튼·라벨 | `text-base font-medium` |
| 카드·알림 제목 | `text-base font-semibold` |
| 보조 설명 | `text-sm text-text-tertiary` |
| 표 머리글·배지 | `text-xs` |
