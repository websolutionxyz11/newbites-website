import { motion, useMotionValue, useSpring, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

type Props = HTMLMotionProps<"a"> & { children: React.ReactNode };

export function MagneticButton({ children, className, onMouseMove, onMouseLeave, ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 14, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 14, mass: 0.5 });

  const [canHover, setCanHover] = useState(false);
  useEffect(() => { setCanHover(window.matchMedia("(hover: hover)").matches); }, []);


  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onMouseMove?.(e);
    if (!canHover || reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = (e.clientX - cx) / (r.width / 2);
    const dy = (e.clientY - cy) / (r.height / 2);
    x.set(Math.max(-1, Math.min(1, dx)) * 9);
    y.set(Math.max(-1, Math.min(1, dy)) * 9);
  };
  const handleLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onMouseLeave?.(e);
    x.set(0); y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      style={{ x: sx, y: sy }}
      className={className}
      {...rest}
    >
      {children}
    </motion.a>
  );
}
