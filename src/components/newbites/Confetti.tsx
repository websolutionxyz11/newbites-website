import { useEffect, useState } from "react";

type Burst = { id: number; x: number; y: number };

const COLORS = ["#E8232A", "#FFC900", "#FFFFFF", "#FF7A2A"];

export function fireConfetti(x: number, y: number) {
  window.dispatchEvent(new CustomEvent("newbites:confetti", { detail: { x, y } }));
}

export function ConfettiHost() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const onFire = (e: Event) => {
      if (reduced) return;
      const ce = e as CustomEvent<{ x: number; y: number }>;
      const id = Date.now() + Math.random();
      setBursts((b) => [...b, { id, x: ce.detail.x, y: ce.detail.y }]);
      setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1200);
    };
    window.addEventListener("newbites:confetti", onFire);
    return () => window.removeEventListener("newbites:confetti", onFire);
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      {bursts.map((b) => (
        <Burst key={b.id} x={b.x} y={b.y} />
      ))}
    </div>
  );
}

function Burst({ x, y }: { x: number; y: number }) {
  const particles = Array.from({ length: 18 });
  return (
    <>
      {particles.map((_, i) => {
        const angle = (i / particles.length) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 60 + Math.random() * 60;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        const color = COLORS[i % COLORS.length];
        const size = 6 + Math.random() * 5;
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              background: color,
              borderRadius: i % 2 === 0 ? "50%" : "2px",
              transform: "translate(-50%,-50%)",
              animation: "confetti-burst 1s cubic-bezier(0.2,0.7,0.3,1) forwards",
              ["--dx" as never]: `${dx}px`,
              ["--dy" as never]: `${dy}px`,
            }}
          />
        );
      })}
    </>
  );
}
