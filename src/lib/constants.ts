export const DEFAULT_WELCOME_MESSAGE =
  '안녕하세요! 시설원예 재배 AI 어시스턴트입니다. 토마토 재배에 관한 질문이나, 이미지를 첨부하여 분석을 요청할 수 있습니다.';

export const SESSION_CLEARED_MESSAGE =
  '대화 기록이 초기화되었습니다. 새로운 질문을 해주세요.';

export const QUICK_QUESTIONS = [
  { icon: 'droplets', text: '토마토 물주기 방법은?' },
  { icon: 'thermometer', text: '토마토 적정 생육 온도는?' },
  { icon: 'bug', text: '병해충 예방법을 알려주세요' },
  { icon: 'leaf', text: '토마토 수확 시기는 언제인가요?' },
  { icon: 'sprout', text: '토마토 정식 방법이 궁금해요' },
  { icon: 'sun', text: '토마토에 필요한 일조량은?' },
];

export const IMAGE_MAX_SIZE = 1920;
export const IMAGE_QUALITY = 0.8;
export const RAG_POLL_INTERVAL = 30000;
