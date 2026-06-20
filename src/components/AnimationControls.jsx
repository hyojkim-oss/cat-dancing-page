import "./AnimationControls.css";

const SPEEDS = [
  { key: "slow", label: "느리게" },
  { key: "normal", label: "보통" },
  { key: "fast", label: "빠르게" },
];

/**
 * 애니메이션 제어 UI
 */
export default function AnimationControls({ isDancing, speed, onToggle, onSpeedChange }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 컨트롤">
      <button
        type="button"
        className={`btn btn-primary ${isDancing ? "is-active" : ""}`}
        onClick={onToggle}
        aria-pressed={isDancing}
      >
        {isDancing ? "⏸ 정지" : "▶ 춤추기"}
      </button>

      <div className="speed-group" role="radiogroup" aria-label="춤 속도">
        {SPEEDS.map((s) => (
          <button
            key={s.key}
            type="button"
            role="radio"
            aria-checked={speed === s.key}
            className={`btn btn-speed ${speed === s.key ? "is-active" : ""}`}
            onClick={() => onSpeedChange(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
