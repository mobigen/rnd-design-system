# A2UI Vue 렌더러 스파이크

`@a2ui/web_core`를 Vue 3에서 쓸 수 있는지 확인한 0단계 스파이크다. 결과와 판단은 저장소 루트의 `A2UI_POC_DESIGN.md` 16절에 있다.

패키지 배포 대상이 아니다. PoC 1단계에서 정식 위치로 옮기면 이 폴더는 지운다.

## 실행

Node 18 이상이 필요하다.

```bash
npm install
npm run dev
```

`http://localhost:5195` 에서 왼쪽 버튼으로 목 에이전트 시나리오를 차례로 적용한다. 오른쪽에 렌더러가 에이전트로 보내는 메시지(action, error)와 데이터 모델이 보인다.

## 구성

| 파일 | 역할 |
| --- | --- |
| `src/a2ui/catalog.js` | rnd 카탈로그 (기본 카탈로그 API 10종 + `Alert`, `Badge`) |
| `src/a2ui/signals.js` | web_core signal → Vue ref |
| `src/a2ui/A2uiSurface.js` | surface 하나를 그린다 (`NodeResolver`) |
| `src/a2ui/A2uiNode.js` | 노드 하나를 그린다 |
| `src/a2ui/registry.js` | A2UI 타입 → 디자인 시스템 컴포넌트 변환표 |
| `src/fixtures.js` | 목 에이전트 시나리오 |
