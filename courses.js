'use strict';

// Dates are the announced first meetings. Only the weekly pattern is shown thereafter.
const reading = ['현대시', '고전시가', '현대소설', '고전소설'].flatMap((genre, i) =>
  [1, 2].map(n => ['독서 지문의 원리 (' + (i * 2 + n) + ')', genre + ' 독해 (' + n + ')'])
);

const courses = [
  {
    id: 'classic', title: '해독제 고전', kind: '겨울방학 특강', audience: '고등부 전체',
    groups: ['junior','senior'], day: 5, start: '19:00', end: '22:00',
    period: '1~2월 · 총 8주', duration: '주 1회 3시간',
    summary: '기출 작품으로 고전시가와 고전소설을 읽는 법을 익힙니다.',
    features: [
      '평가원 기출 작품에서 주제와 표현을 찾아 고전 해석의 원리를 익힙니다.',
      '수업에서 다룬 작품을 부교재와 강사의 해설이 담긴 분석지로 다시 읽습니다.',
      '내신과 수능에서 자주 만나는 고전시가와 고전소설을 함께 공부합니다.'
    ],
    weeks: [
      ['고전시가의 주제', '사랑과 이별'],
      ['고전시가의 주제', '자연'],
      ['고전시가의 주제', '유교 사상'],
      ['고전시가의 주제와 표현', '해학과 풍자'],
      ['고전소설의 개요와 주제', '영웅 소설'],
      ['고전소설의 주제', '군담·영웅 소설'],
      ['고전소설의 주제', '가정·애정 소설'],
      ['고전소설의 주제', '판소리계 소설']
    ],
    samples: [
      ['고전시가', '규원가 · 만전춘별사 · 사미인곡 · 어부단가 · 성산별곡 · 상춘곡 · 도산십이곡 · 한거십팔곡 · 속사미인곡 · 탄궁가 · 갑민가 · 우부가'],
      ['고전소설', '김진옥전 · 이대봉전 · 정수정전 · 채봉감별곡 · 숙영낭자전 · 최척전 · 소현성록 · 정을선전 · 창선감의록 · 배비장전 · 수궁가 · 홍길동전']
    ]
  },
  {
    id: 'language', title: '해독제 화작언', kind: '겨울방학 특강', audience: '고등부 전체',
    groups: ['junior','senior'], day: 6, start: '19:00', end: '22:00',
    period: '1~2월 · 총 8주', duration: '주 1회 3시간',
    summary: '문법 개념을 정리하고 화법과 작문 기출문제를 풉니다.',
    features: [
      '내신과 수능에 공통으로 쓰이는 문법 개념을 정리합니다.',
      '단어가 만들어지는 과정과 문장의 짜임을 실제 예문에서 분석합니다.',
      '마지막 두 주에는 기출 지문으로 화법과 작문 문제를 풀어 봅니다.'
    ],
    weeks: [
      ['언어', '언어의 기본 개념 정리'],
      ['언어', '형태소와 단어 형성'],
      ['언어', '품사'],
      ['언어', '문장 성분과 문장의 짜임'],
      ['언어', '문법 요소와 음운 변동'],
      ['언어', '담화, 단어의 의미, 중세 국어'],
      ['화법과 작문', '기출 지문 학습 (1)'],
      ['화법과 작문', '기출 지문 학습 (2)']
    ]
  },
  {
    id: 'level', title: '빌드업 LEVEL Ⅰ', kind: '정규반', audience: '고3 · N수생',
    groups: ['senior','repeat'], day: 8, start: '18:30', end: '22:00',
    period: '1월~수능', duration: '주 1회 3시간 30분', warmup: true,
    summary: '예열 지문부터 주간지 점검까지, 독서와 문학의 기본기를 다집니다.',
    features: [
      '매주 수업과 연결되는 예열 지문을 30분 동안 읽습니다.',
      '독서 지문의 전개 방식과 문학 갈래별 독해 원리를 배워 문제에 적용합니다.',
      '주간지 ‘루틴’으로 복습하고 매주 학습 점검과 개인별 피드백을 받습니다.',
      '배운 독해 원리를 EBS 지문을 읽을 때도 활용합니다.'
    ],
    weeks: reading,
    samples: [
      ['독서', '지식 재산권과 디지털세 · 수소의 저장과 운송 · 정보 비대칭과 정부 개입 · 오디오 신호 압축과 지각부호화'],
      ['시가', '연륜 · 대장간의 유혹 · 향아 · 어부단가 · 만전춘별사 · 갑민가'],
      ['소설', '고향 없는 사람들 · 미스터 방 · 독가촌 풍경 · 김원전 · 소현성록 · 숙영낭자전']
    ]
  },
  {
    id: 'arts', title: '예체능 수능 집중반', kind: '정규반', audience: '고3 · N수생 (예체능)',
    groups: ['senior','repeat','arts'], day: 9, start: '13:00', end: '16:30',
    period: '1월~수능', duration: '주 1회 3시간 30분', warmup: true,
    summary: '예체능 수험생을 위해 평가원 기출로 독서와 문학을 집중 훈련합니다.',
    features: [
      '예체능 입시를 준비하는 고3과 N수생을 위한 수능 국어 수업입니다.',
      '30분 예열 후 평가원 기출 지문을 바탕으로 독서 지문을 읽는 법을 익힙니다.',
      '문학 갈래별 독해 원리를 문제 풀이에 적용합니다.',
      '주간지 ‘루틴’으로 배운 내용을 반복하고 매주 학습 상태를 점검합니다.'
    ],
    weeks: reading
  }
];

const groups = [
  ['all', '전체 학년'], ['junior', '고1·2'], ['senior', '고3'], ['repeat', 'N수생'], ['arts', '예체능']
];
const dayNames = ['일','월','화','수','목','금','토'];
const weekday = c => dayNames[new Date(Date.UTC(2027, 0, c.day)).getUTCDay()];
const firstDay = c => '1월 ' + c.day + '일(' + weekday(c) + ')';
const time = c => c.start + '–' + c.end;
const minutes = t => Number(t.slice(0,2))*60 + Number(t.slice(3));
const filtered = (id, program='all') => courses.filter(c =>
  (id === 'all' || c.groups.includes(id)) &&
  (program === 'all' || (program === 'regular' ? c.kind === '정규반' : c.kind === '겨울방학 특강'))
);

// Shared by the home page, the course dialog, and the standalone course pages.
function bookVideo(heading = 'h2') {
  const title = '2027 겨울 강의 교재 한눈에 보기';
  const videoId = 'jZuYv1wUsZs';
  return `<section class="book-video" aria-label="${title}">
    <${heading} class="book-video-title">${title}</${heading}>
    <div class="short-frame">
      <iframe title="${title}" width="360" height="640"
        src="https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&amp;rel=0&amp;hl=ko"
        loading="lazy" referrerpolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; picture-in-picture; fullscreen; web-share" allowfullscreen></iframe>
    </div>
    <a class="watch-on-youtube" href="https://youtube.com/shorts/${videoId}" target="_blank" rel="noopener" aria-label="${title} YouTube에서 보기 (새 창)">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" stroke-linejoin="round" fill="currentColor"/></svg>
      YouTube에서 보기
    </a>
  </section>`;
}

function courseBook(c) {
  const book = {
    classic: ['해독제 고전', '목차·고전시가 기본 개념·「김진옥전」 본문과 분석지', 9],
    level: ['빌드업 LEVEL Ⅰ', '목차·독해 원칙·1주차 독서 본문과 분석지', 7]
  }[c.id];
  if (!book) return '';
  const [title, description, count] = book;
  return `<a class="course-book" href="books/${c.id}.pdf" target="_blank" rel="noopener" aria-label="${title} 교재 미리보기 PDF ${count}쪽, 새 창">
    <img src="books/${c.id}.png" width="76" height="107" alt="">
    <span><strong>${title}</strong><small>${description}</small>
    <b>교재 미리보기 <span>PDF · ${count}쪽 ↗</span></b></span>
  </a>`;
}
