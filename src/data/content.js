// 사이트의 모든 내용은 이 파일에서 수정합니다.
// 이미지·영상은 public/media/ 아래에 넣고 '/media/...' 경로로 적으세요.
// TODO 표시가 있는 곳은 직접 채워야 하는 부분입니다.

export const profile = {
  name: '문지원',
  nameEn: 'MOON JIWON',
  photo: '/media/profile/me.jpg',
  headline: '문제를 발견하면\n직접 만듭니다',
  // 인트로 사진 주위를 떠다니는 이모지
  heroEmojis: ['💻', '🔐', '🛠️', '👨🏻‍💻', '⚡', '📡'],
  // 인트로 아래 한 문장 (12단어 이하로 짧게)
  lead: '사이버보안을 공부하며, 하드웨어와 소프트웨어로 주변의 불편함을 풉니다.',
  intro:
    '문제를 발견하고 해결하는 과정에서 흥미를 느끼고 이를 컴퓨팅적 사고를 통해 기술로 해결해 나갑니다. 막히는 부분이 있더라도 끝까지 파고드는 열정으로 맡은 문제를 끝까지 해결해나가는 끈기를 보여드리겠습니다.',
  stack: ['Java', 'JavaScript', 'Python', 'Vue.js', 'Express', 'Android', 'Electron', 'Firebase', 'Raspberry Pi', 'ESP32', 'AWS'],
  links: {
    github: 'https://github.com/LunarJiwon',
    email: 'mailto:moonjiwon20@naver.com',
    youtube: '', // TODO: 강의 영상 채널 주소
    resume: '', // TODO: '/media/resume.pdf'
  },
}

// 대표 프로젝트: 스크롤 애니메이션으로 크게 보여주는 섹션
// media: [{ type: 'image' | 'video', src, poster?, caption }]
export const projects = [
  {
    id: 'tablet',
    emoji: '📱',
    period: '2023 · 고등학교 1학년',
    title: '교내 태블릿 대여 시스템',
    summary: '지문 인증 보관함과 원격 관리 앱으로 태블릿 없는 학생의 학습 격차를 줄인 시스템',
    stack: ['Vue.js', 'Express', 'Socket.io', 'Android (Native)', 'Raspberry Pi', 'Python', 'Firebase'],
    role: '팀장, 소프트웨어 개발 및 하드웨어 제작',
    problem:
      '태블릿이 없는 학생들은 휴대폰의 작은 화면으로 인강을 들어야 했습니다. 토론에서는 "대여하면 관리가 어렵다"는 반대 측 주장이 채택됐고, 관리 문제까지 해결하는 시스템을 만들기로 했습니다.',
    attempts: [
      'Device Admin으로 잠금 → 안드로이드 11 보안 정책에 막혀 실패',
      '접근성 권한으로 홈 화면에 돌려보내기 → 멀티태스킹 모드에서 뚫려 실패',
      '오버레이 화면 + 접근성 권한으로 설정 진입 차단 → 성공',
      '보관함 제작 중 차단기 내려감, 전원 공급기 폭발, 승압 모듈 화재 → 원인을 하나씩 찾아 해결',
    ],
    solution:
      '지문 인증 보관함(솔레노이드 잠금, 도어 센서), 웹 관리 페이지, 태블릿 관리 앱을 연결했습니다. 앱은 원격 강제 잠금, 앱 사용 제한, 자이로센서 충격 감지, 위치 이동 감지를 지원합니다.',
    results: [
      { value: '167명', label: '사전 설문 참여' },
      { value: '3번', label: '잠금 방식 재설계' },
    ],
    retrospective: '보관함 제작과 앱 개발을 동시에 진행하다 보니, 앱이 완성되기 전에 보관함을 먼저 만들게 되어 여러 번 재설계하게 됐습니다. 앞으로는 하드웨어와 소프트웨어를 동시에 개발할 때, 어느 쪽이 먼저 완성돼야 하는지 계획을 세워 진행해야겠다고 느꼈습니다.',
    media: [
      { type: 'video', src: '/media/projects/tablet-demo.mp4', poster: '/media/projects/tablet-poster.jpg', caption: '대여 시연' },
      { type: 'image', src: '/media/projects/tablet-box.jpg', caption: '지문 인증 보관함' },
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/LunarJiwon/Daeyoung-High-School-Tablet-Rental' }],
  },
  {
    id: 'attendance',
    emoji: '👆',
    period: '2024 · 고등학교 2학년',
    title: '열람실 지문인식 출결 시스템',
    summary: '지문과 얼굴 인식으로 열람실 출석을 받고, 종이 외출증과 조퇴증을 전자화한 학생 관리 시스템',
    stack: ['Vue.js', 'Electron', 'Ionic', 'Raspberry Pi', 'Python', 'MQTT', 'DeepFace', 'Node.js', 'Express', 'Firebase'],
    role: '팀장 (3인 팀). 기획과 일정을 총괄하고, 인식 장치부터 관리 프로그램까지 대부분을 직접 개발했습니다.',
    problem:
      '교실에는 스마트 기기와 전자책, 전자칠판이 들어오는데 열람실 출석부와 외출증, 조퇴증은 여전히 종이였습니다. 출석부 연 36장, 외출증과 조퇴증 평균 360장이 매년 쓰이고, 선생님은 종이로 학생 출결을 일일이 확인해야 했습니다.',
    attempts: [
      'Socket.io와 MQTT 중 장치 통신 방식 비교 → 저전력이고 IoT에 맞는 MQTT 채택',
      '지문인식은 접촉식이라 감염병 유행 때 전염 위험 → 비접촉 얼굴인식(DeepFace)을 함께 붙여 보완',
      '열람실 자리 배치도 위에 출결을 표시하려 했지만, 학교 사정으로 배치가 자주 바뀌어 실패 → 표 형태 출석부로 대체',
      '전자 외출증과 조퇴증의 URL 위변조 우려 → 학생 정보 파라미터가 없으면 빈 화면으로 보내도록 막아 해결',
    ],
    solution:
      '라즈베리파이 제로와 4로 지문 인식, 얼굴 인식 장치를 만들고 MQTT로 관리 프로그램과 연결했습니다. 교사용 관리 프로그램은 Vue.js로 만들어 Electron으로 윈도우 exe 파일로 배포하고, Firebase 이메일 인증으로 교사만 쓸 수 있게 했습니다. 학생 정보와 지문 정보는 Firestore에 저장하고, 열람실 태블릿 출석부는 Vue.js와 Ionic으로 안드로이드 앱을 만들어 출석과 외출, 조퇴 여부를 한 화면에서 보게 했습니다.',
    results: [
      { value: '396장', label: '연간 절감 예상 종이' },
      { value: '우수상', label: '경북 SW-AI 프로젝트' },
    ],
    retrospective:
      '실제 열람실에 설치했을 때 생길 오류를 충분히 고려하지 못했고, 나이가 많은 선생님도 쉽게 쓸 수 있는 화면이 필요하다는 의견을 받았습니다. 이 부분을 보완해 2025학년도부터 실사용하는 것을 목표로 했습니다.',
    media: [
      { type: 'image', src: '/media/projects/attendance-finger.jpg', caption: '열람실 지문 인식 장치' },
      { type: 'image', src: '/media/projects/attendance-face.jpg', caption: '얼굴 인식 출석 화면' },
      { type: 'image', src: '/media/projects/attendance-tablet.jpg', caption: '열람실 태블릿 출석부' },
      { type: 'image', src: '/media/projects/attendance-pass.jpg', caption: '전자 외출증' },
    ],
    links: [],
  },
  {
    id: 'ftp-vuln',
    emoji: '🔐',
    period: '2025 · 고등학교 3학년',
    title: '교내 프린터 스캔 FTP 유틸리티 취약점 발견과 대응',
    summary: '교내 프린터 스캔용 FTP 유틸리티에서 원격 접속 취약점을 찾아 검증하고, 이를 막는 실시간 감시 프로그램을 만든 탐구 프로젝트',
    stack: ['Ubuntu', 'Wireshark', 'Metasploit', 'C#', 'Network'],
    role: '팀장 (4인 팀). 내부망 점검으로 취약점을 찾고 침투 검증을 맡았으며, 대응 프로그램의 오류와 개선점을 정리해 팀원과 함께 반영했습니다.',
    // 주의: 학교명, 재현 방법, 페이로드는 공개하지 마세요.
    problem:
      'FTP는 계정 정보와 파일을 암호화 없이 평문으로 주고받습니다. 교내망을 점검하다 프린터 스캔 파일을 받는 FTP(21)와 SMB(445) 포트가 열려 있는 것을 확인했고, 보안 담당자가 없는 학교에서는 이런 구멍이 그대로 방치될 수 있다고 봤습니다.',
    attempts: [
      '랜섬웨어의 파일 암호화 과정을 탐구하려 했지만 실제 환경과 거리가 멂 → 교내 보안 취약점으로 주제 전환',
      'Wireshark로 FTP 통신을 캡처 → 계정 정보와 전송 파일이 평문으로 노출되는 것 확인',
      '스캔 유틸리티의 공개 취약점(CVE-2015-7768) 확인 → 교사 PC에 원격 셸이 열리는 것까지 검증',
      '대응 프로그램이 버튼 중복 클릭에 꺼지고, 창을 닫아도 서버가 남는 오류 → 중복 실행 방지, 자동 종료, 시스템 트레이 관리로 개선',
    ],
    solution:
      'C#으로 FTP 명령을 실시간으로 감시하는 가벼운 보안 프로그램을 만들었습니다. 백그라운드 스레드로 클라이언트 명령을 받다가, 허용되지 않은 사용자가 관리자 루트 폴더로 이동하려 하면 명령이 완료되지 못하게 막습니다. 기존 시스템을 통째로 바꾸지 않고 바로 얹을 수 있는 방식입니다.',
    results: [],
    retrospective:
      '보안 전문가가 없는 학교 같은 공간에서는 해킹이 생각보다 쉽게 일어날 수 있다는 걸 직접 확인했습니다. 아무리 작은 공동체라도 보안을 간과하면 안 되고, 기술만큼 보안 인식을 높이는 일이 중요하다는 걸 배웠습니다.',
    media: [],
    links: [],
  },
  {
    id: 'artfest',
    emoji: '🎨',
    period: '2025 · 고등학교 2학년',
    title: '교내 예술제 홈페이지 및 신청 페이지',
    summary: '2024학년도 비상 예술제의 공연팀 신청, 시간표 안내, 부스 스탬프, 복면가왕 투표를 한곳에 모은 행사 홈페이지',
    stack: ['Vue.js', 'PrimeVue', 'Express', 'Firebase', 'Google Sheets API', 'Nginx'],
    role: '1인 개발. 프론트엔드와 백엔드, 서버 배포까지 직접 만들었습니다.',
    problem:
      '2025년 1월 7일에 열린 비상 예술제는 공연팀 신청부터 당일 시간표 안내, 현장 참여 이벤트까지 챙길 것이 많았습니다. 이걸 한곳에서 처리할 행사 홈페이지가 필요했습니다.',
    attempts: [
      '게시판 글을 HTML로 꾸미려고 eval 사용 → 의도하지 않은 악성 스크립트가 실행될 수 있는 취약점 발견',
      '취약한 eval 코드를 걷어내고 수정 → 이 경험을 계기로 보안 공부 시작',
    ],
    solution:
      'Vue.js와 PrimeVue로 행사 안내, 공연팀 신청, 시간표, 동아리 부스 스탬프, 복면가왕 투표 페이지를 만들었습니다. 백엔드는 Express로 만들어 Nginx 프록시 뒤에서 운영했고, 신청서는 Google Sheets API로 스프레드시트에 바로 쌓이게, 스탬프와 투표 기록은 Firebase Firestore에 저장되게 했습니다. 오시는 길은 네이버 지도로, 지난 예술제 영상은 유튜브 재생목록으로 보여 줬습니다.',
    results: [],
    retrospective:
      '편하게 꾸미려고 넣은 코드 한 줄이 다른 사람의 화면에서 스크립트를 실행시킬 수 있다는 걸 알게 됐습니다.',
    media: [
      { type: 'image', src: '/media/projects/artfest-home.jpg', caption: '예술제 홈페이지 첫 화면' },
    ],
    links: [
      { label: '프론트엔드 GitHub', url: 'https://github.com/LunarJiwon/Daeyoung-festival' },
      { label: '백엔드 GitHub', url: 'https://github.com/LunarJiwon/Daeyoung-festival-backend' },
    ],
  },
  {
    id: 'daol',
    emoji: '⛏️',
    period: '2025 · 고등학교 2학년',
    title: '다올서버 마인크래프트 플러그인',
    summary: '자바판과 베드락판 유저가 함께 노는 마인크래프트 서버의 경제, 부동산, 커뮤니티 기능을 담은 서버 핵심 플러그인',
    stack: ['Kotlin', 'Paper API', 'Floodgate', 'GeyserMC', 'Maven', 'Discord Webhook'],
    role: '1인 개발. 플러그인 설계와 구현을 맡고, 서버 운영을 마친 뒤 소스 코드를 오픈소스로 공개했습니다.',
    problem:
      '다올서버는 PC(자바판)와 모바일(베드락판) 유저가 함께 접속하는 서버였습니다. 서버에 맞는 경제와 부동산, 칭호 기능이 필요했고, 두 플랫폼은 메뉴를 보여 주는 방식이 달라 같은 기능도 따로 처리해야 했습니다.',
    attempts: [
      '처음 만든 플러그인은 클래스 하나에 기능을 몰아넣어 코드 리뷰에서 지적받음 → 기능별 Manager로 나누고 추상 클래스로 공통 흐름 정리',
      '같은 기능에 자바판, 베드락판 분기가 곳곳에 생김 → PlatformTaskProcess 인터페이스로 플랫폼별 동작을 한 곳에서 나눔',
      '상점 홀로그램의 아이템이 베드락판에서 보이지 않음 → GeyserMC를 포크해 직접 고쳐서 해결',
    ],
    solution:
      'Kotlin과 Paper API로 서버 핵심 플러그인 ServerCore를 만들었습니다. 경제와 상점, 부동산, 워프, 텔레포트 요청, 칭호, 확성기, 경고와 채팅 금지, 점검 모드 등 15개 명령어를 기능별 Manager로 나눠 구현했고, 베드락 유저에게는 Floodgate 폼으로 메뉴를 보여 줬습니다. 서버 소식은 직접 만든 DiscordWebhook 라이브러리로 디스코드에 보내고, 화이트리스트 정보는 내장 HTTP API로 제공했습니다.',
    results: [
      { value: '15개', label: '서버 명령어' },
      { value: '8,300줄', label: 'Kotlin 코드' },
    ],
    retrospective:
      '혼나면서 배운 인터페이스와 추상화를 실제 서버 코드에 적용해 본 프로젝트입니다. 플랫폼마다 다르게 움직여야 하는 기능을 인터페이스 하나로 나누면서, 설계가 왜 필요한지 몸으로 이해했습니다.',
    media: [],
    links: [
      { label: 'GitHub', url: 'https://github.com/LunarJiwon/Daol-Server-OepnSourceProject' },
      { label: '수정한 GeyserMC', url: 'https://github.com/LunarJiwon/Geyser' },
    ],
  },
]

// 이야기: 코딩을 시작한 이유부터 지금까지, 한 화면에 한 장면씩
// points: 있었던 일을 '~공부', '~개발'처럼 명사로 끝나게 나열 / body: 목록을 이어 주는 한 문장 (선택)
// images: public/media/story/ 의 사진. 두 장이면 나란히 놓입니다. 세로 사진은 ratio: 3 / 4 처럼 비율을 적으세요(기본 16 / 10).
// link: 관련 섹션으로 가는 링크 (선택)
export const story = [
  {
    when: '영주시 문수면',
    head: '시골 동네에서 시작',
    points: [
      '하루 두 대뿐인 버스',
      '걸어서 2시간 걸리는 시내',
      '친구 대신 컴퓨터와 보내는 시간',
    ],
    body: '그렇게 컴퓨터가 제 첫 놀이터가 됐습니다.',
    images: [{ src: '/media/story/01-village.jpg', caption: '어릴 적 동네 길에서' }],
  },
  {
    when: '초등학생',
    head: '호기심 = 만들기',
    points: [
      '방과후 \'코딩스토리\' 수업에서 스크래치 블록 코딩 입문',
      '초5, 자바 책 한 권으로 텍스트 코딩 독학',
      '병원 대기 화면 원리가 궁금해 웹소켓으로 직접 구현',
    ],
    body: '궁금한 게 생기면 일단 만들어 보는 습관이 여기서 생겼습니다.',
  },
  {
    when: '초등학교 6학년',
    head: '강의 영상 무작정 따라치기',
    points: [
      '첫 안드로이드 메모장 앱, 플레이스토어 배포',
      'Firebase 구글 로그인을 붙인 실시간 채팅앱 개발',
      '영상에 없던 프로필 사진, 사진 전송 기능은 구글링으로 직접 추가',
      '아버지가 사 주신 아두이노로 미세먼지 측정기 제작',
    ],
    body: '따라 치다 막히는 곳에서 스스로 찾아 해결하는 법을 배웠습니다.',
  },
  {
    when: '중학생, 코로나',
    head: '지식 공유의 시작',
    points: [
      '유튜브 \'개발자 지원\' 프로그래밍 강의 제작',
      '급식 알림, 음악 재생 디스코드 봇 개발',
      '봇 관리용 Vue.js 웹 대시보드 개발',
      'Discord OAuth 로그인과 도메인 배포 첫 경험',
    ],
    body: '처음으로 다른 사람이 쓰는 것을 만들기 시작했습니다.',
    images: [{ src: '/media/story/04-youtube.jpg', caption: '유튜브 \'개발자 지원\'에 올린 강의 영상들' }],
  },
  {
    when: '중학교 2~3학년',
    head: '사회 문제의 발견',
    points: [
      '정보 선생님 추천으로 여러 대회와 캠프 참가',
      '마스크를 바르게 버리면 의료진에게 간식이 가는 장치로 해커톤 3위',
      'IoT 무드등 키트 제작, 사업자 등록 후 판매',
      'FTC 로봇 대회 영주 대회 국회의원상',
    ],
    body: '키트 판매는 마케팅을 몰라 이어가지 못했지만, 기술로 사회 문제를 풀어 보는 재미를 알게 됐습니다.',
    images: [
      { src: '/media/story/05-hackathon.jpg', caption: '해커톤에서 만든 마스크 수거함' },
      { src: '/media/story/05-team.jpg', caption: '경북 SW-AI 창의융합 해커톤 3위 (아이디어상)' },
    ],
  },
  {
    when: '고등학생',
    head: '일상의 불편함을 스스로 해결',
    points: [
      '태블릿 없는 친구들을 위한 지문 인증 태블릿 보관함 개발',
      '지문인식 열람실 출석부로 경북 SW-AI 프로젝트 우수상',
      '지역 중학생 코딩 캠프 기획과 강의',
      '마인크래프트 플러그인 코드 리뷰로 인터페이스와 추상화 공부',
    ],
    body: '그동안 배운 라즈베리파이와 아두이노가 여기서 하나로 합쳐졌습니다.',
    images: [
      { src: '/media/story/06-locker.jpg', caption: '태블릿 보관함 회로를 발표하는 모습' },
      { src: '/media/story/06-teaching.jpg', caption: '지역 학생 대상 SW·AI 교육 재능기부' },
    ],
    link: { label: '프로젝트 보기', href: '#work' },
  },
  {
    when: '전환점',
    head: '새로운 도전의 시작',
    points: [
      '예술제 홈페이지의 eval 악성 스크립트 실행 문제 발견 후 수정',
      '드림핵으로 보안 공부 시작',
      '교내 스캔 유틸리티의 교사 PC 원격 접속 취약점 발견',
      '현대오토에버 화이트해커 양성 교육 장학생, 경진대회 3위',
    ],
    body: '만드는 것에서 지키는 것으로 관심이 옮겨 갔습니다.',
    images: [
      { src: '/media/story/07-artfest.jpg', caption: 'eval 문제를 고친 교내 예술제 홈페이지' },
      { src: '/media/story/07-award.jpg', caption: '현대오토에버 화이트해커 경진대회 3위 (우수상)', ratio: 3 / 4 },
    ],
    link: { label: '취약점 프로젝트 보기', href: '#work' },
  },
  {
    when: '현재',
    head: '보안 공부의 발전',
    points: [
      '영남이공대 사이버보안과 재학',
      '대학생 협업 플랫폼 \'나루나\'로 대구경북 창업 아이디어 경진대회 4위',
      '화이트햇스쿨 4기 활동',
      'LLM 모델 크기와 프롬프트 인젝션 연구, WISA 2026 발표',
      '모교에서 인공지능, 사이버보안, 아두이노 강의',
    ],
    body: '배운 것을 다시 나누는 일은 지금도 이어지고 있습니다.',
    images: [{ src: '/media/story/08-now.jpg', caption: 'WISA 2026 포스터 발표' }],
  },
]
export const storyEnd = '실패는 일상이였지만, 매번 새로운 도전을 시작했습니다.'

// 타임라인: 오래된 것부터 순서대로
export const timeline = [
  { emoji: '🎬', year: '2020', title: '프로그래밍 강의 영상 제작', desc: '개발자 지원 유튜브' },
  { emoji: '🏠', year: '2021', title: '집 안 스위치 원격 제어', desc: 'Blynk + Arduino + ESP32로 Wi-Fi 스위치 제어' },
  { emoji: '🤖', year: '2021', title: '디스코드 봇 + 웹 대시보드', desc: 'discord.js, Vue.js, Firebase' },
  { emoji: '💡', year: '2022', title: 'IoT 무드등 제작 키트 판매', desc: 'Arduino + ESP32 + NeoPixel. 마케팅 부재로 판매가 이어지지 않아 폐업.' },
  { emoji: '📜', year: '2023', title: '정보처리기능사 취득', desc: '' },
  { emoji: '📱', year: '2023', title: '교내 태블릿 대여 시스템', desc: '대표 프로젝트 참고' },
  { emoji: '🛡️', year: '2025', title: '현대오토에버 화이트해커 양성교육 수료', desc: '내부 화이트해커 경진대회 3위' },
  // { emoji: '🧠', year: '2026', title: 'LLM 모델 크기별 프롬프트 인젝션 취약도 연구', desc: 'TODO: AI에게 맡긴 부분과 직접 판단한 부분을 구분해서 작성' },
  { emoji: '☁️', year: '2026', title: 'AWS Solutions Architect – Associate 취득', desc: '' },
  { emoji: '🎩', year: '2026', title: '화이트햇스쿨 4기', desc: '현재 활동 중' },
  { emoji: '🚀', year: '2026', title: '대구경북 창업 아이디어 경진대회 4위', desc: "대학생 프로젝트 커뮤니티 '나루나'" },
  { emoji: '🌱', year: '2026', title: '모두의 창업 2기 1라운드 진출', desc: '현재 활동 중' },
]

export const awards = [
  { emoji: '🥉', title: '현대오토에버 내부 화이트해커 경진대회', rank: '3위', year: '2025' },
  { emoji: '🏅', title: '대구경북지역 창업 아이디어 경진대회', rank: '4위', year: '2026' },
  { emoji: '☁️', title: 'AWS Solutions Architect – Associate', rank: '자격증', year: '2026' },
  { emoji: '📜', title: '정보처리기능사', rank: '자격증', year: '2023' },
]

export const giving = [
  { emoji: '🧑‍🏫', title: '모교 SW·AI 교육 재능기부', desc: '무드등 만들기, 사이버보안, 인공지능 기초', image: '' },
  { emoji: '🎬', title: '프로그래밍 강의 영상', desc: '개발자 지원 유튜브 채널', image: '' },
]
