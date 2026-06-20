import "./Layout.css";

/**
 * 페이지 레이아웃 (헤더 + 메인 + 푸터)
 */
export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="layout-header">
        <h1 className="layout-title">
          <span className="title-emoji" aria-hidden="true">🐱</span>
          춤추는 고양이
        </h1>
        <p className="layout-subtitle">고양이를 클릭하거나 버튼으로 춤을 제어해 보세요</p>
      </header>

      <main className="layout-main">{children}</main>

      <footer className="layout-footer">
        <p>Made with React · Vite · CSS keyframes</p>
      </footer>
    </div>
  );
}
