import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

export function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);


  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-8, 8]), { stiffness: 200, damping: 18 });
  const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
  const glareO = useMotionValue(0);

  const onMove = (e: React.MouseEvent) => {
    if (!canHover || reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    glareO.set(0.35);
  };
  const reset = () => { px.set(0.5); py.set(0.5); glareO.set(0); };

  const glareBg = useTransform(glareX, (v) => `linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.28) ${v}, transparent 70%)`);

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileTap={canHover ? undefined : { scale: 1.03 }}
      style={canHover && !reduced ? { rotateX: rx, rotateY: ry, transformPerspective: 900, transformStyle: "preserve-3d" } : undefined}
      className={`relative ${className ?? ""}`}
    >
      {children}
      {canHover && !reduced && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay"
          style={{ opacity: glareO, background: glareBg }}
        />
      )}
    </motion.div>
  );
}
