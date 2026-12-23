title: 로그인
summary: 빛이 번진 둥근 주 색 패널과 오른쪽 입력 영역으로 나눈 로그인 화면

## 쓰는 경우
- 내부 업무 시스템의 첫 화면
- 아이디와 비밀번호로 로그인하는 화면. 기관 통합 로그인(SSO)만 쓰면 입력 대신 이동 버튼 하나를 둔다

## 화면 구성
1. 바깥: `flex min-h-screen p-3 bg-bg-surface` (브랜드 면을 화면 가장자리에서 띄운다)
2. 브랜드 면: `aside relative w-1/2 p-12 overflow-hidden rounded-xl bg-action-primary`. 위에 서비스 표시(흰 Lucide 아이콘 22 와 이름 `text-md font-semibold text-text-inverse`), 아래쪽에 기관 이름 알약(`rounded-full bg-bg-surface/20 px-3 py-1.5 text-sm text-text-inverse backdrop-blur-sm`), 하는 일 한 문장(`text-3xl font-bold text-text-inverse`), 보조 설명(`text-base text-nav-text-active`), 마감 카드 3개
3. 브랜드 면 장식: `aria-hidden` 인 `absolute inset-0` 층에 `rounded-full blur-3xl` 빛 네 개. 위쪽은 밝게(`bg-cover-blue-from opacity-90`, `bg-tone-blue-bg opacity-40`), 아래 양 끝은 어둡게(`bg-nav-bg opacity-80`, `bg-nav-bg-active opacity-60`). 흰 글자가 놓이는 아래쪽이 어두워야 읽힌다. 글자 요소에는 `relative` 를 준다
4. 마감 카드: `ul grid grid-cols-3 gap-3` 에 `li min-h-32 p-4 rounded-xl` 3개. 가장 급한 첫 카드만 흰 면(`bg-bg-surface shadow-elevation-2`, 기한 알약 `bg-status-danger-bg text-status-danger-text`), 나머지는 반투명(`bg-bg-surface/15 border border-bg-surface/25 backdrop-blur-sm`, 글자 `text-text-inverse`)
5. 입력 영역: `main flex-1` 가운데 정렬, 안에 `<form novalidate @submit.prevent>` 를 `w-full max-w-sm`
6. 폼 안: 제목 `h1 text-2xl font-bold` 와 안내 한 줄, 실패 안내 `AAlert`, 아이디, 비밀번호, 로그인 유지와 비밀번호 찾기, 로그인 버튼
7. 폼 아래: 계정 문의 안내 `text-sm text-text-secondary`

## 규칙
- 브랜드 색은 왼쪽 면에만 쓴다. 입력 영역은 카드 없이 흰 바탕이다.
- 왼쪽 면을 단색과 문장 한 줄로 두지 않는다. 빛 번짐 장식 층과 서비스가 하는 일을 보여 주는 카드로 채운다. 색은 모두 Semantic 토큰이고 사진이나 임의 색을 쓰지 않는다. 짙은 남색만 깐 면은 무거워 보여 쓰지 않는다.
- 카드에 순서 번호를 붙이지 않는다. 단계가 아니라 예시 항목이다. 흰 카드로 앞세우는 것은 가장 급한 하나다.
- 입력은 `AInput variant="filled"` 로 둔다. 흰 입력 영역에서 칸이 드러난다.
- 마감 카드는 로그인 전 화면이라 실제 데이터를 넣지 않는다. 서비스가 무엇을 보여 주는지 알 수 있는 예시 문구를 쓴다.
- 아이디 입력에 `autocomplete="username"`, 비밀번호에 `type="password"` 와 `autocomplete="current-password"` 를 준다. 비밀번호 관리자가 동작하게 하기 위해서다.
- 로그인 실패는 폼 맨 위 `AAlert variant="danger"` 로 알린다. 아이디가 없는지 비밀번호가 틀렸는지 나누어 알리지 않는다.
- 실패하면 비밀번호 칸만 비운다. 아이디는 남긴다.
- 빈 칸 검사는 제출할 때 하고 각 입력의 `error` 로 보인다.
- 로그인 버튼은 `type="submit"`, `class="w-full"`, 처리 중 `loading` 이다.
- 비밀번호 찾기 링크는 `text-link`, 포커스 표시(`focus-visible:outline-focus-ring`)를 준다.
- 비밀번호, 토큰 값을 콘솔이나 화면에 남기지 않는다. 예시 계정과 비밀번호를 코드에 적지 않는다.

## 흔한 실수
- 비밀번호 입력에 `type="password"` 를 빠뜨린다.
- 실패 원인을 "존재하지 않는 아이디입니다" 처럼 구분해서 보여 준다.
- 브랜드 면에 사진이나 임의 색 그라데이션(`from-[#...]`)을 깐다 → `bg-action-primary` 면과 토큰 색 빛 번짐 층이다.
- 장식 층에 `aria-hidden` 을 빠뜨리거나, 글자에 `relative` 를 빠뜨려 장식 밑에 깔린다.
- 입력 영역을 다시 카드로 감싼다.
