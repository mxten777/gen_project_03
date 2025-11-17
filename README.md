# Vibe People Hub

사내 인사·교육·채용을 한 곳에서 관리하는 프리미엄급 HR/EDU/Recruitment 자동화 웹앱

---

## 프로젝트 개요
- **목적**: 설문, 교육, 채용 등 HR 업무를 통합 관리하는 SaaS 웹앱
- **주요 기능**: 설문/역량평가, 교육(LMS), 채용공고/지원/면접, 대시보드, 환경설정
- **프리미엄 UI/UX**: 반응형, 다크모드, ARIA, 고급 폰트/컬러, 접근성, PWA

## 기술 스택
- **Frontend**: Vite + React 19, TailwindCSS 3.4.x, Zustand, TanStack Table, Heroicons, Recharts, jsPDF
- **Backend/Cloud**: Firebase (Auth, Firestore, Storage, Functions, Scheduler)
- **Etc**: OpenAI API, Tesseract.js/Cloud Vision, Vercel

## 폴더 구조
```
src/
  components/      # 공통 컴포넌트 (PremiumTable, Sidebar 등)
  modules/
    survey/        # 설문/역량평가
    lms/           # 교육(LMS)
    recruit/       # 채용(공고/지원/면접/통계)
    dashboard/     # 홈 대시보드
    settings/      # 환경설정
  routes/          # 라우터(AppRouter)
  store/           # Zustand 상태관리
  hooks/           # 커스텀 훅
  assets/          # 이미지/아이콘 등
  index.css        # TailwindCSS
  tailwind.config.js
```

## 주요 기능
### 1. 설문/역량평가
- 설문 리스트/생성/관리/응답/통계/보고서(PDF)
- PremiumTable 기반, 반응형/접근성/모달 UI

### 2. 교육(LMS)
- 과정/강의/퀴즈/수강/수료증/통계
- PremiumTable, 대시보드 차트, 모달/버튼/반응형

### 3. 채용
- 공고/지원자/면접/통계
- PremiumTable, 지원자 관리 모달, 대시보드

### 4. 홈 대시보드
- 설문/교육/채용/사용자 요약 카드
- Recharts 기반 현황 차트, 프리미엄 스타일/반응형

### 5. 환경설정
- 계정 정보, 알림 설정(토글), 테마 선택
- 카드/폼/반응형 UI

## UI/UX 고도화
- 프리미엄 컬러/폰트(Inter, Pretendard)
- 반응형 레이아웃(Tailwind sm/md/lg/xl)
- 다크모드, ARIA 접근성, PWA
- 경계/그림자/그라데이션/아이콘 적용

## 개발/테스트 방법
1. 의존성 설치: `npm install`
2. 개발 서버 실행: `npm run dev`
3. http://localhost:5174/ 접속 후 UI/UX, 반응형, 접근성 등 확인
4. 코드 수정 시 자동 리로드

## 앞으로 할 일
- Firebase 연동(환경변수, 인증/DB/스토리지)
- OpenAI/OCR, 알림/스케줄러, 보안 규칙, 배포, QA/테스트, 문서화

## 라이선스
- MIT

---

## 문의/기여
- Pull Request/Issue 환영
- 담당자: [your-email@company.com]
