# Colors

색상은 Primitive 토큰과 Semantic 토큰 두 계층으로 나뉩니다. 화면과 컴포넌트에서는 Semantic 토큰만 씁니다.

사용 규칙은 [Token Guide](../tokens-guide.md)를, 전체 값은 [Token Reference](../tokens.md)를 참고하세요.

## Semantic

역할 기준 이름입니다. Primitive 토큰을 참조하므로 팔레트가 바뀌면 함께 바뀝니다.

화면에서는 Tailwind 유틸리티로 씁니다. 유틸리티 이름은 속성과 토큰 이름을 이어 붙인 것이라 `bg-bg-surface` 처럼 앞부분이 겹쳐 보입니다. 아래 표의 토큰 칸에는 토큰 이름을, 그 아래 작은 글자로 유틸리티 이름을 적었습니다.

```html
<div class="bg-bg-surface text-text-primary border border-border-default"></div>
```

밝은 테마와 다크 테마 값은 현재 테마와 관계없이 함께 보여 줍니다. 칸 안의 이름은 참조하는 Primitive 토큰입니다.

### Text

<FoundationSemanticColors group="text" />

### Background

<FoundationSemanticColors group="background" />

### Border

<FoundationSemanticColors group="border" />

### Icon

<FoundationSemanticColors group="icon" />

### Action

<FoundationSemanticColors group="action" />

### Link

<FoundationSemanticColors group="link" />

### Focus

<FoundationSemanticColors group="focus" />

### Status

<FoundationSemanticColors group="status" />

### Tone

배지와 태그에서 항목을 분류할 때 쓰는 색입니다. 상태(성공, 오류 등)를 나타낼 때는 Status 를 씁니다.

<FoundationSemanticColors group="tone" />

## Primitive

Semantic 토큰이 참조하는 원본 값입니다. 직접 쓰지 않는 것이 원칙입니다.

<FoundationColors layer="primitive" />

## 데이터 시각화

차트의 범주 색 8개와 축·격자·증감 색입니다.

<FoundationColors layer="viz" />
