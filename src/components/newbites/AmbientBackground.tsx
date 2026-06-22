import { useEffect, useRef } from "react";

// Floating gradient blobs + drifting spice particles.
// Fully fixed behind content, GPU-only transforms, paused when tab hidden,
// disabled entirely when prefers-reduced-motion.
export function AmbientBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onVis = () => {
      if (!ref.current) return;
      ref.current.style.animationPlayState = document.hidden ? "paused" : "running";
      ref.current.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
        el.style.animationPlayState = document.hidden ? "paused" : "running";
      });
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const particles = Array.from({ length: 14 });

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden motion-reduce:hidden">
      {/* Blobs */}
      <div
        data-anim
        className="absolute -top-40 -left-40 h-[42rem] w-[42rem] rounded-full opacity-[0.18] blur-3xl will-change-transform"
        style={{
          background: "radial-gradient(circle, oklch(0.6 0.23 27) 0%, transparent 70%)",
          animation: "blob-float 18s ease-in-out infinite",
        }}
      />
      <div
        data-anim
        className="absolute top-1/3 -right-40 h-[40rem] w-[40rem] rounded-full opacity-[0.14] blur-3xl will-change-transform"
        style={{
          background: "radial-gradient(circle, oklch(0.86 0.18 92) 0%, transparent 70%)",
          animation: "blob-float 22s ease-in-out -6s infinite",
        }}
      />
      <div
        data-anim
        className="absolute bottom-0 left-1/3 h-[36rem] w-[36rem] rounded-full opacity-[0.12] blur-3xl will-change-transform"
        style={{
          background: "radial-gradient(circle, oklch(0.7 0.2 40) 0%, transparent 70%)",
          animation: "blob-float 20s ease-in-out -12s infinite",
        }}
      />

      {/* Particles */}
      {particles.map((_, i) => {
        const left = (i * 73) % 100;
        const dur = 14 + ((i * 7) % 12);
        const delay = -((i * 3) % 18);
        const size = 4 + ((i * 5) % 5);
        const hue = i % 3 === 0 ? "oklch(0.86 0.18 92)" : i % 3 === 1 ? "oklch(0.65 0.22 30)" : "oklch(0.75 0.19 55)";
        return (
          <span
            key={i}
            data-anim
            className="absolute bottom-[-20px] rounded-full will-change-transform"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: hue,
              boxShadow: `0 0 ${size * 2}px ${hue}`,
              opacity: 0,
              animation: `spice-rise ${dur}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}
