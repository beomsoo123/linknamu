import type { CSSProperties } from "react";

// 눈송이 크기 5단계 (px): 아주 작은 눈 ~ 큰 함박눈
const SIZES = [3, 5, 8, 12, 18];
const FLAKE_COUNT = 70;

// 서버/클라이언트 렌더 결과가 같도록 고정된 의사난수를 사용합니다.
function rand(i: number, seed: number) {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => {
  // 작은 눈이 더 많이 보이도록 크기 분포를 작은 쪽으로 치우칩니다.
  const sizeIndex = Math.min(SIZES.length - 1, Math.floor(rand(i, 1) ** 1.6 * SIZES.length));
  const size = SIZES[sizeIndex];
  // 큰 눈일수록 가까이 있는 것처럼 더 빠르고 선명하게
  const duration = 18 - sizeIndex * 2.2 + rand(i, 2) * 4;

  return {
    size,
    style: {
      left: `${rand(i, 3) * 100}%`,
      width: size,
      height: size,
      opacity: 0.55 + sizeIndex * 0.1,
      filter: sizeIndex === SIZES.length - 1 ? "blur(1px)" : undefined,
      "--dur": `${duration}s`,
      "--delay": `${-rand(i, 4) * duration}s`,
      "--sway": `${(rand(i, 5) - 0.5) * 80}px`,
    } as CSSProperties,
  };
});

export default function Snowfall() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {flakes.map((flake, i) => (
        <span key={i} className="snowflake" style={flake.style} />
      ))}
    </div>
  );
}
