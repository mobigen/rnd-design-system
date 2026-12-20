# A2UI LLM 평가 결과: subagent-opus-5-5-r3

`node scripts/eval-a2ui.mjs` 가 만든 파일이다. 사람 평가 칸은 직접 채운다.

| 항목 | 값 |
| --- | --- |
| JSON 형식 통과 | 10/10 |
| v1.0 스키마 통과 | 10/10 |
| 처리, 렌더 오류 없음 | 10/10 |
| 규칙 위반 합계 | 1건 |
| 스키마, 렌더, 규칙 모두 통과 | 9/10 |
| 시나리오 기대 조건 미달 | 0건 |

| 시나리오 | 메시지 | 컴포넌트 | 스키마 | 렌더 | 규칙 위반 | 기대 미달 | 사람 평가 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01-room-booking | 1 | 11 | 통과 | 통과 | 0 | 0 |  |
| 02-project-table | 1 | 8 | 통과 | 통과 | 0 | 0 |  |
| 03-notification-settings | 1 | 10 | 통과 | 통과 | 0 | 0 |  |
| 04-leave-result | 1 | 14 | 통과 | 통과 | 0 | 0 |  |
| 05-incident-report | 1 | 10 | 통과 | 통과 | 0 | 0 |  |
| 06-dataset-request | 1 | 9 | 통과 | 통과 | 0 | 0 |  |
| 07-training-job | 1 | 19 | 통과 | 통과 | 1 | 0 |  |
| 08-survey | 1 | 11 | 통과 | 통과 | 0 | 0 |  |
| 09-gpu-usage-chart | 1 | 7 | 통과 | 통과 | 0 | 0 |  |
| 10-update-progress | 2 | 7 | 통과 | 통과 | 0 | 0 |  |

## 상세

### 01-room-booking

- 지적 없음

### 02-project-table

- 지적 없음

### 03-notification-settings

- 지적 없음

### 04-leave-result

- 지적 없음

### 05-incident-report

- 지적 없음

### 06-dataset-request

- 지적 없음

### 07-training-job

- R17 되돌릴 수 없는 동작 stop_training_job 의 버튼 stop 에 danger 나 confirm 이 없다

### 08-survey

- 지적 없음

### 09-gpu-usage-chart

- 지적 없음

### 10-update-progress

- 지적 없음
