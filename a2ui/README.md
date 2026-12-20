# A2UI 렌더러

에이전트가 보낸 [A2UI](https://a2ui.org) v1.0 메시지를 이 디자인 시스템 컴포넌트로 그린다. PoC 단계이며, 설계와 확인한 한계는 저장소의 `A2UI_POC_DESIGN.md`에 있다.

## 진입점

| 경로                                               | 내용                                                                 |
| -------------------------------------------------- | -------------------------------------------------------------------- |
| `@mobigen/rnd-design-system/a2ui`                  | Vue 렌더러(`A2uiSurface`, `useA2uiHost`)와 아래 core 전부            |
| `@mobigen/rnd-design-system/a2ui/core`             | 프레임워크와 무관한 카탈로그, 호스트(`createA2uiHost`), 송신 검사    |
| `@mobigen/rnd-design-system/a2ui/catalog.json`     | 에이전트에 줄 카탈로그 문서(작성 규칙 `instructions` 포함)           |
| `@mobigen/rnd-design-system/a2ui/system-prompt.md` | 에이전트 시스템 프롬프트. 메시지 형식 요약과 카탈로그 문서를 합친 것 |
| `@mobigen/rnd-design-system/a2ui/fixtures`         | 확인용 메시지 시나리오 6종                                           |

## 설치

`@a2ui/web_core`, `zod`는 선택 peer 의존성이다. A2UI를 쓰는 과제만 설치한다.

```bash
npm i @a2ui/web_core@~0.18.0 zod@^3.25.76
```

- `zod`는 `@a2ui/web_core`가 쓰는 것과 같은 사본이어야 한다(스키마 객체를 서로 넘긴다). `npm ls zod`에서 하나로 합쳐졌는지 확인한다.
- 스타일은 기존과 같이 `styles/index.css`를 불러오면 된다. 렌더러가 쓰는 클래스도 그 안의 `@source`로 잡힌다.

## 사용

`@a2ui/web_core`가 크므로(gzip 약 100KB 이상) A2UI 화면만 동적 import 로 나눈다.

```js
// 라우트나 화면 단위로 나눈다
const AgentPanel = defineAsyncComponent(() => import('./AgentPanel.vue'))
```

```vue
<!-- AgentPanel.vue -->
<script setup>
import { A2uiSurface, useA2uiHost } from '@mobigen/rnd-design-system/a2ui'

const host = useA2uiHost({
  // 렌더러 → 에이전트 메시지(action, error). 전송 방식은 과제가 정한다
  send: (message) => agentConnection.send(message),
  validateOutbound: import.meta.env.DEV
})

// 에이전트 → 렌더러 메시지. 객체, 배열, JSONL 문자열을 받는다
agentConnection.onMessage((message) => host.apply(message))
</script>

<template>
  <A2uiSurface v-for="s in host.surfaces.value" :key="s.id" :surface="s" />
</template>
```

`agentConnection`은 예시 이름이다. 실제 연결(SSE, WebSocket, A2A 등)과 인증은 과제 쪽에서 구현한다.

## 옵션 (`createA2uiHost`, `useA2uiHost`)

| 옵션                      | 기본값       | 내용                                                                                                          |
| ------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------- |
| `send`                    | (필수)       | 렌더러 → 에이전트 메시지를 받는 함수                                                                          |
| `catalogs`                | rnd 카탈로그 | 지원 카탈로그 목록. `openUrl` 허용 주소를 정하려면 `[createRndCatalog({ allowedUrlOrigins })]`를 준다         |
| `validateOutbound`        | `false`      | 보내기 전에 v1.0 스키마로 검사한다. 어긋나도 보내고 `onInvalidOutbound`로 알린다                              |
| `rejectUnknownComponents` | `false`      | 카탈로그에 없는 컴포넌트가 든 메시지를 처리 단계에서 거절한다. 끄면 나머지는 그리고 그 자리만 오류로 표시한다 |
| `maxMessageBytes`         | `1000000`    | 메시지 하나(JSONL 문자열이면 전체)의 최대 크기(문자 수). 넘으면 `apply`가 `RangeError`를 던진다                 |
| `errorLimit`              | 20건 / 10초  | 같은 surface 로 보내는 오류 수 상한. 넘은 오류는 보내지 않고 `onErrorLimit`으로 알린다. `false`면 끈다          |

오류를 LLM 에 돌려 다시 쓰게 하는 구조에서는 고친 답이 또 오류를 내면 오류와 재생성이 끝없이 오갈 수 있다. `errorLimit`은 렌더러 쪽 안전장치다. 서버도 다시 쓰기 횟수를 제한한다(아래 "거절되면 다시 쓰게 하기").

## 에이전트로 보내는 metadata

`host.metadata()`는 에이전트로 가는 요청(사용자 대화 메시지, action)의 metadata 에 넣을 값을 돌려준다.

```js
const body = { message: userText, metadata: host.metadata() }
// { a2uiRendererCapabilities: { "1.0": { supportedCatalogIds: [...] } },
//   a2uiRendererDataModel: { version: "1.0", surfaces: { [surfaceId]: {...} } } }  ← sendDataModel 인 surface 가 있을 때만
```

- `a2uiRendererCapabilities`: 렌더러가 그릴 수 있는 카탈로그 목록이다. A2A 연동에서는 이 값이 빠진 요청에 에이전트가 A2UI 를 보내지 않는다. 에이전트와 프론트를 같은 과제가 만들면 생략해도 된다.
- `a2uiRendererDataModel`: 에이전트가 `createSurface`에 `"sendDataModel": true`를 준 surface 의 데이터 모델 전체다. 사용자가 입력한 값이 그대로 나가므로, 개인정보 등 LLM 에 넘기면 안 되는 값이 든 화면에서는 `sendDataModel`을 쓰지 않는다. 필요한 값은 버튼 `context`로 골라 보내는 쪽이 낫다.
- 같은 값을 따로 얻으려면 `host.capabilities()`, `host.dataModel()`을 쓴다.

## 링크 열기(`openUrl`)

LLM 이 만든 주소를 여는 함수라 v1.0 Basic Catalog 가이드의 URL 정책대로 막는다. 상대 주소(`/path`, `//host`), `http`, `https`, `mailto`, `tel` 밖의 스킴(`javascript:` 등), 공백이나 역슬래시, 사용자 정보(`user:pw@`)가 든 주소는 열지 않고 `URL_BLOCKED` 오류로 알린다. 사용자가 버튼을 눌렀을 때만 열린다.

사내 위키처럼 열 곳이 정해져 있으면 허용 목록을 준다.

```js
import { createRndCatalog } from '@mobigen/rnd-design-system/a2ui/core'

const host = useA2uiHost({ send, catalogs: [createRndCatalog({ allowedUrlOrigins: ['https://wiki.example.com'] })] })
```

서버에서 같은 정책으로 미리 검사하려면 `checkOpenUrl(url, { allowedOrigins })`을 쓴다.

## 에이전트 쪽

LLM 을 부르는 서버에서 할 일은 네 가지다.

1. **시스템 프롬프트에 `a2ui/system-prompt.md`를 넣는다.** 메시지 형식 요약과 `catalog.json` 전체(작성 규칙 포함)가 들어 있다. `catalog.json`만 넣으면 바인딩, 함수 호출, 검사의 표현 방법이 빠진다. 카탈로그가 참조하는 공통 타입 문서는 에이전트가 볼 수 없기 때문이다. 저장소의 4단계 평가(`A2UI_POC_DESIGN.md` 20절)도 이 파일 그대로 진행했다.
2. **LLM 답에서 메시지를 꺼내 프론트로 보낸다.** 프롬프트는 답을 ` ```jsonl ` 코드 블록 하나로 내라고 한다. 블록 안의 줄을 그대로 보내면 프론트의 `host.apply()`가 받는다.
3. **프론트에서 온 메시지를 처리한다.**
   - `action`: 버튼을 누르면 `{ "version": "1.0", "action": { "name": "submit_application", "surfaceId", "sourceComponentId", "timestamp", "context": { ... } } }` 메시지가 온다. `context`에는 에이전트가 정한 입력값이 들어 있다. 실제 처리(저장, 조회)는 서버 코드가 하고, 화면을 바꿀 때는 결과를 LLM 에 다시 넘겨 `updateDataModel`, `updateComponents`를 받는다.
   - `callAgentFunction`: LLM 이 카탈로그에 없는 함수 이름을 쓰면 렌더러가 그 호출을 에이전트로 보낸다(v1.0 규칙). 서버에 그런 함수가 없으면 `agentFunctionResponse`에 `UNKNOWN_FUNCTION` 오류를 담아 **반드시** 돌려준다(스펙 MUST). 돌려주지 않으면 그 자리가 빈 채로 남는다.
   - `error`: 렌더러 오류다. 기록하고, 필요하면 LLM 에 알려 화면을 다시 만들게 한다.
4. **보내기 전에 검사하고, 틀리면 한 번 다시 쓰게 한다.** 아래 "거절되면 다시 쓰게 하기"에 예시가 있다.

````js
// Node 서버 예시. 파일은 패키지에서 읽는다(Python 등 다른 언어도 같은 파일을 읽으면 된다)
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const SYSTEM_PROMPT = readFileSync(require.resolve('@mobigen/rnd-design-system/a2ui/system-prompt.md'), 'utf8')

// LLM 답에서 jsonl 블록만 꺼낸다
function extractJsonl(text) {
  const match = text.match(/```(?:jsonl|json)?\s*\n([\s\S]*?)```/)
  return (match ? match[1] : text).trim()
}
````

Python 서버도 같은 파일을 읽는다. 서버 저장소에 `node_modules`가 없으면 배포할 때 `system-prompt.md`를 서버로 복사하고 경로를 `A2UI_SYSTEM_PROMPT`로 준다. 패키지를 올릴 때마다 복사본도 바꿔야 평가한 프롬프트와 어긋나지 않는다.

````python
import json
import os
import re
from pathlib import Path

# 프론트 저장소의 node_modules 에서 읽거나, 배포할 때 서버로 복사한 파일 경로를 환경 변수로 준다
PROMPT_PATH = Path(
    os.environ.get(
        "A2UI_SYSTEM_PROMPT",
        "node_modules/@mobigen/rnd-design-system/a2ui/catalog/system-prompt.md",
    )
)
SYSTEM_PROMPT = PROMPT_PATH.read_text(encoding="utf-8")

MESSAGE_KINDS = {"createSurface", "updateComponents", "updateDataModel", "deleteSurface"}
JSONL_BLOCK = re.compile(r"```(?:jsonl|json)?\s*\n([\s\S]*?)```")


def extract_messages(text: str) -> list:
    """LLM 답에서 jsonl 블록을 꺼내 메시지 목록으로 바꾼다. 형식이 틀리면 ValueError."""
    match = JSONL_BLOCK.search(text)
    body = match.group(1) if match else text
    messages = []
    for number, line in enumerate(body.splitlines(), start=1):
        line = line.strip()
        if not line:
            continue
        try:
            message = json.loads(line)
        except json.JSONDecodeError as error:
            raise ValueError(f"{number}번째 줄을 읽을 수 없습니다: {error}") from error
        # 최소 검사만 한다. 전체 스키마 검사는 프론트 렌더러가 한다
        if message.get("version") != "1.0" or not MESSAGE_KINDS & message.keys():
            raise ValueError(f"{number}번째 줄이 A2UI v1.0 메시지가 아닙니다")
        messages.append(message)
    return messages


def handle_renderer_message(message: dict):
    """프론트에서 온 메시지를 처리한다. 프론트로 바로 돌려줄 메시지가 있으면 돌려준다."""
    if "action" in message:
        action = message["action"]
        name, context = action["name"], action.get("context", {})
        if name == "submit_room_booking":
            ...  # context["date"] 등으로 예약을 저장하고, 결과를 LLM 에 넘겨 화면 수정 메시지를 받는다
    elif "callAgentFunction" in message:
        # 서버 쪽 함수를 두지 않으므로 모두 UNKNOWN_FUNCTION 으로 답한다(스펙상 반드시 응답해야 한다)
        call = message["callAgentFunction"]
        return {
            "version": "1.0",
            "agentFunctionResponse": {
                "functionCallId": call["functionCallId"],
                "error": {"code": "UNKNOWN_FUNCTION", "message": f"{call['callFunction'].get('@call')} 함수는 없습니다."},
            },
        }
    elif "error" in message:
        ...  # code, message 를 기록한다. 필요하면 LLM 에 알려 화면을 다시 만들게 한다
    return None
````

- Python 예시는 3.9 이상에서 동작한다. 외부 패키지가 필요 없다.
- `extract_messages`는 버전과 메시지 종류만 본다. 속성까지 보는 v1.0 스키마 검사는 Node(`@a2ui/web_core/v1_0`)에만 있다. Python 에서 같은 검사를 하려면 A2UI 저장소의 JSON Schema 를 쓰는 방법을 따로 확인해야 한다(**확인 필요**).

- 시스템 프롬프트는 약 5만 5천 자(작성 예시 포함)로 요청마다 같다. 쓰는 LLM API 가 프롬프트 캐시를 지원하면 켠다.
- 기존 화면을 고치게 할 때는 지금 보이는 메시지(또는 surfaceId 와 데이터 모델)를 사용자 메시지에 함께 넣는다. 평가 시나리오 10번(`eval/a2ui/scenarios.mjs`)이 예시다.
- 렌더러가 보내는 metadata(지원 카탈로그, 데이터 모델)는 위 "에이전트로 보내는 metadata"를 본다.
- Node 서버도 `callAgentFunction`을 받으면 Python 예시와 같은 `agentFunctionResponse`를 프론트로 돌려준다. 프론트는 받은 메시지를 `host.apply()`에 넣는다.

### 거절되면 다시 쓰게 하기

LLM 이 카탈로그 밖 컴포넌트를 쓰거나 형식을 틀리면 프론트는 그 부분을 오류로 표시하는 데서 끝난다. 서버에서 먼저 검사하고, 틀리면 사유와 원래 답을 LLM 에 돌려주어 한 번 다시 쓰게 한다. 검사는 프론트와 같은 코어(`a2ui/core`)를 Node 에서 돌려서 한다.

````js
import { AgentToRendererMessageSchema } from '@a2ui/web_core/v1_0'
import { createA2uiHost } from '@mobigen/rnd-design-system/a2ui/core'

// 대화마다 하나씩 둔다. 프론트와 같은 메시지를 받아, 카탈로그 밖 컴포넌트나 잘못된 값을 서버에서 먼저 찾는다
export function createChecker() {
  let problems = []
  const probe = createA2uiHost({
    send: (m) => m.error && problems.push(`${m.error.code}: ${m.error.message}`),
    rejectUnknownComponents: true
  })
  return async function check(jsonl) {
    problems = []
    const messages = []
    jsonl.split('\n').forEach((line, i) => {
      if (!line.trim()) return
      try {
        const message = JSON.parse(line)
        const result = AgentToRendererMessageSchema.safeParse(message)
        if (result.success) messages.push(message)
        else problems.push(`${i + 1}번째 줄: ${result.error.issues.map((x) => `${x.path.join('.')} ${x.message}`).join(', ')}`)
      } catch (error) {
        problems.push(`${i + 1}번째 줄: JSON 이 아닙니다 (${error.message})`)
      }
    })
    if (!problems.length) {
      try {
        probe.apply(messages)
      } catch (error) {
        problems.push(error.message)
      }
      // 호스트는 오류 메시지를 다음 틱에 보낸다
      await new Promise((resolve) => setTimeout(resolve, 0))
    }
    return { messages, problems }
  }
}

// 틀리면 사유와 원래 답을 LLM 에 돌려주고 한 번만 다시 쓰게 한다. callLlm 은 과제의 LLM 호출 함수다
export async function generateUi(callLlm, history, check) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const text = await callLlm(history)
    const { messages, problems } = await check(extractJsonl(text))
    if (!problems.length) return messages
    history = [
      ...history,
      { role: 'assistant', content: text },
      { role: 'user', content: `아래 문제로 화면을 그릴 수 없습니다.\n${problems.join('\n')}\n\n고친 jsonl 블록 하나만 다시 보내 주세요.` }
    ]
  }
  throw new Error('A2UI 메시지를 만들지 못했습니다.')
}

function extractJsonl(text) {
  const match = text.match(/```(?:jsonl|json)?\s*\n([\s\S]*?)```/)
  return (match ? match[1] : text).trim()
}
````

- 검사용 호스트(`createChecker`)는 대화마다 하나 둔다. 앞서 보낸 화면이 있어야 `updateDataModel`, `updateComponents`를 검사할 수 있다.
- 다시 쓰기는 한 번만 한다. 두 번째도 틀리면 오류를 사용자에게 알리고 멈춘다. 같은 실수를 되풀이하는 경우가 많아 횟수를 늘려도 나아지지 않는 편이다.
- 여러 줄 중 일부만 처리된 뒤 오류가 나면 검사용 호스트와 프론트의 상태가 달라질 수 있다. 이때는 검사용 호스트를 새로 만들고 지금 화면의 메시지를 다시 넣는다(**확인 필요**: 자주 생기는지 측정하지 않았다).
- Python 서버는 이 검사를 그대로 쓸 수 없다. `extract_messages`의 `ValueError`를 같은 방식으로 LLM 에 돌려주고, 카탈로그 검사는 프론트에 맡긴다.

## 알려진 한계

- 카탈로그는 17종이다. 목록과 속성은 `catalog.json`에서 확인한다. 공식 Basic Catalog 중 `Image`, `Icon`, `Video`, `AudioPlayer`, `List`는 없다.
- `DateTimeInput`에 시간이 들어가면 브라우저 기본 입력(`time`, `datetime-local`)으로 그린다. 디자인 시스템에 시간 선택 컴포넌트가 없어서다. 모양은 브라우저마다 다르다.
- web_core 0.18.0의 `required`는 `null`에 `EXPRESSION_ERROR`를 낸다. 빈 값은 `''`, `[]`, `false`로 둔다.
- Vue 화면 자동 검사는 없다. 저장소의 `npm run check:a2ui`는 코어(메시지 처리, 바인딩, 검사, 송신 형식)만 확인한다.
