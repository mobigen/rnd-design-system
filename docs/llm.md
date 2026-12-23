# LLM으로 화면 만들기

Claude Code 같은 코딩 도구가 디자인 시스템 컴포넌트와 토큰을 지켜 Vue 화면 코드를 만들게 하는 방법입니다.

<div class="steps">

### 패키지 설치

[Installation](getting-started.md) 대로 설치합니다. LLM 이 읽는 안내(`ai/`)는 패키지에 들어 있습니다.

### 지침 파일에 붙여 넣기

과제 저장소 루트의 `CLAUDE.md`(Claude Code) 또는 `AGENTS.md`(Codex, Cursor 등)에 넣습니다.

```markdown
## UI 작업

이 프로젝트의 화면은 디자인 시스템 `@mobigen/rnd-design-system` 으로 만든다.

- 화면, 컴포넌트, 스타일을 만들거나 고치기 전에 `node_modules/@mobigen/rnd-design-system/ai/README.md` 를 읽고 안내된 순서를 따른다.
- 디자인 시스템 컴포넌트와 토큰으로 안 되는 것을 직접 만들었으면 `docs/DS_GAPS.md` 에 기록한다. 형식은 `ai/rules.md` 의 "시스템에 없는 것" 에 있다.
- 작업을 끝내기 전에 화면을 실제로 띄워 보고 `ai/checklist.md` 의 항목을 하나씩 확인한다.
- 디자인 시스템을 바꾸려고 `node_modules` 를 고치지 않는다.
```

### 화면 요청

[화면 예시](patterns/index.md) 하나를 짚어 주면 배치가 더 정확해집니다.

```text
목록 화면 예시를 기준으로 과제 목록 화면을 만들어 줘.
- 표 열: 과제 코드, 과제명, 책임자, 상태
- 검색 결과가 없으면 빈 상태 안내를 보여 줘
```

</div>

## 결과 점검

LLM 은 패키지의 `ai/checklist.md` 로 스스로 점검합니다. 사람이 결과를 볼 때는 아래 일곱 가지부터 봅니다.

<GuideVisual kind="llm-checks" />

## A2UI 와 다른 점

| | LLM으로 화면 만들기 | [A2UI](a2ui.md) |
| --- | --- | --- |
| LLM 이 일하는 때 | 개발할 때 | 서비스 실행 중, 요청마다 |
| 결과물 | Vue 코드 | 화면 메시지(JSON) |
| 맞는 화면 | 일반 업무 화면 전부 | 채팅형 에이전트, 구성이 매번 바뀌는 결과 화면 |
