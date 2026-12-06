// 배경 장식: 하늘을 가로지르는 산타 썰매 + 바닥의 눈 언덕과 작은 트리들

// 트리 크기(px)와 위치(%) — 크기를 섞어서 원근감을 줍니다.
const TREES = [
  { left: 2, size: 34 },
  { left: 11, size: 52 },
  { left: 21, size: 26 },
  { left: 72, size: 30 },
  { left: 81, size: 56 },
  { left: 91, size: 38 },
];

export default function ChristmasScene() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* 산타와 루돌프 썰매: 트리 위 하늘을 오른쪽 → 왼쪽으로 날아갑니다 */}
      <div className="santa-flight absolute bottom-[17vh]">
        <div className="santa-bob flex items-end gap-1 text-4xl drop-shadow-[0_4px_6px_rgba(15,23,42,0.25)] sm:text-5xl">
          <span>🦌</span>
          <span>🦌</span>
          <span className="relative">
            🛷
            <span className="absolute -top-[0.55em] left-[0.2em] text-[0.8em]">🎅</span>
          </span>
        </div>
      </div>

      {/* 바닥 눈 언덕 */}
      <svg
        className="absolute bottom-0 left-0 h-20 w-full text-white/90 dark:text-white/80"
        viewBox="0 0 400 80"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0 50 C 50 30, 90 30, 140 46 S 230 64, 280 44 S 360 26, 400 42 L 400 80 L 0 80 Z"
        />
      </svg>

      {/* 작은 트리들 */}
      {TREES.map((tree) => (
        <span
          key={tree.left}
          className="absolute bottom-6 drop-shadow-[0_3px_4px_rgba(15,23,42,0.2)]"
          style={{ left: `${tree.left}%`, fontSize: tree.size, lineHeight: 1 }}
        >
          🎄
        </span>
      ))}
    </div>
  );
}
