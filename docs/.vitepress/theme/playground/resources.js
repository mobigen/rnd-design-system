/* AResourceList 문서의 옵션 패널과 예시가 함께 쓰는 자원 목록 */
export const resources = [
  {
    id: 'ocr',
    type: 'dataset',
    title: '공공문서 OCR 학습 데이터셋',
    description: '행정 문서 스캔본과 글자 위치 라벨. 서식 32종을 고르게 담았습니다.',
    format: 'Parquet',
    status: { label: '공개', tone: 'success' },
    stats: [
      { label: '행', value: '128,400' },
      { label: '컬럼', value: '12' },
      { label: '용량', value: '48 GB' }
    ],
    fields: [
      { name: 'doc_id', type: 'text' },
      { name: 'page_no', type: 'number' },
      { name: 'bbox', type: 'json' },
      { name: 'created_at', type: 'date' }
    ],
    fieldCount: 12,
    owner: { name: '김하늘' },
    updated: '2일 전'
  },
  {
    id: 'civil-log',
    type: 'table',
    title: '민원 접수 이력',
    description: '전국 지자체 민원 접수와 처리 결과. 매일 새벽에 원본과 맞춥니다.',
    format: 'PostgreSQL',
    private: true,
    status: { label: '동기화', tone: 'info' },
    stats: [
      { label: '행', value: '2.1M' },
      { label: '컬럼', value: '18' },
      { label: '갱신', value: '매일' }
    ],
    fields: [
      { name: 'receipt_id', type: 'number' },
      { name: 'category', type: 'text' },
      { name: 'region', type: 'geo' },
      { name: 'received_at', type: 'date' },
      { name: 'closed', type: 'boolean' }
    ],
    fieldCount: 18,
    owner: { name: '이도윤' },
    updated: '1시간 전'
  },
  {
    id: 'summary',
    type: 'model',
    title: '문서 요약 모델 v2',
    description: '한국어 행정 문서를 세 문장으로 요약합니다.',
    format: 'PyTorch',
    status: { label: '학습 중', tone: 'warning' },
    stats: [
      { label: '파라미터', value: '1.3B' },
      { label: 'ROUGE-L', value: '0.47' },
      { label: '용량', value: '2.4 GB' }
    ],
    owner: { name: '박서진' },
    updated: '어제'
  },
  {
    id: 'civil-api',
    type: 'api',
    title: '민원 분류 API',
    description: '민원 글을 24개 유형으로 나눠 돌려줍니다.',
    format: 'REST',
    status: { label: '운영', tone: 'success' },
    stats: [
      { label: '엔드포인트', value: '6' },
      { label: '일 호출', value: '3,120' },
      { label: '응답', value: '120ms' }
    ],
    owner: { name: '최유나' },
    updated: '5일 전'
  },
  {
    id: 'weather',
    type: 'file',
    title: '기상 관측 원본',
    description: '관측소 10분 단위 기온과 강수량 원본 파일 묶음',
    format: 'CSV',
    private: true,
    status: { label: '보관', tone: 'neutral' },
    stats: [
      { label: '파일', value: '2,184' },
      { label: '컬럼', value: '9' },
      { label: '용량', value: '310 GB' }
    ],
    fields: [
      { name: 'station_id', type: 'number' },
      { name: 'observed_at', type: 'date' },
      { name: 'temp', type: 'number' },
      { name: 'location', type: 'geo' }
    ],
    fieldCount: 9,
    owner: { name: '정민호' },
    updated: '3주 전'
  }
]
