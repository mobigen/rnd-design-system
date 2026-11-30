# Colors

색상은 Primitive 토큰과 Semantic 토큰 두 계층으로 나뉩니다. 화면과 컴포넌트에서는 Semantic 토큰만 씁니다.

사용 규칙은 [Token Guide](../tokens-guide.md)를, 전체 값은 [Token Reference](../tokens.md)를 참고하세요.

## Semantic

역할 기준 이름입니다. Primitive 토큰을 참조하므로 팔레트가 바뀌면 함께 바뀝니다.

```html
<div class="bg-bg-surface text-text-primary border border-border-default"></div>
```

<FoundationColors layer="semantic" />

## Primitive

Semantic 토큰이 참조하는 원본 값입니다. 직접 쓰지 않는 것이 원칙입니다.

<FoundationColors layer="primitive" />

## 데이터 시각화

차트의 범주 색 8개와 축·격자·증감 색입니다.

<FoundationColors layer="viz" />
