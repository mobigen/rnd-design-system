// 확인 화면의 "예시 요청". 요청 글과, 그 글로 LLM 이 실제로 만든 A2UI 메시지(jsonl)를 짝지어 둔다.
// 확인 화면에서 LLM 을 부르지 않고 "이런 요청을 하면 이런 화면이 나온다" 를 보여 주려는 것이다.
// 요청 글은 eval/a2ui/scenarios.mjs, 결과는 eval/a2ui/outputs/subagent-opus-5-5-r4 에서 복사했다.
// 평가 결과 폴더는 다시 돌리면 바뀌거나 지워질 수 있어 참조하지 않고 복사해 둔다.
import roomBooking from './01-room-booking.jsonl?raw'
import projectTable from './02-project-table.jsonl?raw'
import incidentReport from './05-incident-report.jsonl?raw'
import trainingJob from './07-training-job.jsonl?raw'

export const SAMPLE_MODEL = 'Claude Opus 5.5'

export const samples = [
  {
    key: 'room-booking',
    label: '회의실 예약',
    request:
      '회의실 예약 화면을 만들어 줘. 회의 날짜(예: 2026-12-24), 시작 시간, 참석 인원(숫자), 회의 목적(여러 줄)을 입력받고 예약 버튼을 누르면 요청을 보내야 해. 날짜, 시간, 인원은 필수야.',
    jsonl: roomBooking
  },
  {
    key: 'project-table',
    label: '과제 목록 표',
    request:
      '진행 중인 과제 목록을 표로 보여 줘. 과제 A(담당 홍길동, 진행률 70%), 과제 B(담당 김연구, 35%), 과제 C(담당 홍길동, 90%)가 있어. 하나를 골라 "상세 보기"를 누르면 고른 과제 코드를 보내 줘.',
    jsonl: projectTable
  },
  {
    key: 'incident-report',
    label: '장애 신고',
    request:
      '장애 신고 폼을 만들어 줘. 심각도(긴급, 높음, 보통, 낮음 중 하나), 증상 설명(필수, 여러 줄), 연락받을 이메일(선택)을 받아. 제출하면 신고를 보내.',
    jsonl: incidentReport
  },
  {
    key: 'training-job',
    label: '학습 작업 상세',
    request:
      '모델 학습 작업 상세 화면을 만들어 줘. 작업 이름은 "문서 분류 v3", 상태는 실행 중이야. 개요, 설정, 로그를 탭으로 나눠서 보여 주고, 개요에는 시작 시각 2026-12-20 09:00 과 진행률 42%, 설정에는 학습률 0.0003 과 배치 크기 32, 로그에는 최근 메시지 "epoch 4 완료"를 보여 줘. 작업 중지 버튼도 있어야 해.',
    jsonl: trainingJob
  }
]
