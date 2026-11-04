# 문지원 포트폴리오

Vue 3 + Vite로 만든 부드러운 스타일의 포트폴리오입니다. 둥근 카드, 귤색 포인트, 이모지 애니메이션으로 구성돼 있습니다.

- 색·모서리·그림자는 `src/style.css` 맨 위 `:root` 토큰에서 바꿉니다. (`--accent`가 귤색)
- 각 프로젝트·타임라인·수상 항목의 이모지는 `content.js`의 `emoji` 값으로 바꿉니다.
- 이모지 애니메이션: 인트로 사진 주위를 떠다니고(마우스·스크롤 따라 움직임), 섹션 제목 이모지가 팡 나타나고, 버튼에 올리면 흔들리고, 수상 카드·연락 버튼을 누르면 이모지가 터집니다.
- 기기에서 '동작 줄이기'를 켠 사람에게는 애니메이션이 모두 꺼집니다.
- `TODO`가 들어간 글은 귤색 형광으로 표시됩니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # dist/ 에 배포용 빌드
```

## 내용 수정

- **모든 글은 `src/data/content.js` 한 곳에서** 고칩니다. `TODO`가 붙은 곳을 채우세요.
- 사진·영상은 `public/media/` 아래에 넣고 `'/media/...'` 경로로 적습니다.
  - `public/media/profile/me.jpg` : 인트로 사진
  - `public/media/projects/` : 프로젝트 사진·영상
- 파일이 아직 없으면 화면에 "사진 자리" 표시가 나옵니다.
- 영상은 MP4(H.264), 1080p 이하, 10~30초로 잘라 넣는 걸 추천합니다. 큰 원본은 YouTube에 올리고 링크하세요.

## 구조

```
src/
  data/content.js           ← 내용 (프로필, 프로젝트, 타임라인, 수상, 나눔)
  composables/useReveal.js  ← 스크롤 등장 애니메이션 (data-reveal 속성)
  components/
    HeroSection.vue         ← 인사 + 큰 제목 + 사진(주위에 떠다니는 이모지)
    ProjectsSection.vue     ← 프로젝트 카드 (누르면 아래에 사례가 열림)
    ProjectCase.vue         ← 문제 → 시도와 실패 → 해결 → 결과 → 회고
    MediaItem.vue           ← 사진/영상 (영상은 화면에 보일 때만 재생)
    TimelineSection.vue     ← 스크롤 따라 귤색으로 채워지는 타임라인
    AwardsSection.vue       ← 수상·자격·나눔 카드 (누르면 이모지 터짐)
    TodoText.vue            ← TODO 글 형광 표시
    ContactSection.vue      ← 연락처
```

## 배포 (GitHub Pages)

저장소 이름이 `LunarJiwon.github.io`가 아니라면 `vite.config.js`에 `base: '/저장소이름/'`을 추가한 뒤 빌드하세요.

## 공개 전 체크

- [ ] FTP 취약점 항목에 학교명·재현 방법·페이로드가 없는지
- [ ] 다른 학생 얼굴이 나온 사진은 동의를 받았거나 흐리게 처리했는지
- [ ] 모바일에서 애니메이션이 버벅이지 않는지
