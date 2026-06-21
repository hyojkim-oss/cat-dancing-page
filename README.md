# 🐱 춤추는 고양이 (Dancing Cat)

CSS keyframes로 고양이가 춤추는 애니메이션 웹페이지입니다. React + Vite로 제작했습니다.

## 🌐 배포 URL

**https://hyojkim-oss.github.io/cat-dancing-page/**

## ✨ 기능

- 인라인 SVG 고양이의 좌우 흔들기 · 점프 · 회전 · 크기 변화 애니메이션
- 꼬리 살랑살랑, 앞발 번갈아 흔들기, 떠오르는 음표, 회전하는 무대 조명
- 재생/정지 토글 및 속도 조절(느리게 · 보통 · 빠르게)
- 고양이 클릭으로도 토글 가능
- 반응형 디자인 (모바일 · 태블릿 · 데스크탑)
- 접근성 지원 (키보드 조작, `aria-*`, `prefers-reduced-motion`)

## 🛠 기술 스택

- React 18+
- Vite
- CSS3 (`@keyframes`)

## 🚀 개발

```bash
npm install      # 의존성 설치
npm run dev      # 개발 서버 실행 (http://localhost:5173)
npm run build    # 프로덕션 빌드
```

## 📦 배포 (GitHub Pages)

```bash
npm run build
npx gh-pages -d dist
```

빌드 결과물은 `gh-pages` 브랜치로 배포되며, GitHub Pages가 이를 서빙합니다.

## 📁 프로젝트 구조

```
src/
├── components/
│   ├── DancingCat.jsx        # 고양이 무대 (인라인 SVG)
│   ├── AnimationControls.jsx # 재생/속도 제어 UI
│   └── Layout.jsx            # 페이지 레이아웃
├── hooks/
│   └── useAnimation.js       # 애니메이션 상태 관리 훅
├── styles/
│   ├── animations.css        # keyframes 정의
│   └── global.css            # 전역 스타일
└── App.jsx
```
