// Decorative animated steam — pure SVG + CSS, GPU-friendly.
export function SteamLines({ className = "" }: { className?: string }) {
  const lines = [
    { left: "20%", delay: "0s", dur: "5s" },
    { left: "38%", delay: "1.4s", dur: "5.6s" },
    { left: "58%", delay: "0.7s", dur: "4.8s" },
    { left: "76%", delay: "2.2s", dur: "6.2s" },
  ];
  return (
    <div aria-hidden className={`pointer-events-none motion-reduce:hidden ${className}`}>
      {lines.map((l, i) => (
        <svg
          key={i}
          viewBox="0 0 20 120"
          className="absolute bottom-0 w-6 h-32 will-change-transform"
          style={{
            left: l.left,
            animation: `steam-rise ${l.dur} ease-in-out ${l.delay} infinite`,
          }}
        >
          <path
            d="M10 120 Q4 90 10 70 Q16 50 10 30 Q4 10 10 0"
            stroke="white"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.45"
          />
        </svg>
      ))}
    </div>
  );
}
