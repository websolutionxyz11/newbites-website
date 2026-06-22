import { motion, useInView } from "framer-motion";
import { Flame } from "lucide-react";
import { useRef } from "react";

export function FlameMeter({ level, size = 16 }: { level: 1 | 2 | 3; size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  return (
    <div ref={ref} className="flex items-center gap-1">
      {[1, 2, 3].map((i) => {
        const lit = i <= level;
        return (
          <motion.span
            key={i}
            initial={{ scale: 0, rotate: -30, opacity: 0 }}
            animate={inView ? { scale: 1, rotate: 0, opacity: 1 } : {}}
            transition={{ delay: i * 0.15, type: "spring", stiffness: 280, damping: 14 }}
            className={lit ? "inline-block animate-flame-flicker origin-bottom" : "inline-block"}
            style={{ height: size, width: size }}
          >
            <Flame
              style={{ height: size, width: size }}
              className={lit ? "text-brand-red fill-brand-red" : "text-muted-foreground/30"}
            />
          </motion.span>
        );
      })}
    </div>
  );
}
