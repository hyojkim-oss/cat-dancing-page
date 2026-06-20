import { useCallback, useState } from "react";

/**
 * 댄싱 애니메이션 상태를 관리하는 커스텀 훅
 * - isDancing: 재생 여부
 * - speed: "slow" | "normal" | "fast"
 */
export function useAnimation(initial = false) {
  const [isDancing, setIsDancing] = useState(initial);
  const [speed, setSpeed] = useState("normal");

  const toggle = useCallback(() => setIsDancing((v) => !v), []);
  const play = useCallback(() => setIsDancing(true), []);
  const stop = useCallback(() => setIsDancing(false), []);

  return { isDancing, speed, setSpeed, toggle, play, stop };
}
