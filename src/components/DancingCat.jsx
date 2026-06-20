import catUrl from "../assets/images/cat.svg";
import "./DancingCat.css";

const NOTES = ["♪", "♫", "♩", "♬", "♪"];

/**
 * 춤추는 고양이 무대 컴포넌트
 * @param {boolean} isDancing 애니메이션 재생 여부
 * @param {"slow"|"normal"|"fast"} speed 재생 속도
 * @param {() => void} onToggle 무대 클릭 시 토글
 */
export default function DancingCat({ isDancing, speed = "normal", onToggle }) {
  const stageClass = [
    "stage",
    isDancing ? "is-dancing" : "",
    speed === "slow" ? "speed-slow" : "",
    speed === "fast" ? "speed-fast" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={stageClass}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-pressed={isDancing}
      aria-label={isDancing ? "춤 멈추기" : "춤 추기"}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle?.();
        }
      }}
    >
      {/* 회전하는 무대 조명 */}
      <div className="stage-glow" aria-hidden="true" />

      {/* 떠오르는 음표 */}
      <div className="notes" aria-hidden="true">
        {NOTES.map((n, i) => (
          <span
            key={i}
            className="music-note"
            style={{ left: `${10 + i * 20}%`, animationDelay: `${i * 0.45}s` }}
          >
            {n}
          </span>
        ))}
      </div>

      {/* 고양이 (SVG inline 으로 불러와 부위별 애니메이션 적용) */}
      <CatGraphic />

      <p className="hint">{isDancing ? "클릭하면 멈춰요" : "고양이를 클릭해서 춤추게 하세요!"}</p>

      {/* 검색엔진/이미지 fallback용 숨김 img */}
      <img src={catUrl} alt="" hidden />
    </div>
  );
}

/** 부위별 애니메이션을 위해 인라인 SVG 로 렌더링 */
function CatGraphic() {
  return (
    <svg
      className="cat-svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 220"
      role="img"
      aria-label="춤추는 고양이"
    >
      <defs>
        <radialGradient id="bodyGrad" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#ffb88c" />
          <stop offset="100%" stopColor="#ff8a5c" />
        </radialGradient>
      </defs>

      <path
        className="cat-tail"
        d="M150 170 q45 -10 35 -55 q-5 -25 -28 -20"
        fill="none"
        stroke="#ff8a5c"
        strokeWidth="14"
        strokeLinecap="round"
      />

      <ellipse cx="100" cy="160" rx="52" ry="45" fill="url(#bodyGrad)" />
      <circle cx="100" cy="85" r="55" fill="url(#bodyGrad)" />

      <polygon points="55,55 50,5 95,40" fill="#ff8a5c" />
      <polygon points="145,55 150,5 105,40" fill="#ff8a5c" />
      <polygon points="62,48 60,20 86,42" fill="#ffd1bd" />
      <polygon points="138,48 140,20 114,42" fill="#ffd1bd" />

      <circle cx="68" cy="100" r="11" fill="#ffb3a0" opacity="0.7" />
      <circle cx="132" cy="100" r="11" fill="#ffb3a0" opacity="0.7" />

      <circle cx="78" cy="82" r="9" fill="#2b2b3a" />
      <circle cx="122" cy="82" r="9" fill="#2b2b3a" />
      <circle cx="81" cy="79" r="3" fill="#fff" />
      <circle cx="125" cy="79" r="3" fill="#fff" />

      <polygon points="100,92 94,99 106,99" fill="#c2415a" />

      <path d="M100 99 q-8 10 -18 4" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M100 99 q8 10 18 4" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />

      <g stroke="#2b2b3a" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <line x1="40" y1="92" x2="68" y2="96" />
        <line x1="40" y1="104" x2="68" y2="104" />
        <line x1="160" y1="92" x2="132" y2="96" />
        <line x1="160" y1="104" x2="132" y2="104" />
      </g>

      <ellipse className="cat-paw cat-paw-left" cx="74" cy="198" rx="16" ry="12" fill="#ff8a5c" />
      <ellipse className="cat-paw cat-paw-right" cx="126" cy="198" rx="16" ry="12" fill="#ff8a5c" />
    </svg>
  );
}
