export const QUESTIONS = [
  {
    id: 'q1',
    text: '새 프로젝트를 시작하면 동료들과 아이스브레이킹부터 하며 기운을 띄운다.',
    axis: 'EI',
    options: [
      { label: '그렇다', value: 'E' },
      { label: '아니다', value: 'I' }
    ]
  },
  {
    id: 'q2',
    text: '새 기능을 구상할 때 구체적인 화면/버튼/흐름이 먼저 떠오른다.',
    axis: 'SN',
    options: [
      { label: '그렇다', value: 'S' },
      { label: '아니다', value: 'N' }
    ]
  },
  {
    id: 'q3',
    text: '회의에서는 감정보다 논리와 근거가 우선이라고 생각한다.',
    axis: 'TF',
    options: [
      { label: '그렇다', value: 'T' },
      { label: '아니다', value: 'F' }
    ]
  },
  {
    id: 'q4',
    text: '스프린트 시작 전에 세부 체크리스트와 일정을 먼저 만든다.',
    axis: 'JP',
    options: [
      { label: '그렇다', value: 'J' },
      { label: '아니다', value: 'P' }
    ]
  },
  {
    id: 'q5',
    text: '문제가 생기면 혼자 오래 파기보다 바로 동료에게 도움을 요청한다.',
    axis: 'EI',
    options: [
      { label: '그렇다', value: 'E' },
      { label: '아니다', value: 'I' }
    ]
  },
  {
    id: 'q6',
    text: '새 프레임워크는 원리 문서보다 샘플 코드를 먼저 돌려본다.',
    axis: 'SN',
    options: [
      { label: '그렇다', value: 'S' },
      { label: '아니다', value: 'N' }
    ]
  },
  {
    id: 'q7',
    text: '코드 리뷰에서 공감 표현보다 개선 포인트를 직설적으로 남기는 편이다.',
    axis: 'TF',
    options: [
      { label: '그렇다', value: 'T' },
      { label: '아니다', value: 'F' }
    ]
  },
  {
    id: 'q8',
    text: '계획이 바뀌면 즉흥적으로 우선순위를 새로 짜며 유연하게 대응한다.',
    axis: 'JP',
    options: [
      { label: '그렇다', value: 'P' },
      { label: '아니다', value: 'J' }
    ]
  },
  {
    id: 'q9',
    text: '아키텍처를 생각할 때 장기적 가능성과 추상화가 더 흥미롭다.',
    axis: 'SN',
    options: [
      { label: '그렇다', value: 'N' },
      { label: '아니다', value: 'S' }
    ]
  },
  {
    id: 'q10',
    text: '행사/밋업 후에는 반드시 혼자만의 충전 시간이 필요하다.',
    axis: 'EI',
    options: [
      { label: '그렇다', value: 'I' },
      { label: '아니다', value: 'E' }
    ]
  }
]

export const ALL_TYPES = [
  'INTJ','INTP','ENTJ','ENTP',
  'INFJ','INFP','ENFJ','ENFP',
  'ISTJ','ISFJ','ESTJ','ESFJ',
  'ISTP','ISFP','ESTP','ESFP'
]

export const TYPE_SUMMARY = {
  INTJ: '전략가형 개발자: 구조화와 장기적 아키텍처 설계에 강점.',
  INTP: '탐구자형 개발자: 개념 설계와 문제 분해, 실험적 시도 선호.',
  ENTJ: '지휘관형 개발자: 목표 주도, 명확한 책임과 성과 지향.',
  ENTP: '발명가형 개발자: 빠른 프로토타이핑과 대안 탐색의 달인.',
  INFJ: '통찰가형 개발자: 사용자 가치와 방향성에 깊은 관심.',
  INFP: '이상가형 개발자: 의미 있는 제품과 깔끔한 코드에 집착.',
  ENFJ: '조정가형 개발자: 팀 조율, 멘토링, 협업 시너지 극대화.',
  ENFP: '활동가형 개발자: 창의적 발상과 자율적 실험을 즐김.',
  ISTJ: '관리자형 개발자: 신뢰성, 품질, 운영 안정성의 수호자.',
  ISFJ: '수호자형 개발자: 서비스 품질과 사용자 배려에 헌신.',
  ESTJ: '실행가형 개발자: 프로세스 정립과 스케일 운영에 강함.',
  ESFJ: '케어테이커형 개발자: 커뮤니케이션과 팀 문화에 기여.',
  ISTP: '장인형 개발자: 성능 최적화, 디버깅에 탁월한 문제 해결사.',
  ISFP: '감성 장인형 개발자: 감각적 UI/UX와 디테일에 강점.',
  ESTP: '활동가형 엔지니어: 현장 대응, 빠른 실험과 실행에 강함.',
  ESFP: '에너자이저 개발자: 팀 사기 진작, 유저 피드백 수집 강점.'
}

const ADJECTIVES = [
  '보들보들','말랑말랑','포근포근','몽글몽글','반짝반짝','뽀짝뽀짝','살랑살랑','콩닥콩닥','토실토실','쫀득쫀득',
  '보송보송','아기자기','두근두근','깨끗깔끔','톡톡튀는','달달한','상큼상큼','도톰도톰','귀욤귀욤','큐티큐티',
  '솜사탕','젤리같은','별빛가득','달빛가득','솜뭉치','푸딩같은','말캉한','새근새근','몽환적인','폭신폭신',
  '쑥스런','깜찍한','사르르','보들한','편안한','싱그런','반짝이는','사랑스런','상냥한','귀여운',
  '포근한','달콤한','상큼한','말캉말캉','몽글한','촘촘한','포동포동','포슬포슬','몽실몽실','살포시'
]

const NOUNS = [
  '코드요정','커밋요정','버그헌터','픽셀장인','알고리즘토끼','깃고양이','브랜치펭귄','푸시수달','머지곰돌','릴리즈너구리',
  '리팩토링토끼','타입가드냥','제너릭판다','모듈여우','훅스햄찌','렌더펭귄','상태머법사','테스트요정','CI판다','CD펭귄',
  '쿼리너비','인덱스수달','캐시부엉이','디버그두더지','로그너구리','옵저버토끼','이벤트고양이','파이프라인곰','스키마펭귄','노드너구리',
  '리액트토끼','넥스트여우','뷰펭귄','스벨트수달','프론트펭귄','백엔드곰','풀스택여우','데브옵스판다','클라우드수달','컨테이너고양이',
  '쿠버너구리','도커펭귄','API요정','웹소켓토끼','렌더링여우','최적화수달','성능곰돌','접근성펭귄','보안토끼','암호화여우'
]

function hashToIndex(str, mod) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)
  }
  return Math.abs(h) % mod
}

export function generateNicknameForType(mbti) {
  // 100가지 조합 이상 보장: 50 x 50 = 2500 조합 풀에서 1건 선택
  const seed = `${mbti}-${new Date().toDateString()}`
  const a = ADJECTIVES[hashToIndex(seed + '-adj', ADJECTIVES.length)]
  const b = NOUNS[hashToIndex(seed + '-noun', NOUNS.length)]
  return `${a} ${b}`
}

export function summarizeDeveloperFuture(mbti) {
  const base = TYPE_SUMMARY[mbti] || '다양한 상황에 맞춰 성장할 개발자.'
  const addendum = {
    J: ' 체계적 실천으로 신뢰받는 결과를 꾸준히 만든다.',
    P: ' 유연한 탐색으로 혁신적 시도를 이끌어낸다.'
  }
  const jp = mbti[3]
  return base + (addendum[jp] || '')
}

export function calculateType(answers) {
  // answers: { qid: 'E'|'I'|'S'|'N'|'T'|'F'|'J'|'P' }
  const score = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 }
  for (const val of Object.values(answers)) {
    if (score[val] != null) score[val]++
  }
  const EI = (score.E >= score.I) ? 'E' : 'I'
  const SN = (score.S >= score.N) ? 'S' : 'N'
  const TF = (score.T >= score.F) ? 'T' : 'F'
  const JP = (score.J >= score.P) ? 'J' : 'P'
  return `${EI}${SN}${TF}${JP}`
}


