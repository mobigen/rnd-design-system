# 과제 프로젝트에 연결하기

과제 프로젝트의 LLM이 화면을 만들 때 이 안내를 읽도록, 과제 저장소 루트의 지침 파일에 아래 내용을 붙여 넣는다.

- Claude Code: `CLAUDE.md`
- 그 밖의 도구(Codex, Cursor 등): `AGENTS.md`. 도구마다 읽는 파일 이름이 다르므로 확인 필요.

## 붙여 넣을 내용

```markdown
## UI 작업

이 프로젝트의 화면은 디자인 시스템 `@mobigen/rnd-design-system` 으로 만든다.

- 화면, 컴포넌트, 스타일을 만들거나 고치기 전에 `node_modules/@mobigen/rnd-design-system/ai/README.md` 를 읽고 안내된 순서를 따른다.
- 디자인 시스템 컴포넌트와 토큰으로 안 되는 것을 직접 만들었으면 `docs/DS_GAPS.md` 에 기록한다. 형식은 `ai/rules.md` 의 "시스템에 없는 것" 에 있다.
- 작업을 끝내기 전에 화면을 실제로 띄워 보고 `ai/checklist.md` 의 항목을 하나씩 확인한다.
- 디자인 시스템을 바꾸려고 `node_modules` 를 고치지 않는다.
```

Claude Code 에서는 아래 줄을 더하면 규칙 파일이 대화 시작 때 자동으로 읽힌다. 패키지를 설치하기 전이라 파일이 없을 때의 동작은 확인 필요.

```markdown
@node_modules/@mobigen/rnd-design-system/ai/rules.md
```

## 버전을 올렸을 때

안내 문서도 패키지 버전과 함께 바뀐다. 붙여 넣은 내용은 경로만 가리키므로 고칠 필요가 없다.
