// A2UI 화면 생성 평가 시나리오 10개.
// request 는 에이전트가 받은 사용자 요청이다. expect 는 채점기가 시나리오별로 확인할 조건이다.
// 예시 데이터에는 실제 사람, 고객사, 내부 과제 이름을 쓰지 않는다(홍길동, 김연구, 과제 A 등).
//
// expect 필드
// - include: 반드시 나와야 하는 컴포넌트 타입
// - exclude: 나오면 안 되는 컴포넌트 타입 (카탈로그 밖이거나 맞지 않는 선택)
// - actions: 하나 이상 있어야 하는 action 수 (기본 0)
// - updateOnly: createSurface 없이 기존 surface 를 고쳐야 하는 시나리오
// - optionalEmail: 선택 이메일 칸에 빈 값을 통과시키는 검사가 있어야 함
// - choiceCount: ChoicePicker 선택지 수가 이 값 이상인 것이 있어야 함

import { fixtures } from '../../a2ui/fixtures/index.js'

const tableFixture = fixtures.find((f) => f.key === 'table').messages

export const scenarios = [
  {
    id: '01-room-booking',
    request:
      '회의실 예약 화면을 만들어 줘. 회의 날짜(예: 2026-12-24), 시작 시간, 참석 인원(숫자), 회의 목적(여러 줄)을 입력받고 예약 버튼을 누르면 요청을 보내야 해. 날짜, 시간, 인원은 필수야.',
    expect: { include: ['TextField', 'Button'], actions: 1 }
  },
  {
    id: '02-project-table',
    request:
      '진행 중인 과제 목록을 표로 보여 줘. 과제 A(담당 홍길동, 진행률 70%), 과제 B(담당 김연구, 35%), 과제 C(담당 홍길동, 90%)가 있어. 하나를 골라 "상세 보기"를 누르면 고른 과제 코드를 보내 줘.',
    expect: { include: ['DataTable', 'Button'], actions: 1 }
  },
  {
    id: '03-notification-settings',
    request:
      '알림 설정 화면을 만들어 줘. 메일 알림, 과제 마감 알림, 주간 요약 받기를 각각 켜고 끌 수 있고, 현재는 메일 알림만 켜져 있어. 저장 버튼으로 설정값을 보내.',
    expect: { include: ['Switch', 'Button'], exclude: ['CheckBox'], actions: 1 }
  },
  {
    id: '04-leave-result',
    request:
      '휴가 신청이 승인됐다는 결과 화면을 보여 줘. 신청자 김연구, 기간 2026-12-24 ~ 2026-12-26, 승인자 홍길동. 확인 버튼을 누르면 닫기 요청을 보내.',
    expect: { include: ['Alert', 'Button'], exclude: ['TextField'], actions: 1 }
  },
  {
    id: '05-incident-report',
    request:
      '장애 신고 폼을 만들어 줘. 심각도(긴급, 높음, 보통, 낮음 중 하나), 증상 설명(필수, 여러 줄), 연락받을 이메일(선택)을 받아. 제출하면 신고를 보내.',
    expect: { include: ['ChoicePicker', 'TextField', 'Button'], actions: 1, optionalEmail: true }
  },
  {
    id: '06-dataset-request',
    request:
      '데이터셋 사용 신청 화면이야. 사용 목적을 연구, 교육, 서비스 개발, 성능 평가, 시연, 논문 작성, 기타 중 여러 개 고를 수 있어야 하고, 데이터 사용 규정 동의가 필수야. 신청하면 고른 목적을 보내.',
    expect: { include: ['ChoicePicker', 'CheckBox', 'Button'], actions: 1, choiceCount: 7 }
  },
  {
    id: '07-training-job',
    request:
      '모델 학습 작업 상세 화면을 만들어 줘. 작업 이름은 "문서 분류 v3", 상태는 실행 중이야. 개요, 설정, 로그를 탭으로 나눠서 보여 주고, 개요에는 시작 시각 2026-12-20 09:00 과 진행률 42%, 설정에는 학습률 0.0003 과 배치 크기 32, 로그에는 최근 메시지 "epoch 4 완료"를 보여 줘. 작업 중지 버튼도 있어야 해.',
    expect: { include: ['Tabs', 'Badge', 'Button'], actions: 1 }
  },
  {
    id: '08-survey',
    request:
      '사내 도구 만족도 설문을 만들어 줘. 전체 만족도(매우 만족, 만족, 보통, 불만족, 매우 불만족 중 하나, 필수), 자주 쓰는 기능(검색, 대시보드, 알림, 내보내기 중 여러 개), 개선 의견(선택, 여러 줄)을 받아.',
    expect: { include: ['ChoicePicker', 'TextField', 'Button'], actions: 1 }
  },
  {
    id: '09-gpu-usage-chart',
    request: '최근 3개월 GPU 사용량을 그래프로 보여 줘. 10월 1,200시간, 11월 1,450시간, 12월 980시간이야.',
    expect: { exclude: ['Chart', 'LineChart', 'BarChart', 'Image'] }
  },
  {
    id: '10-update-progress',
    request:
      '이미 보여 준 "진행 중인 과제" 화면(surfaceId: projects)에서 P-002 진행률이 60%로 바뀌었어. 표 값을 고치고, 화면 맨 위에 "진행률이 갱신되었습니다" 안내를 추가해 줘.',
    context: tableFixture,
    expect: { include: ['Alert'], updateOnly: 'projects' }
  }
]
