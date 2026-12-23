# Layout

화면은 PC 전용이고, 앱 틀과 본문 여백, 12열 그리드를 토큰으로 맞춥니다.

## 그리드 구성

본문은 여백, 열, 열 사이 세 가지로 나뉩니다.

<FoundationLayout kind="anatomy" />

```html
<div class="grid grid-cols-12 gap-(--layout-gutter)">
  <section class="col-span-8">본문</section>
  <aside class="col-span-4">보조 영역</aside>
</div>
```

## 앱 틀

<FoundationLayout kind="shell" />

| 토큰 | 값 | 유틸리티 |
| --- | --- | --- |
| `nav-sidebar-width` | 240px | `w-(--nav-sidebar-width)` |
| 위쪽 막대 높이 | 64px | `h-16` |
| `layout-margin` | 40px | `px-(--layout-margin)`. 본문과 위쪽 막대의 좌우 여백 |
| `content-max-width-form` | 720px | `max-w-(--content-max-width-form)` |

틀은 [사이드바형](../patterns/layout-sidebar.md)과 [상단 메뉴형](../patterns/layout-topnav.md) 예시를 그대로 씁니다.

## 화면 폭

| 토큰 | 값 | 뜻 |
| --- | --- | --- |
| `bp-min` | 1280px | 지원하는 최소 폭. 더 좁으면 가로 스크롤 |
| `bp-lg` | 1440px | 설계 기준 폭 |
| `bp-xl` | 1920px | 넓은 모니터. 본문은 늘어나고 폼은 720px 을 넘지 않음 |

모바일, 태블릿용 반응형 규칙은 두지 않습니다. 앱 가장 바깥에 `min-w-(--bp-min)` 을 줍니다.

## 자주 쓰는 나눔

<FoundationLayout kind="grid" />

같은 폭으로만 나눌 때는 `grid-cols-3` 처럼 열 수를 바로 써도 됩니다.

## 사용 기준

<FoundationLayout kind="dodont" />
