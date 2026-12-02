# Typography

글자는 화면의 정보 위계를 가장 먼저 드러냅니다. 글꼴, 크기, 줄 높이, 굵기를 토큰으로 정해 과제마다 같은 읽기 경험을 만듭니다.

<FoundationTypography kind="hero" />

## 서체

<FoundationTypography kind="typeface" />

**1. Pretendard**

- 한글, 영문, 숫자에 모두 Pretendard 를 씁니다. 제목부터 본문까지 한 서체로 통일합니다.
- 디자인 시스템 스타일(`styles/index.css`)에 400, 500, 600, 700 굵기의 웹폰트가 들어 있어 따로 설치하지 않습니다.
- 폰트를 불러오기 전에는 시스템 서체(`-apple-system`, `BlinkMacSystemFont`, `sans-serif`)로 표시합니다.

**2. Monospace**

- 코드와 토큰 이름처럼 글자 폭이 같아야 하는 텍스트에 씁니다.
- 별도 웹폰트 없이 운영체제의 고정폭 서체(`ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`)를 씁니다.

## 토큰

타이포그래피 토큰은 `text-단계-속성` 으로 이름을 붙입니다. 단계는 크기 위계이고, 속성은 크기(`size`), 줄 높이(`line`), 기본 굵기(`weight`) 세 가지입니다.

<FoundationTypography kind="anatomy" />

- **3xl, 2xl**: 페이지 제목
- **xl, lg, md**: 섹션 제목, 카드와 다이얼로그 제목
- **base, sm**: 본문, 버튼과 입력창, 보조 설명
- **xs, 2xs**: 표 머리글, 배지, 캡션

화면에서는 Tailwind 유틸리티 `text-2xs` ~ `text-3xl` 로 씁니다. 크기와 줄 높이가 함께 적용됩니다.

```html
<h1 class="text-2xl font-semibold">제목</h1>
<p class="text-base text-text-secondary">본문</p>
```

<FoundationTypography kind="scale" />

## 자간

자간은 모든 단계에 `-0.1px` 을 씁니다. 디자인 시스템 스타일이 페이지 전체에 적용하므로 화면 코드에서 따로 지정하지 않습니다. 코드처럼 고정폭 서체로 쓰는 글자는 자간을 바꾸지 않습니다.

| 토큰                    | 값       |
| ----------------------- | -------- |
| `--font-letter-spacing` | `-0.1px` |

## 굵기

토큰은 단계마다 기본 굵기 하나만 정의합니다. 같은 크기에서 강조가 필요하면 굵기 유틸리티를 더합니다.

<FoundationTypography kind="weight" />

| 용도           | 조합                         |
| -------------- | ---------------------------- |
| 본문           | `text-base` (400)            |
| 버튼·라벨      | `text-base font-medium`      |
| 카드·알림 제목 | `text-base font-semibold`    |
| 보조 설명      | `text-sm text-text-tertiary` |
| 표 머리글·배지 | `text-xs`                    |

## 사용 예

<FoundationTypography kind="usage" />
