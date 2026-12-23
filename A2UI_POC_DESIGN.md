# A2UI 접목 PoC 설계 초안

- 작성일: 2026-12-20
- 상태: 4단계 완료 (17~20절). PoC 범위의 단계를 모두 마쳤다
- 대상: `@mobigen/rnd-design-system` v0.2.0

---

## 1. 목적

에이전트(LLM)가 A2UI 메시지로 화면을 기술하면, 이 디자인 시스템의 `A*` 컴포넌트로 그려지는 **Vue 3 렌더러**를 만들 수 있는지 검증한다.

PoC로 확인할 것은 세 가지다.

1. A2UI v1.0 메시지를 받아 `A*` 컴포넌트 트리로 렌더링할 수 있는가
2. 입력값 양방향 바인딩과 사용자 액션 전송이 스펙대로 동작하는가
3. 디자인 시스템 타입(`types/index.d.ts`)에서 A2UI 카탈로그를 자동 생성하고, LLM이 그 카탈로그로 쓸 만한 화면을 만드는가

## 2. 전제

| 항목 | 내용 |
|---|---|
| 대상 스펙 | **A2UI v1.0** (`specification/versions.json` 기준 `current`. v0.9.1은 `previous`, v0.8은 `deprecated`) |
| 렌더러 프레임워크 | Vue 3.5 이상 (디자인 시스템 peerDependency와 같음) |
| 스타일 | 디자인 시스템 토큰만 사용한다. 에이전트는 스타일을 지정할 수 없다 |
| 라이선스 | A2UI 저장소와 `@a2ui/web_core` 모두 Apache-2.0 |
| 범위 밖 | 실제 서비스 에이전트 연동, A2A·MCP 전송 확장, 오버레이 컴포넌트, 모바일 렌더러 |

## 3. 조사 결과 요약

### 3.1 공식 구현 현황

| 구분 | 내용 |
|---|---|
| 공식 렌더러 | React(`@a2ui/react`), Lit(`@a2ui/lit`), Angular(`@a2ui/angular`), Flutter, SwiftUI, Jetpack Compose |
| 공식 Vue 렌더러 | **없음** (`typescript/renderers` 아래에 vue 디렉터리 없음) |
| 공유 코어 | **`@a2ui/web_core`** (v0.18.0, TypeScript, ESM). 공식 설명상 framework-agnostic이며 React·Lit·Angular 렌더러의 기반 |
| 커뮤니티 Vue 렌더러 | `a2ui-vue` (v0.8·v0.9.x 지원), `@agnosticui/a2ui-vue` (v1.0 지원, 컴포넌트 25개). 둘 다 공식 SDK가 아님 |

### 3.2 `@a2ui/web_core`가 제공하는 것

| 기능 | API | 진입점 |
|---|---|---|
| 메시지 검증·적용 | `MessageProcessor` (카탈로그 목록, `outboundListener` 옵션) | `./processing` |
| surface 상태 | `SurfaceGroupModel`, `SurfaceModel` | `./state` |
| 반응형 데이터 모델 | `DataModel`, `DataContext` (바인딩·함수 평가) | `./state`, `./reactivity` |
| 카탈로그 | `Catalog.fromJson`, `toJson`, `validationSchema`, `derive` | `./catalog` |
| 버전별 스키마 | v0.8 / v0.9 / v1.0 | `./v1_0` 등 |
| 프레임워크용 진입점 | "Lit-free entry point for framework renderers" | `./universal/host` |

**주의:** dependencies에 `lit`, `@preact/signals-core`, `zod`가 들어 있다. Vue에서 쓸 때 번들 크기와 시그널 연동 방식은 **확인 필요**다.

### 3.3 v1.0 메시지 요약

| 방향 | 메시지 |
|---|---|
| 에이전트 → 렌더러 | `createSurface`, `updateComponents`, `updateDataModel`, `deleteSurface`, `callRendererFunction`, `agentFunctionResponse` |
| 렌더러 → 에이전트 | `action`, `error`, `callAgentFunction`, `rendererFunctionResponse` |

구조와 규칙은 다음과 같다.
- **컴포넌트 트리:** 평면 배열(`components[]`)이고, `id`로 서로 참조한다. 루트 id는 `root`다. 자식은 `child`(하나) 또는 `children`(배열, 또는 `{componentId, path}` 템플릿)으로 지정한다.
- **바인딩:** `{"@path": "/form/name"}` 형태이고 JSON Pointer를 쓴다. 템플릿 안에서는 상대 경로를 쓴다.
- **양방향 입력:** 입력하면 즉시 로컬 데이터 모델에 반영된다. 네트워크 전송은 `action` 시점에만 일어난다.
- **검증:** `@checks`(`CheckRule`)로 지정하고, 실패하면 Button이 비활성화된다.
- **기본 카탈로그 18종:** Text, Image, Icon, Video, AudioPlayer, Row, Column, List, Card, Tabs, Divider, Modal, Button, CheckBox, TextField, DateTimeInput, ChoicePicker, Slider

## 4. 접근 방식 비교

| 안 | 내용 | 장점 | 단점 |
|---|---|---|---|
| **A. web_core + 자체 Vue 바인딩 (추천)** | 메시지 처리·상태·검증은 `@a2ui/web_core`가 맡고, Vue 쪽은 컴포넌트 매핑과 바인딩만 만든다 | 스펙 변경을 공식 코어가 흡수한다. 직접 짜는 코드가 가장 적다 | web_core의 Vue 호환성이 검증되지 않았다 |
| B. 커뮤니티 Vue 렌더러 포크 | `@agnosticui/a2ui-vue`를 기반으로 컴포넌트만 `A*`로 교체한다 | 빠르게 시작할 수 있다 | 외부 유지보수에 의존한다. 자체 컴포넌트 체계와 구조가 다를 수 있다 |
| C. 전부 자체 구현 | 파서·상태·검증까지 직접 만든다 | 의존성이 없고 완전히 통제할 수 있다 | 작업량이 가장 크다. 스펙 변경을 직접 따라가야 한다 |

**결정안:** A로 진행한다. 0단계 스파이크에서 web_core를 Vue에서 쓸 수 없다고 판단되면 C로 전환하고, 이때 B의 구현을 참고 자료로 쓴다.

### 4.1 렌더러 프레임워크: React가 아니라 Vue로 하는 이유

공식 React 렌더러(`@a2ui/react`)가 있지만, 렌더러는 Vue 3로 만든다.

| 근거 | 내용 |
|---|---|
| 렌더러는 디자인 시스템과 같은 프레임워크여야 한다 | 렌더러는 `A*` 컴포넌트를 실제로 그린다. 48개 컴포넌트가 모두 Vue 3 SFC이므로, React 렌더러를 쓰면 컴포넌트를 다시 만들거나 Vue 컴포넌트를 React 안에 끼워 넣어야 한다 |
| 사용하는 앱도 Vue다 | 첫 과제 프런트엔드(`web` 저장소)에서 분리한 패키지이고, peerDependency가 Vue 3.5다 |
| 공식 렌더러의 이점은 대부분 코어에 있다 | 메시지 파싱, 상태, 데이터 모델, 검증은 `@a2ui/web_core`가 맡는다. React 렌더러도 그 위에 얹힌 구조다 |
| v1.0 Vue 사례가 있다 | `@agnosticui/a2ui-vue`가 v1.0을 지원한다. 막히면 참고할 수 있다 |

**감수할 것과 대응**

| 항목 | 대응 |
|---|---|
| Vue 바인딩 층은 공식 지원이 없어 직접 유지보수한다 | 직접 만드는 범위를 컴포넌트 매핑과 바인딩으로 한정한다 |
| web_core의 `lit`, `@preact/signals-core` 의존 | 0단계 스파이크에서 Vue 연동과 번들 크기를 확인한다 |
| 에이전트 채팅 UI 도구(CopilotKit 등)가 React 중심이다(확인 필요) | 채팅 UI와 렌더러를 분리하고, 전송 프로토콜(AG-UI, SSE)로 연결한다 |

**React를 다시 검토하는 조건**

- 과제 프런트엔드를 React로 바꾸기로 결정한 경우
- React 전용 에이전트 UI 도구를 반드시 써야 하는 경우
- 스파이크에서 web_core를 Vue에서 쓸 수 없고, 직접 구현할 여력도 없는 경우

프레임워크 판단은 0단계 스파이크 결과를 보고 확정한다.

## 5. 아키텍처

```
┌──────────── 에이전트 (PoC: 목 에이전트 / JSONL 재생) ────────────┐
│  createSurface · updateComponents · updateDataModel ...         │
└───────────────────────────────┬──────────────────────────────────┘
                                │ 전송 (PoC: 메모리 / fetch+SSE)
┌───────────────────────────────▼──────────────────────────────────┐
│ a2ui/core  (프레임워크 중립)                                       │
│  - transport 어댑터 (JSONL 파싱, 송신 큐)                          │
│  - @a2ui/web_core MessageProcessor · SurfaceModel · DataModel     │
│  - rnd 카탈로그 로드 및 검증                                       │
├───────────────────────────────────────────────────────────────────┤
│ a2ui/vue   (Vue 3 바인딩)                                          │
│  - <A2uiSurface surface-id>  : 루트 렌더링                         │
│  - registry  : 컴포넌트 타입 → A* 컴포넌트 + props 변환             │
│  - useBinding: @path ↔ modelValue / update:modelValue             │
│  - useAction : 클릭 → context 해석 → action 송신                   │
│  - primitives: Row · Column · Text · Divider (토큰 기반, 신규)      │
└───────────────────────────────┬──────────────────────────────────┘
                                │
                    @mobigen/rnd-design-system  A* 컴포넌트
```

### 5.1 처리 흐름

1. 렌더러가 `a2uiRendererCapabilities.supportedCatalogIds`로 rnd 카탈로그 ID를 알린다.
2. 에이전트가 `createSurface`(catalogId, dataModel, components)를 보낸다.
3. core가 스키마를 검증하고 SurfaceModel을 만든다. 실패하면 `error`(`VALIDATION_FAILED` 등)를 송신한다.
4. Vue 바인딩이 `root`부터 재귀적으로 렌더링한다. 아직 오지 않은 자식 id는 `ASkeleton`으로 표시한다.
5. 사용자가 입력하면 `useBinding`이 DataModel의 해당 경로를 갱신한다. 같은 경로를 쓰는 다른 컴포넌트도 즉시 갱신된다.
6. 버튼을 누르면 `@checks`를 통과했는지 확인한다. 통과했으면 `context`를 해석해 `action`을 송신한다.
7. 에이전트가 `updateDataModel` / `updateComponents`로 화면을 갱신한다.

## 6. rnd 카탈로그 설계

### 6.1 원칙

- **카탈로그 ID:** `https://<배포 도메인>/a2ui/rnd/v1/catalog.json` (도메인은 결정 필요). 조회 가능할 필요는 없다.
- **이름:** 컴포넌트 타입명은 `A` 접두사를 뺀 이름(`Button`, `Card`)으로 한다. 기본 카탈로그와 이름이 겹치는 것은 의미도 맞춘다.
- **props:** 디자인 시스템 props를 그대로 노출한다. 단, 다음은 노출하지 않는다.
  - 스타일·레이아웃 미세 조정용: `width`, `id`
  - 렌더러가 대신 처리하는 것: `type`, `ariaLabel` 자동 보정
- **에이전트 안내:** `instructions` 필드에는 `ai/rules.md`와 `ai/choosing.md`를 요약해 넣는다.
- **자동 생성:** 카탈로그는 `scripts/build-a2ui-catalog.mjs`가 `types/index.d.ts`와 허용 목록·보강 파일(`a2ui/catalog/overrides.mjs`)을 읽어 만든다. 기존 `build:types`의 `overrides.mjs` 방식을 따른다.

### 6.2 PoC 컴포넌트 매핑 (13종)

| A2UI 타입 | 구현 | 바인딩 / 자식 | 비고 |
|---|---|---|---|
| `Column`, `Row` | **신규 primitive** | `children` | `gap`은 spacing 토큰 이름만 허용한다 |
| `Text` | **신규 primitive** | `text`(Dynamic) | `variant`는 typography 토큰(`heading`, `body`, `caption` 등)만 허용한다 |
| `Divider` | **신규 primitive** | 없음 | border 토큰 사용 |
| `Card` | `ACard` | `child` → default 슬롯 | `title`, `description`, `elevation` |
| `Button` | `AButton` | `child`(Text) → default 슬롯, `action` | `variant`, `size`, `loading`(Dynamic) |
| `TextField` | `AInput` / `ATextarea` | `value` ↔ `modelValue` | `multiline: true`이면 `ATextarea` |
| `CheckBox` | `ACheckbox` | `value` ↔ `modelValue` | 라벨은 default 슬롯 |
| `Switch` | `ASwitch` | `value` ↔ `modelValue` | 기본 카탈로그에 없는 rnd 전용 |
| `ChoicePicker` | `ARadioGroup` / `ASelect` | `value` ↔ `modelValue`, `options` | 선택지 5개 이하면 RadioGroup (`ai/choosing.md` 기준) |
| `Alert` | `AAlert` | 없음 | rnd 전용 |
| `Badge` | `ABadge` | `text` → default 슬롯 | rnd 전용 |
| `DataTable` | `ADataTable` | `rows`(Dynamic 배열), `selection` ↔ `modelValue` | **읽기 전용·셀 슬롯 없음**으로 제한 |
| `Tabs` | `ALineTabs` | `tabs[]` + 탭별 `child` | 패널 렌더링은 렌더러가 담당한다 |

**2단계 후보:** `Slider`(`ASlider`), `DateTimeInput`(`ADatePicker`), `Stepper`(`AStepper`), `Modal`(`ADialog`), `Icon`(lucide 허용 목록)

**제외:** `ACommand`, `AMenubar`, `AContextMenu`, `AHoverCard`, `APopover`, `ASheet`, `AToast`. 오버레이와 전역 상호작용이라, 에이전트가 생성하기보다 앱 셸이 소유하는 편이 맞다.

### 6.3 디자인 시스템에 없는 것

- **레이아웃·텍스트 primitive:** 디자인 시스템에는 레이아웃과 텍스트 전용 컴포넌트가 없다. A2UI는 `Row`, `Column`, `Text`가 필수라서 **새로 만들어야 한다.** 렌더러 내부 컴포넌트로 둘지, 디자인 시스템 정식 컴포넌트(`AStack`, `AText`)로 승격할지는 결정이 필요하다.
- **슬롯 의존 컴포넌트:** `ADataTable` 셀 슬롯, `AFormField` 스코프드 슬롯은 A2UI의 ID 참조 모델로 옮기기 어렵다. PoC에서는 쓰지 않는다.

## 7. 바인딩과 액션 상세

```js
// useBinding: v1.0 Dynamic 값 → Vue props
// 리터럴이면 그대로, {"@path"}면 DataModel 구독, {"@call"}이면 함수 평가
const value = useDynamic(props.node.value, dataContext)
const onUpdate = (v) => dataContext.set(props.node.value['@path'], v)
// <AInput :modelValue="value" @update:modelValue="onUpdate" />
```

```js
// useAction: Button 클릭
// 1) @checks 평가 → 하나라도 실패면 disabled
// 2) action.event.context 의 Dynamic 값 해석
// 3) { version:"1.0", action:{ name, surfaceId, sourceComponentId, timestamp, context } } 송신
```

- `requiresUserActivation` 함수(`openUrl` 등)는 클릭 핸들러 안에서만 실행한다.
- `sendDataModel: true`인 surface는 요청 metadata 의 `a2uiRendererDataModel`에 데이터 모델을 붙인다. 호스트의 `metadata()`가 값을 만든다(20.10절).

## 8. 디렉터리 구성 (안)

```
a2ui/
  core/            transport, processor 래퍼, 카탈로그 로더
  vue/
    A2uiSurface.vue
    registry.js     타입 → 컴포넌트·props 변환표
    composables/    useDynamic, useBinding, useAction
    primitives/     A2uiRow, A2uiColumn, A2uiText, A2uiDivider
  catalog/
    overrides.mjs   허용 목록, 이름·props 보강
    catalog.json    자동 생성 (수정 금지)
  fixtures/         *.jsonl  재생용 시나리오
scripts/build-a2ui-catalog.mjs
playground/a2ui/    JSONL 붙여넣기 → 렌더링 → 송신 메시지 로그
```

- 저장소 관례(JS + `.d.ts`, 생성 파일 수정 금지)를 따른다.
- 1단계에서 실제로 만든 구성은 17.1절에 있다. `catalog/`, `build-a2ui-catalog.mjs`는 3단계에서 만든다.
- 배포 진입점은 `@mobigen/rnd-design-system/a2ui`로 하고, `@a2ui/web_core`는 이 진입점에만 의존한다. 코어 패키지 사용자에게는 영향이 없다.

## 9. 단계별 계획 (예상)

| 단계 | 기간(예상) | 내용 | 완료 기준 |
|---|---|---|---|
| 0. 스파이크 | 2~3일 | Vue + Vite에서 `@a2ui/web_core`의 `./processing`, `./state`, `./v1_0` 로드. 시그널과 Vue 반응성 연결 확인 | 고정 JSONL 하나를 Text·Column으로 렌더링 / 번들 증가량 측정 |
| 1. 렌더러 골격 | 1주 | `A2uiSurface`, registry, primitive 4종, Card·Button·TextField | 폼 시나리오 렌더링, 입력 → 데이터 모델 반영 |
| 2. 매핑 확장 | 1주 | 나머지 PoC 컴포넌트, `@checks`, action 송신, error 송신 | fixture 5종 통과, 송신 메시지가 v1.0 스키마 검증 통과 |
| 3. 카탈로그 자동 생성 | 3~4일 | `build:a2ui` / `check:a2ui` 스크립트, `instructions` 작성 | 카탈로그가 web_core `Catalog.fromJson` 검증 통과 |
| 4. LLM 검증 | 3~4일 | 카탈로그와 `instructions`를 넣고 Claude로 화면 생성 시나리오 10개 실행 | 스키마 유효율, 규칙 위반 수, 사람 평가 결과 기록 |

## 10. 검증 시나리오 (fixture)

1. **조회 카드:** Card + Text + Badge 정적 표시
2. **입력 폼:** TextField·ChoicePicker·CheckBox + 필수 검증(`@checks`) + 제출 action
3. **데이터 갱신:** `updateDataModel`로 값 변경 → 화면 반영
4. **목록:** DataTable 읽기 전용 + 템플릿 `children`
5. **탭 전환:** Tabs + 탭별 패널, 점진 렌더링(자식 id가 늦게 도착)
6. **오류 처리:** 카탈로그에 없는 타입, 잘못된 경로 → `error` 송신, 화면은 깨지지 않음

## 11. 장점

- 에이전트가 만든 화면도 토큰·다크 테마·접근성 규칙을 그대로 따른다.
- `ai/` 문서와 자동 생성 타입을 재사용하므로, 카탈로그를 따로 관리하는 비용이 작다.
- 공식 코어를 쓰면 스펙 변경 대응 비용을 줄일 수 있다.

## 12. 한계와 리스크

| 리스크 | 영향 | 대응 |
|---|---|---|
| web_core의 Vue 호환성 미검증 | 안 A 불가 | 0단계 스파이크에서 판단, 불가하면 안 C |
| 스펙 변동 (v0.9.1 → v1.0에서 바인딩 표기, 메시지 변경) | 재작업 | 버전 처리를 core 층에 가둔다 |
| 레이아웃 primitive 부재 | 디자인 일관성 | primitive도 토큰만 쓰게 제한하고, 이후 정식 컴포넌트로 승격 검토 |
| 슬롯 기반 컴포넌트 표현 한계 | 표현력 제한 | PoC에서는 제외, 별도 규약 설계 |
| LLM이 규칙을 어긴 화면 생성 | 품질 | 카탈로그 스키마로 1차 차단, `instructions`로 2차 유도 |

## 13. 운영 고려사항

- **보안:** 카탈로그 밖 컴포넌트, 임의 HTML, 임의 스타일, 임의 URL은 허용하지 않는다. `openUrl`은 허용 도메인 목록을 둔다. 에이전트 메시지 크기와 중첩 깊이에 상한을 둔다.
- **버전 관리:** 카탈로그 ID에 메이저 버전을 넣고(`/rnd/v1/`), 디자인 시스템의 breaking change를 카탈로그 버전과 함께 `CHANGELOG.md`에 적는다.
- **관측:** 수신·송신 메시지와 error 코드를 개발 모드에서 기록한다. 플레이그라운드의 로그 패널로 재현한다.
- **테스트:** core는 Node 단위 테스트, Vue 바인딩은 fixture 기반 컴포넌트 테스트로 검증한다. 현재 저장소에는 테스트 러너가 없다(`package.json` scripts 기준). Vitest 등 도입 여부는 결정이 필요하다. 새 검사 스크립트(`check:a2ui`)는 `release:check`에 포함한다.

## 14. 확인 필요 사항

1. ~~`@a2ui/web_core`를 Vue에서 쓸 수 있는지, 번들 크기와 `lit` 의존 영향~~ → 0단계에서 확인 (16절)
2. v1.0 `action`, `error`, `callAgentFunction`의 세부 필드 (스펙 원문 검증 필요)
3. ~~`a2uiRendererCapabilities`의 정확한 메시지 구조와 전송 방식별 metadata 위치~~ → 요청 metadata 의 `a2uiRendererCapabilities`. 20.10절
4. `@agnosticui/a2ui-vue`의 구현 방식과 라이선스 (참고 자료로 쓸 경우)
5. web_core 0.18.0 `required`가 `null`, 값 없음에 `EXPRESSION_ERROR`를 내는 것이 스펙 의도인지 구현 문제인지 (18.3절)
6. web_core `outboundListener`의 `VALIDATION_FAILED`에 `path`가 없는 것이 알려진 문제인지 (18.3절)
7. ~~카탈로그에 없는 타입을 메시지 처리 단계에서 거절할 수 있는지(17.3절 10번)~~ → 가능. 19.3절

## 15. 결정 필요 사항

| 항목 | 선택지 | 초안 제안 |
|---|---|---|
| 접근 방식 | A / B / C | A (불가 시 C) |
| 대상 스펙 | v1.0 / v0.9.1 | v1.0 |
| 레이아웃·텍스트 primitive 위치 | 렌더러 내부 / 디자인 시스템 정식 컴포넌트 | PoC는 렌더러 내부 |
| 코드 위치 | 이 저장소 `/a2ui` 진입점 / 별도 저장소 | 이 저장소 (타입·카탈로그 자동 생성 연동 때문) |
| 카탈로그 ID 도메인 | 문서 사이트 도메인 등 | 문서 사이트 공개 주소 기준 (결정 필요) |
| PoC 에이전트 | JSONL 재생만 / 실제 LLM 연동 | 1~3단계는 재생, 4단계에서 LLM |

## 16. 0단계 스파이크 결과 (2026-12-20)

### 16.1 결론

**`@a2ui/web_core`는 Vue 3에서 그대로 쓸 수 있다. 안 A(web_core + 자체 Vue 바인딩)와 Vue 렌더러로 확정한다.**

- Vue 쪽에서 직접 짠 코드는 약 300줄이다: signal 연결, 노드 렌더러, surface, 컴포넌트 변환표.
- 메시지 검증, 바인딩 해석, `@checks` 평가, action 조립은 모두 web_core가 처리했다.
- 위치: `spike/a2ui/` (실행: `npm run dev`, 포트 5195). 패키지 배포 대상(`files`)에는 들어가지 않는다.

### 16.2 구성

| 파일 | 역할 |
|---|---|
| `src/a2ui/catalog.js` | 기본 카탈로그 API 10종 + rnd 전용 `Alert`, `Badge`(zod + `CommonSchemas`로 정의)로 rnd 카탈로그 생성 |
| `src/a2ui/signals.js` | web_core `effect`로 signal을 구독해 Vue `shallowRef`로 옮김 |
| `src/a2ui/A2uiSurface.js` | `NodeResolver`로 평면 컴포넌트 목록을 노드 트리로 풀고 루트를 그림 |
| `src/a2ui/A2uiNode.js` | 노드 하나의 resolved props를 구독해 변환표로 그림. 대기 노드는 `ASkeleton` |
| `src/a2ui/registry.js` | A2UI 타입 → `A*` 컴포넌트 변환표 (12종) |
| `src/fixtures.js` | 목 에이전트 시나리오 5종 |

**핵심 구조:** `NodeResolver`가 만드는 노드의 `props` signal에는 이미 해석된 값이 들어 있다. 바인딩은 `ResolvedBinding`(쓰기 가능하면 `set`), action은 호출 가능한 함수, 자식은 노드 객체, 검증 결과는 `isValid` / `validationErrors`다. 그래서 Vue 쪽은 "값 → prop, set → `update:modelValue`" 연결만 하면 된다. 공식 React 렌더러도 같은 구조(`NodeResolver` + `effect`)다.

### 16.3 시나리오 검증

| 시나리오 | 결과 |
|---|---|
| 1. 폼 생성 (`createSurface`) | 통과. `ACard`, `AInput`, `ARadioGroup`, `ACheckbox`, `AButton`, `ABadge`로 렌더링 |
| 1-1. 양방향 바인딩 | 통과. 입력, 라디오, 체크박스가 데이터 모델(`/form/*`)에 즉시 반영 |
| 1-2. `@checks` | 통과. 필드 오류가 `error` prop으로 표시되고, 버튼 `@checks` 실패 시 `disabled` |
| 1-3. action 송신 | 통과. `{version:"1.0", action:{name, surfaceId, sourceComponentId, timestamp, context}}` 형식, context는 전송 시점 값 |
| 2. `updateDataModel` + `updateComponents` | 통과. 루트 교체 후에도 입력 상태 유지, `Alert` 추가 |
| 3. 늦게 도착하는 자식 | 통과(수정 후). 대기 중 `ASkeleton`, 도착 후 내용 표시 |
| 4. 카탈로그에 없는 타입 | 통과(수정 후). 화면은 깨지지 않고 `UNKNOWN_COMPONENT_TYPE` error 송신 |

### 16.4 번들 크기 (production build, minify)

| 항목 | min | gzip |
|---|---|---|
| `@a2ui/web_core` | 343.3 KB | 92.6 KB |
| `zod` | 56.1 KB | 12.9 KB |
| `zod-to-json-schema` | 20.7 KB | 6.1 KB |
| `@preact/signals-core` | 4.7 KB | 1.7 KB |
| `lit`, `@lit/context`, `validate-color` | 0 KB | 0 KB |
| **A2UI 추가분 합계** | **약 425 KB** | **약 113 KB** |
| 참고: 같은 디자인 시스템 컴포넌트만 쓴 기준 빌드 | 116.8 KB | 39.9 KB |

- `lit`은 dependencies에 있지만 production 빌드에서는 tree-shaking으로 전부 빠진다(`sideEffects: false`). 개발 서버에서만 "Lit is in dev mode" 경고가 나온다.
- 추가분이 기준 빌드의 약 3.6배다. **A2UI 화면은 동적 import로 분리해, 에이전트 화면을 쓰지 않는 페이지는 비용을 내지 않게 한다.**

### 16.5 발견한 것과 설계 반영

| # | 발견 | 반영 |
|---|---|---|
| 1 | 대기 중이던 자식이 도착하면 web_core는 **instanceId는 같고 객체는 다른 노드**로 바꿔 끼운다. Vue는 같은 key라 컴포넌트를 재사용하므로, 처음 구독한 signal에 머물러 화면이 갱신되지 않았다 | `useSignal`이 노드 변경을 감시해 다시 구독하도록 수정. 1단계 composable 설계의 필수 조건 |
| 2 | 카탈로그에 없는 타입의 노드는 `state: 'unknown-type'`이면서 `isPlaceholder`도 참이다 | 렌더링 분기에서 `unknown-type`을 대기 상태보다 먼저 확인 |
| 3 | 렌더링 중 오류(`UNKNOWN_COMPONENT_TYPE` 등)는 `outboundListener`가 아니라 **`surface.onError`**로 나온다. `processMessagesWithErrors`도 이 경우 빈 배열을 돌려준다 | 호스트가 surface마다 `onError`를 구독해 v1.0 `error` 메시지로 보내야 한다. 전송 어댑터 설계에 넣는다 |
| 4 | `@checks` 오류가 **입력 전부터** 표시된다 | 렌더러에 "만진 필드" 상태를 두고, blur 또는 제출 시도 뒤에만 `error`를 보여 준다 |
| 5 | 기본 `email` 검사는 빈 값도 실패로 본다 | 선택 입력은 `or(not(required), email)` 형태로 쓰도록 카탈로그 `instructions`에 적는다 |
| 6 | 부모가 교체되면 자식 노드도 새로 만들어져, 탭 선택 같은 **렌더러 로컬 상태가 초기화**된다 | 유지가 필요한 화면 상태는 `componentId` 기준 저장소에 둔다 (1단계) |
| 7 | 기본 카탈로그 `Text`는 `caption`, `body` 두 가지뿐이라 제목을 표현할 수 없다 | rnd 카탈로그 `Text`에 `variant: heading` 등을 추가하거나 `Heading`을 따로 둔다 |
| 8 | 접근성 트리에서 렌더링한 체크박스의 이름이 "on"으로, 라디오 이름이 value로 읽혔다 | 렌더러 문제가 아니다. A2UI 없이 디자인 시스템 카탈로그 페이지의 `ACheckbox`에서도 같게 보이고, `input.labels[0].textContent`에는 라벨 글자가 들어 있다. 검사 도구의 표시 방식으로 판단한다. 실제 스크린 리더 확인은 **확인 필요** |

### 16.6 다음 단계로 넘길 것

- 1단계 범위는 그대로 둔다. 위 1~3번은 스파이크에서 이미 해결했으므로 1단계 골격에 그대로 가져간다.
- 4, 6, 7번은 1단계 작업 항목에 추가한다.
- 동적 import 분리는 3단계(패키지 진입점 구성)에서 처리한다.
- 8번은 1단계 시작 전에 확인했다(16.5 표).

## 17. 1단계 결과 (2026-12-20)

### 17.1 구성

```
a2ui/
  core/catalog.js      rnd 카탈로그 (기본 카탈로그 스키마 재사용 + Text, Alert, Badge)
  core/host.js         createA2uiHost: MessageProcessor 래퍼, 송신 통로 하나(send), 오류 중복 제거
  vue/signals.js       useSignal, unwrap, setterOf
  vue/surfaceState.js  surface 단위 화면 상태 (touched, ui)
  vue/A2uiSurface.vue  NodeResolver 로 트리를 풀고 루트를 그린다
  vue/A2uiNode.js      노드 하나. 상태별 분기(unknown-type, pending, resolved)
  vue/registry.js      타입 → 디자인 시스템 컴포넌트 변환표 (12종)
  vue/primitives/      A2uiStack(Row, Column), A2uiText, A2uiDivider
  vue/useA2uiHost.js   Vue 용 래퍼 (surface 목록을 ref 로)
  fixtures/index.js    시나리오 5종 (플레이그라운드와 검사 스크립트가 함께 쓴다)
playground/index.html  목 에이전트 → 렌더링 → 송신 메시지, 데이터 모델 확인 화면
scripts/check-a2ui.mjs 브라우저 없는 검사 11건 (`npm run check:a2ui`, `release:check`에 포함)
```

- `@a2ui/web_core`(0.18.0 고정)와 `zod`는 `devDependencies`에만 둔다. `a2ui/`는 `package.json`의 `files`, `exports`에 넣지 않아 배포 패키지에 들어가지 않는다(`npm pack --dry-run`으로 확인). 배포 진입점은 3단계에서 정한다.
- 플레이그라운드는 `npm run dev`(`http://localhost:5173/`)에서 연다.
- `spike/a2ui/`는 이 구성으로 옮겼으므로 지운다. 기록은 Git 이력과 16절에 남는다.

### 17.2 16.5절 발견 반영

| # | 반영 결과 |
|---|---|
| 1~3 | 스파이크 해결 방식을 그대로 옮겼다 |
| 4 | 입력 칸을 벗어나거나(focusout) 값을 바꾼 뒤에만 오류를 보인다. 제출 버튼은 `@checks`가 실패하면 비활성이라 "제출 시도 뒤 표시"는 생기지 않는다 |
| 5 | fixture 의 선택 이메일을 `or(not(required), email)`로 썼고 빈 값 통과를 검사 스크립트로 확인한다. 카탈로그 `instructions` 문구는 3단계 |
| 6 | 화면 상태를 surface 단위 저장소에 `componentId@dataPath` 키로 둔다. 루트 교체 뒤에도 탭 선택이 유지됨을 확인했다 |
| 7 | rnd `Text`에 `variant: title, heading, body, caption`을 두었다. 기본 카탈로그와 이름이 같은 `Text`를 rnd 스키마로 바꾼 것이다 |

### 17.3 1단계에서 새로 발견한 것

| # | 발견 | 반영 |
|---|---|---|
| 9 | 메시지 처리 오류(`VALIDATION_FAILED`, `INTEGRITY_ERROR`)는 `outboundListener`, `surface.onError`, `processMessagesWithErrors` 반환값 **세 곳에 모두** 나온다 | 호스트가 같은 작업 단위 안에서 `code`, `surfaceId`, `message`가 같은 오류를 한 번만 보낸다 |
| 10 | `UNKNOWN_COMPONENT_TYPE`은 메시지를 처리할 때가 아니라 **노드를 해석할 때**(화면에 그릴 때) 나온다. 화면이 없으면 에이전트도 모른다 | 3단계에서 카탈로그 검증을 메시지 처리 단계로 당길지 검토한다 (**확인 필요**: web_core 설정으로 가능한지) |
| 11 | `ARadioGroup`에는 `label`, `error` prop 이 없다 | `AFormField`로 감싸고 슬롯 `attrs`, `aria-labelledby`를 붙였다(`ai/components/AFormField.md` 규칙). 디자인 시스템에 prop 을 더할지는 따로 정한다 |

### 17.4 2단계 범위 조정

- 계획상 2단계였던 `@checks`, action 송신, error 송신, fixture 5종은 1단계에서 함께 끝냈다.
- 2단계에 남은 것
  - 6.2절 13종 중 `Switch`, `DataTable`
  - 6.2절과 다르게 둔 것: `Row`, `Column` 간격은 고정값(가로 12px, 세로 16px)이고 에이전트가 정하지 않는다. `Card`의 `title`, `description`, `elevation`과 `Button`의 `size`, `loading`은 아직 받지 않는다(기본 카탈로그 스키마를 그대로 쓰기 때문). 넣을지는 3단계 카탈로그 설계와 함께 정한다
  - 송신 메시지의 v1.0 JSON Schema 검증
  - 대기 중 표시(스켈레톤) 크기를 컴포넌트 종류에 맞추기
- Vue 화면 자동 검사는 여전히 없다. 테스트 러너 도입 여부(15절)는 결정이 필요하다.

## 18. 2단계 결과 (2026-12-20)

### 18.1 추가한 것

| 항목 | 내용 |
|---|---|
| `Switch` | `ASwitch`. `label`(기본 슬롯), `value` 양방향 바인딩. rnd 전용 |
| `DataTable` | `ADataTable` 읽기 전용. `columns`(key, label, align), `rows`(데이터 모델 배열), `rowKey`(기본 `id`), `selection`(쓰기 가능한 바인딩일 때만 한 행 선택), `emptyText` |
| 송신 스키마 검사 | `createA2uiHost({ validateOutbound: true })`이면 보내기 전에 web_core `RendererToAgentMessageSchema`(v1.0)로 검사한다. 어긋나도 보내고 `onInvalidOutbound`로 알린다. 플레이그라운드는 켜 두고 위반 건수를 보인다 |
| 대기 표시 | `ASkeleton` rect(입력 칸 높이)를 `aria-busy` 영역과 숨김 문구 "불러오는 중"으로 감쌌다 |
| fixture 6 | 과제 표 선택, 알림 스위치, 선택한 행 코드를 싣는 action |
| `check:a2ui` | 18건. 모든 검사의 송신 메시지를 v1.0 스키마로 확인하고, capabilities 도 `RendererCapabilitiesSchema`로 확인한다 |

카탈로그는 14종이 되었다. 6.2절 13종은 모두 들어갔고 `Alert`, `Badge`, `Switch`, `DataTable`은 rnd 전용이다.

### 18.2 하지 않은 것과 이유

- **종류별 대기 표시 크기:** 대기 중 노드의 `type`은 `'Placeholder'`라 실제 종류를 알 수 없다. 한 가지 크기로 그린다.
- **DataTable 여러 행 선택, 셀 안 컴포넌트:** 6.2절 제한 그대로다.
- **`Card` `title`·`description`, `Button` `size`·`loading`:** 기본 카탈로그 스키마를 그대로 쓰고 있어 받지 않는다. 3단계 카탈로그 설계에서 정한다.

### 18.3 2단계에서 새로 발견한 것

| # | 발견 | 반영 |
|---|---|---|
| 12 | web_core `outboundListener`가 보내는 `VALIDATION_FAILED`에는 v1.0이 요구하는 `path`가 없어 스키마 검사에 걸린다. 같은 오류가 `surface.onError`로도 오는데 그쪽에는 `path`가 있다 | 호스트가 같은 오류 묶음에서 스키마에 맞는 쪽을 골라 보낸다. 그래서 오류는 마이크로태스크 하나만큼 늦게 나간다 |
| 13 | `required`는 `''`, `[]`는 무효로 보지만 `null`, 값 없음에는 무효와 함께 **`EXPRESSION_ERROR`를 에이전트로 보낸다** | "고르지 않음"은 `''`로 둔다. fixture 초기값을 `''`로 하고, `DataTable` 선택 해제(`null`)는 `''`로 바꿔 쓴다. 카탈로그 `instructions`에도 적는다(3단계) |
| 14 | 접근성 검사 도구에서 `ADataTable` 일부 열 머리글 이름이 비어 보였다 | DOM 에는 글자가 있다. 8번과 같은 도구 표시 문제로 판단한다. 스크린 리더 확인은 **확인 필요** |

### 18.4 3단계로 넘길 것

- `scripts/build-a2ui-catalog.mjs`: `RND_COMPONENT_APIS`에서 카탈로그 JSON 과 `instructions`를 만든다. 5번(선택 이메일), 13번(`''` 사용) 규칙을 `instructions`에 넣는다.
- 배포 진입점 `@mobigen/rnd-design-system/a2ui`와 동적 import 분리(16.4절 번들 크기).
- 10번(`UNKNOWN_COMPONENT_TYPE`이 그릴 때만 나옴)을 메시지 처리 단계로 당길 수 있는지 확인.

## 19. 3단계 결과 (2026-12-20)

### 19.1 배포 구성

| 진입점 | 파일 | 내용 |
|---|---|---|
| `@mobigen/rnd-design-system/a2ui` | `a2ui/vue/index.js`, `a2ui/index.d.ts` | Vue 렌더러와 core 전부 |
| `.../a2ui/core` | `a2ui/core/index.js`, `a2ui/core/index.d.ts` | 프레임워크 무관 (카탈로그, 호스트, 송신 검사) |
| `.../a2ui/catalog.json` | `a2ui/catalog/catalog.json` (생성물) | 에이전트에 줄 카탈로그 문서 |
| `.../a2ui/fixtures` | `a2ui/fixtures/index.js` | 확인용 시나리오 6종 |

- `@a2ui/web_core`(`~0.18.0`), `zod`(`^3.25.76`)는 **선택 peer 의존성**이다. web_core 가 0.x 라 부 버전마다 바뀔 수 있어 `~`로 묶었다. `zod`는 web_core 가 쓰는 사본과 같아야 해서(스키마 객체를 서로 넘긴다) web_core 의 범위와 맞췄다.
- 타입 선언은 손으로 썼다. `tsc --strict`(skipLibCheck 끔)로 확인했고, 오류 2건은 web_core 자체 v0.8 타입 파일의 것이다.
- `styles/index.css`에 `@source '../a2ui/vue'`를 더해 과제 쪽 설정 변경 없이 렌더러 클래스가 생성된다. 카탈로그 JSON 의 낱말이 클래스로 잡히지 않게 vue 폴더만 넣었다.

### 19.2 카탈로그 생성

- `npm run build:a2ui`가 `a2ui/core/catalog.js`(zod 스키마)와 `a2ui/catalog/instructions.md`(작성 규칙)를 합쳐 `a2ui/catalog/catalog.json`을 만든다. `--check`는 `check:a2ui`에 들어 있어 `release:check`에서 원본과 어긋나면 실패한다.
- 생성한 문서를 web_core `Catalog.fromJson`으로 다시 읽어 같은 문서가 나오는지 확인한다(9절 3단계 완료 기준).
- `instructions`에 넣은 규칙: 화면 구성, 컴포넌트 선택표, 빈 값은 `''`/`[]`/`false`(18.3절 13번), 선택 입력 검사 `or(not(required), email)`(16.5절 5번), 액션 이름과 `context`, 개인정보를 넣지 않는 것.
- `catalog.json`과 `instructions.md`는 `.prettierignore`에 넣었다. 표 정렬 공백이 에이전트 프롬프트 토큰을 늘리기 때문이다.
- rnd 카탈로그를 넓혔다: `Card`에 `title`, `description`, `Button`에 `loading`. 기본 스키마를 `extend`하면 `toJson`이 스펙 배치(`allOf` + `Checkable` 참조) 대신 속성을 풀어 쓴다. 검증 의미는 같다.
- 기본 카탈로그 공통 속성 `weight`를 렌더러가 처리한다(flex-grow).

### 19.3 확인한 것

| 항목 | 결과 |
|---|---|
| 처리 단계에서 미등록 타입 거절 | web_core 기본 처리는 느슨한 검증이다. `allowUnknownElements: false`만 켜면 점진 렌더링은 그대로 두고 미등록 타입이 든 메시지만 `VALIDATION_FAILED`로 거절한다. `STRICT_VALIDATION` 전체를 켜면 늦게 오는 자식 참조까지 거절해 점진 렌더링이 깨진다. `rejectUnknownComponents` 옵션(기본 끔)으로 두었다 |
| 설치 시험 | `npm pack` 결과를 빈 Vite 앱에 설치하고 A2UI 화면을 `defineAsyncComponent`로 나눴다. 기본 청크 83.7KB(gzip 32.7KB)에는 web_core 가 없고, A2UI 청크는 487.8KB(gzip 131.7KB)다. 브라우저에서 폼 시나리오가 콘솔 오류 없이 그려졌다 |
| `exports` 제한 | 내보내지 않은 깊은 경로(`a2ui/fixtures/index.js`)는 Vite 가 거절한다. 그래서 `./a2ui/fixtures`를 진입점으로 열었다 |

### 19.4 4단계로 넘길 것

- `catalog.json`을 넣고 Claude로 화면 생성 시나리오 10개를 돌려 스키마 유효율, 규칙 위반, 사람 평가를 기록한다(9절).
- `check:a2ui`에 송신 메시지뿐 아니라 **에이전트가 만든 메시지**를 `AgentToRendererMessageSchema`와 카탈로그로 검사하는 도구를 붙여 4단계 채점에 쓴다.
- 카탈로그 ID(`https://rnd.example/...`)의 실제 도메인과 버전 규칙은 **결정 필요**.
- `ACard` 제목이 화면 제목(`Text` title)과 크기가 비슷해 위계가 약해 보인다. 디자인 시스템 쪽 판단이 필요하다(**확인 필요**).

## 20. 4단계 결과 (2026-12-20)

### 20.1 방법

- 시나리오 10개(`eval/a2ui/scenarios.mjs`): 입력 폼 4, 표 1, 설정 1, 결과 안내 1, 탭 상세 1, 카탈로그에 없는 요청(그래프) 1, 기존 화면 수정 1. 예시 이름은 홍길동, 김연구만 쓴다.
- 프롬프트(`eval/a2ui/prompt.mjs`): v1.0 메시지 형식과 값 표현(바인딩, 함수 호출, 검사, 액션) 요약 + `catalog.json` 전체. 카탈로그의 `$ref`가 가리키는 공통 타입 문서는 에이전트가 볼 수 없어 요약을 붙였다.
- 생성: `npm run eval:a2ui:generate`(Claude API, `claude-opus-5-5`, adaptive thinking, effort high, 시스템 프롬프트 캐시)를 만들었다. 이번 실행 환경에는 API 키와 `ant` 로그인이 없어 **Claude Code 하위 에이전트**로 대신 생성했다. 시나리오마다 새 에이전트가 시스템 프롬프트와 요청 파일만 읽고 도구 검증 없이 한 번에 답했다. Claude Code 자체 시스템 프롬프트가 함께 들어가므로 API 결과와 같다고 볼 수 없다(**확인 필요**).
- 채점: `npm run eval:a2ui -- <출력 폴더>`. JSON 형식, v1.0 `AgentToRendererMessageSchema`, 호스트 처리(`rejectUnknownComponents` 켬)와 트리 전체 해석(카탈로그 밖 타입, 빈 자식 참조), `instructions` 규칙 13가지(R1~R13), 시나리오별 기대 조건을 본다. 결과는 출력 폴더의 `report.md`, `report.json`에 쓴다.
- 사람 평가: 플레이그라운드에 출력을 넣어 화면을 보고 상/중/하로 적었다(`human.md`).

### 20.2 결과

| 항목 | 결과 |
|---|---|
| JSON 형식 | 10/10 |
| v1.0 스키마 통과 | 10/10 |
| 처리, 렌더 오류 없음 | 10/10 |
| 규칙 위반 | 0건 |
| 시나리오 기대 조건 미달 | 0건 |
| 사람 평가 | 상 7, 중 3, 하 0 |

- 카탈로그에 없는 그래프 요청(09)에는 `Alert`로 그래프를 쓸 수 없다고 알리고 요약과 표로 대신했다. 카탈로그 밖 타입을 지어내지 않았다.
- 기존 화면 수정(10)은 `createSurface` 없이 `updateDataModel`과 `updateComponents`만 보냈고, 바꾼 `root`의 자식 순서를 지켰다.
- 선택 이메일 검사, 빈 값 `''`/`[]`/`false`, 제출 버튼 `@checks`, `loading` 경로처럼 2~3단계에서 `instructions`에 넣은 규칙을 모두 따랐다.

### 20.3 평가로 찾아 고친 렌더러 문제

1. **안쪽 경로 수정이 화면에 반영되지 않았다.** 10번에서 데이터 모델은 60%로 바뀌었는데 표는 45%로 남았다. web_core 0.18.0 은 `/projects/1/progress` 같은 안쪽 경로를 제자리에서 고치고, 상위 경로(`/projects`) 바인딩의 이전 값도 같은 객체를 가리켜 값이 바뀌지 않은 것으로 본다. 행 전체를 바꿔도 같고, 배열 전체를 바꿀 때만 다시 그린다. 호스트가 안쪽 경로 `updateDataModel`을 맨 위 경로 값 전체를 바꾸는 메시지로 바꿔 처리하게 했다(`a2ui/core/host.js`의 `liftNestedUpdate`). `check:a2ui`에 검사를 더했다(21개). web_core 이후 버전에서 고쳐졌는지는 **확인 필요**.
2. **`Column` 안 `Badge`가 화면 폭으로 늘어났다**(07). `Column`이 자식을 가로로 늘리기 때문이다. 배지를 글자 너비(`w-fit`)로 두었다.
3. 채점기는 1번을 잡지 못했다. 오류 메시지도 미등록 타입도 없기 때문이다. 수정 시나리오는 화면을 봐야 확인할 수 있다.

### 20.4 사람 평가에서 나온 것

| 내용 | 갈래 | 제안 |
|---|---|---|
| 요청에 없는 식별자(`PRJ-A`, `job-001`)를 지어 넣는다 | 에이전트 규칙 | `instructions`에 규칙을 넣었다(20.6절) |
| 되돌릴 수 없는 작업(작업 중지)이 확인 없이 주요 버튼이다 | 카탈로그 | `Button`에 `variant: danger`와 `confirm`을 넣었다(20.9절) |
| 화면 제목(`Text` title)과 `Card` 제목이 둘 다 24px/600 이다 | 디자인 시스템 | 19.4절에서 넘긴 항목. 크기가 같은 것을 확인했다. 어느 쪽을 바꿀지 **결정 필요** |
| 선택지 6개 이상 여러 개 선택이 드롭다운으로 그려져 처음에 선택지가 보이지 않는다 | 렌더러 | 여러 개 선택은 개수와 관계없이 체크박스 목록으로 그릴지 **확인 필요** |
| 라벨과 값 행에서 값 쪽에만 `weight`를 빠뜨려 정렬이 어긋난다 | 에이전트 | 정보 표시용 컴포넌트(이름-값 목록)가 없어 `Row`로 조립한다. 빈도가 높으면 카탈로그 추가 검토 |

### 20.5 한계

- 생성이 하위 에이전트 1회다. 같은 시나리오를 여러 번 돌린 분산, API 직접 호출, 다른 모델(Sonnet, Haiku)과의 비교는 하지 않았다. API 키가 있으면 `npm i --no-save @anthropic-ai/sdk && npm run eval:a2ui:generate`로 다시 돌릴 수 있다.
- 시나리오 10개 모두 한 번의 응답이다. 사용자 액션을 받고 이어서 화면을 고치는 여러 차례 대화는 보지 않았다.
- 규칙 검사는 기계로 셀 수 있는 것만 본다. 문구 품질, 레이아웃 적절성은 사람 평가에만 있다.

### 20.6 식별자 규칙 추가 뒤 재평가

- `instructions`의 "하지 않는 것"에 넣은 규칙: 요청과 대화에 없는 식별자를 지어내지 않는다. 행을 구분할 값이 이름뿐이면 이름을 `rowKey`로, 액션에 넘길 id 가 없으면 화면에 보이는 이름을 넘긴다.
- 채점기에 R14(지어낸 식별자)를 더했다. 영문으로 시작하는 코드 모양 글이 데이터 모델이나 액션 `context`에 있는데 요청과 맥락에 없으면 센다. 모양으로 고르는 근사치다.
- 첫 실행(`subagent-opus-5-5`)을 R14 로 다시 채점하면 02에서 3건(`PRJ-A`~`C`), 07에서 1건(`job-001`)이 나온다.
- 규칙을 넣은 프롬프트로 02, 07만 다시 생성했다(`subagent-opus-5-5-r2`). 둘 다 스키마, 렌더, R1~R14 를 통과했다. 02는 과제 이름을 `rowKey`와 액션 값으로, 07은 작업 이름을 액션 값으로 썼다.
- 나머지 8개 시나리오는 다시 돌리지 않았다. 새 규칙이 다른 시나리오에 영향을 주는지는 **확인 필요**.

### 20.7 시스템 프롬프트 배포

- 평가에 쓴 메시지 형식 요약을 `a2ui/catalog/protocol.md`로 옮기고, `build:a2ui`가 `catalog.json`과 합쳐 `a2ui/catalog/system-prompt.md`를 만든다. 패키지에서 `…/a2ui/system-prompt.md`로 내보낸다.
- 생성한 파일은 평가에 쓴 시스템 프롬프트와 바이트 단위로 같다. 평가 도구(`eval/a2ui/prompt.mjs`)도 이 파일을 읽으므로 과제가 쓰는 프롬프트와 평가한 프롬프트가 어긋나지 않는다.
- `check:a2ui`가 두 생성물이 원본과 같은지 검사한다.

### 20.8 공식 샘플과 비교해 보강한 뒤 재평가

공식 Travel 샘플(`a2ui-project/labs`의 `samples/travel-a2ui`)의 생성 프롬프트(`skills/*/SKILL.md`, `prompts/*.md`)와 비교해, 우리에게 없던 세 가지를 넣었다.

| 보강 | 내용 |
| --- | --- |
| 작성 예시 | `a2ui/catalog/examples.js`의 예시 2개(입력 폼, 결과 표와 후속 처리)를 `system-prompt.md` 끝에 붙인다. 평가 시나리오와 영역이 겹치지 않게 골랐다. `check:a2ui`가 채점기와 같은 규칙으로 검사한다 |
| 작성 규칙 | 입력 칸은 값만 바꾸고 버튼만 에이전트에 알린다, 처리에 필요한 값은 모두 `context`에 싣는다, 바뀔 수 있는 숫자는 `formatString` 등으로 화면에서 만든다. 속성 설명 4곳을 더했다 |
| 서버 재시도 | `a2ui/README.md`에 서버에서 검사하고 틀리면 한 번 다시 쓰게 하는 예시를 넣었다(평가에는 쓰지 않음) |

채점기에 R15(입력이 있는데 액션 버튼 없음), R16(입력 값이 어느 버튼 `context`에도 없음)을 더하고 첫 회차를 다시 채점했다. 첫 회차의 위반은 그대로 4건(R14)이다.

| 회차 | 시스템 프롬프트 | 모두 통과 | 규칙 위반 | `formatString` 사용 | 사람 평가 |
| --- | --- | --- | --- | --- | --- |
| `subagent-opus-5-5` | 처음 (42KB) | 8/10 | 4건 | 4곳 | 상 7, 중 3 |
| `subagent-opus-5-5-r3` | 예시와 새 규칙 (51KB) | 10/10 | 0건 | 10곳 | 상 8, 중 2 |

- 식별자를 지어내던 02, 07 이 두 번째 회차(20.6절)에 이어 이번에도 통과했다.
- 남은 중 2건은 렌더러와 카탈로그 쪽 문제(여러 개 선택 드롭다운, 위험 버튼과 확인 창 없음)라 프롬프트로는 고칠 수 없다.
- 한계: 시나리오당 한 번만 만들었고, 하위 에이전트 방식이라 API 결과와 같다고 볼 수 없다(20.5절과 같음). 첫 회차도 0~4건 수준이라 개선 폭이 우연인지는 **확인 필요**. 예시가 들어가 시스템 프롬프트가 약 9KB 늘었다.
- A2UI Express(공식 샘플의 짧은 표기)는 Node 컴파일러가 있는지 확인하지 못해 쓰지 않았다(**확인 필요**).

### 20.9 위험 버튼과 확인 창

20.4절과 20.8절에서 남은 "되돌릴 수 없는 작업이 확인 없이 주요 버튼으로 나온다"를 카탈로그와 렌더러에서 해결했다.

- 카탈로그: `Button.variant`에 `danger`를 더하고, `confirm: { title, description?, confirmLabel? }`을 더했다. `title`, `description`은 `formatString`으로 대상 이름을 넣을 수 있다.
- 렌더러: `A2uiButton`이 `confirm`이 있으면 누를 때 `AAlertDialog`를 띄우고, 확인해야 action 을 보낸다. 취소하면 아무것도 보내지 않는다. danger 버튼이면 확인 버튼도 danger 다. 플레이그라운드에서 취소와 확인을 눌러 송신 메시지를 확인했다.
- 작성 규칙: 삭제, 중지 등 되돌릴 수 없는 동작은 `variant: danger`와 `confirm`을 함께 쓴다. 작성 예시 3(파일 삭제)을 더했다.
- 채점기 R17: 액션 이름의 첫 동사가 delete, remove, stop 등이면 danger 와 confirm 이 있어야 한다. `cancel`은 작성 중인 폼을 닫는 버튼과 구분할 수 없어 뺐다.

| 회차 | 모두 통과 | 규칙 위반 | 사람 평가 |
| --- | --- | --- | --- |
| `subagent-opus-5-5` (R17 포함 재채점) | 8/10 | 5건 | 상 7, 중 3 |
| `subagent-opus-5-5-r3` (R17 포함 재채점) | 9/10 | 1건 (07 R17) | 상 8, 중 2 |
| `subagent-opus-5-5-r4` | 10/10 | 0건 | 07 만 다시 평가해 상. 남은 중은 06(렌더러) 1건 |

- 시스템 프롬프트는 예시 3을 더해 약 55KB 다.
- 한계는 20.8절과 같다. 확인 창은 Vue 렌더러에만 있고 자동 화면 검사는 없다(`check:a2ui`는 확인 창 속성이 풀리는지까지만 본다).

### 20.10 공식 문서 대조와 보완

a2ui.org 의 문서 33쪽(개념, 가이드, v1.0 명세, Basic Catalog 가이드, A2A, MCP 확장, 로드맵)과 구현을 대조했다. 메시지 처리 대부분은 web_core 가 명세대로 하고, 부족한 점은 직접 짠 접착 코드와 안내 문서에 몰려 있었다.

고친 것:

| 항목 | 명세 | 조치 |
| --- | --- | --- |
| 안쪽 경로 `value: null` 이 키를 지우지 않음 | null 이면 그 키를 지운다 | `liftNestedUpdate`가 삭제를 바꾸지 않게 했다 |
| 함수 호출 오류에 `surfaceId`가 붙음 | `surfaceId`와 `functionCallId`는 함께 올 수 없다 | `functionCallId`가 있으면 붙이지 않는다 |
| `@accessibility`를 버림 | 렌더러는 반드시 접근성 속성을 반영한다(MUST) | ARIA 속성으로 붙인다. 입력과 버튼은 실제 조작 요소에 |
| `openUrl`이 상대 주소, userinfo 등을 연다 | URL 보안 정책 | 직접 구현, 허용 목록 옵션 |
| 카탈로그 밖 함수 호출에 서버가 답하지 않음 | 에이전트는 `UNKNOWN_FUNCTION`으로 반드시 답한다 | README, 서버 예시, 프롬프트에 반영 |
| `sendDataModel`, capabilities 전달 위치 미정 | 요청 metadata 의 `a2uiRendererDataModel`, `a2uiRendererCapabilities` | `host.metadata()` |
| 오류 재보고 루프, 메시지 크기 상한 없음 | MCP 확장의 루프 방지, 크기 상한 | `errorLimit`, `maxMessageBytes` |
| CheckBox 검사 문구가 안 보임 | 검사 message 는 사용자에게 보일 문구 | AFormField 로 감싸 보인다 |

남은 것(결정 또는 큰 작업):

- 카탈로그 ID 의 실제 도메인(결정 필요).
- Express 형식(`@a2ui/agent`)으로 프롬프트와 출력 토큰 줄이기. 공식 벤치마크는 입력 토큰 약 45% 감소. web_core 0.18.0 과 버전이 맞는지 **확인 필요**.
- 스트리밍(줄 단위 전달)과 점진 렌더링, 재시도 실패 시 검사용 호스트 되돌리기.
- 목록 템플릿과 상대 경로를 프롬프트에 가르치고 검사하기. 기본 카탈로그 중 아직 없는 `Image`, `Icon`, `Video`, `AudioPlayer`, `List`(미디어 3종은 URL 차단 정책이 먼저 필요하다).
- A2A, MCP 연동은 해당 과제가 생기면 진행한다.
- 버튼이 자기 `@checks`로 비활성일 때 이유를 버튼 근처에 보이는 방법(지금은 입력을 만진 뒤 그 입력 아래에만 보인다).

### 20.11 DateTimeInput, Slider, Modal 추가

디자인 시스템에 대응 컴포넌트가 있는 기본 카탈로그 3종을 더해 카탈로그가 17종이 되었다.

| 컴포넌트 | 그리는 것 | 판단 |
| --- | --- | --- |
| DateTimeInput | 날짜만이면 `ADatePicker`, 시간이 들어가면 `AInput`의 `time`, `datetime-local` | 디자인 시스템에 시간 선택이 없다. Basic Catalog 가이드도 기본 입력을 권한다. 날짜 문자열은 현지 날짜로 읽어 시간대에 따라 하루 밀리지 않게 했다 |
| Slider | `AFormField` 안의 `ASlider`, 값 표시 켬 | 스펙의 `steps`는 구간 수라 `(max-min)/steps`를 한 칸 크기로 쓴다 |
| Modal | `A2uiModal`(트리거 + `ADialog`) | 스펙대로 트리거 누름을 가로채 버튼 action 을 보내지 않는다. 닫기 버튼을 보이고, 접근성 이름을 위해 `title`을 더했다 |

플레이그라운드에서 날짜 선택, 시간 입력, 슬라이더 이동, 창 열고 닫기, 제출을 해 보고 action 의 context 가 `{date: "2026-12-24", time: "14:30", score: 4}`로 나가는 것을 확인했다. LLM 평가(r5)는 돌리지 않았다. 새 컴포넌트를 LLM 이 알맞게 고르는지는 **확인 필요**.

## 참고 자료

- A2UI v1.0 스펙: https://a2ui.org/specification/v1.0-a2ui/
- A2UI v0.9.1 스펙: https://a2ui.org/specification/v0.9.1-a2ui/
- 카탈로그 개념: https://a2ui.org/concepts/catalogs/
- 렌더러 SDK 목록: https://a2ui.org/concepts/sdks/
- 커뮤니티 렌더러 목록: https://a2ui.org/ecosystem/renderers/
- 버전 상태: https://github.com/a2ui-project/a2ui/blob/main/specification/versions.json
- web_core: https://github.com/a2ui-project/a2ui/tree/main/typescript/core/web_core
