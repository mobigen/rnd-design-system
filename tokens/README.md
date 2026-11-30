# tokens

디자인 토큰 원본입니다. 값은 이 폴더의 JSON만 고치고 `npm run build:tokens` 로 생성 파일을 다시 만듭니다.

## 생성 파일

| 파일 | 용도 |
|---|---|
| `styles/tokens.css` | CSS 변수 |
| `styles/theme.css` | Tailwind 유틸리티 연결 |
| `figma/tokens.json` | Figma 변수 등록용 데이터 |
| `docs/tokens.md` | Token Reference 문서 |

`npm run build` 는 생성 파일이 JSON과 다르면 실패합니다.

## JSON 형식

```json
{
  "tokens": {
    "color-slate-200": { "value": "#dbdee2", "group": "Primitive / Neutral" },
    "color-border-default": { "value": "{color-slate-200}", "group": "Semantic / borders" }
  },
  "variants": [{ "selector": "[data-density='compact']", "tokens": { "...": { "value": "..." } } }]
}
```

| 필드 | 설명 |
|---|---|
| 키 | 토큰 이름. CSS 변수 `--이름` 이 됩니다. 소문자, 숫자, 하이픈만 씁니다 |
| `value` | 값. 다른 토큰을 참조할 때는 값 전체를 `{토큰이름}` 으로 씁니다 |
| `group` | 선택. 생성 CSS의 구분 주석과 문서 비고에 표시됩니다 |
| `comment` | 선택. 토큰 메모 |
| `variants` | 선택. 조건(`selector` 또는 `media`)에 따라 토큰을 재정의합니다. 다크 테마는 `colors.json` 의 `[data-theme='dark']` 에 있습니다 |

## 기타

- 유틸리티 이름을 따로 붙여야 하는 토큰은 `_tailwind.json` 의 `aliases` 에 추가합니다.
- 새 JSON 파일을 만들면 `scripts/build-tokens.mjs` 의 `FILES` 목록에 등록합니다.
