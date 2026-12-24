/* ANotificationList 문서의 옵션 패널과 예시가 함께 쓰는 알림 목록 */
import { CalendarClock, FileCheck2, FileWarning, MessageSquare, Receipt } from '@lucide/vue'

export const notifications = [
  {
    id: 1,
    tab: 'mine',
    group: '오늘',
    who: '박서준',
    avatar: '/avatar-sample.jpg',
    text: '님이 사업비 집행 내역을 올렸습니다',
    time: '10분 전',
    icon: Receipt,
    target: '의료 영상 판독 보조 AI 실증',
    meta: 'RS-2024-00412 · 2분기 집행',
    unread: true
  },
  {
    id: 2,
    tab: 'mine',
    group: '오늘',
    who: '평가 일정',
    text: '중간 평가가 9일 남았습니다',
    time: '1시간 전',
    icon: CalendarClock,
    target: '의료 영상 판독 보조 AI 실증',
    meta: 'RS-2024-00412 · 평가 D-9',
    unread: true
  },
  {
    id: 3,
    tab: 'mine',
    group: '이번 주',
    who: '최유진',
    text: '님이 협약 변경을 승인했습니다',
    time: '어제',
    icon: FileCheck2,
    target: '공공문서 표 구조 인식 모델 개발',
    meta: 'RS-2025-00087 · 3차년도 협약',
    unread: false
  },
  {
    id: 4,
    tab: 'watch',
    group: '오늘',
    who: '한도윤',
    text: '님이 연차 보고서에 의견을 남겼습니다',
    time: '3시간 전',
    icon: MessageSquare,
    target: '제조 설비 이상 탐지 플랫폼',
    meta: 'RS-2023-00951 · 보고서 검토',
    unread: true
  },
  {
    id: 5,
    tab: 'watch',
    group: '이전',
    who: '보고서 기한',
    text: '연차 보고서 제출 기한이 지났습니다',
    time: '3일 전',
    icon: FileWarning,
    target: '제조 설비 이상 탐지 플랫폼',
    meta: 'RS-2023-00951 · 제출 지연',
    unread: false
  }
]

export const notificationTabs = [
  { value: 'mine', label: '나에게 온 알림' },
  { value: 'watch', label: '관찰 중인 과제' }
]
