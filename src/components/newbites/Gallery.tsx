import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Camera } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { fireConfetti } from "./Confetti";

import heroPizza from "@/assets/hero-pizza.jpg";
import bucket from "@/assets/chicken-bucket.jpg";
import burger from "@/assets/burger.jpg";
import frankie from "@/assets/frankie.jpg";
import wings from "@/assets/wings.jpg";
import mascot from "@/assets/mascot.png";

type Tile = { src: string; caption: string; span?: "wide" | "tall" };

const TILES: Tile[] = [
  { src: heroPizza, caption: "Cheese Burst Margherita", span: "wide" },
  { src: bucket, caption: "Big Bucket Family Feast" },
  { src: wings, caption: "Spicy Hot Wings" },
  { src: burger, caption: "Chicken King Burger", span: "tall" },
  { src: frankie, caption: "BBQ Chicken Frankie" },
  { src: heroPizza, caption: "Wood-fired Crust" },
  { src: wings, caption: "Golden Crispy Wings" },
  { src: bucket, caption: "Grand Opening Day", span: "wide" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const open = (i: number, e: React.MouseEvent | React.TouchEvent) => {
    setActive(i);
    const t = e as React.MouseEvent;
    fireConfetti(t.clientX ?? window.innerWidth / 2, t.clientY ?? window.innerHeight / 2);
  };
  const close = () => setActive(null);
  const next = () => setActive((a) => (a === null ? a : (a + 1) % TILES.length));
  const prev = () => setActive((a) => (a === null ? a : (a - 1 + TILES.length) % TILES.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active]);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-brand-black relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-bold uppercase tracking-widest mb-2">
            <Camera className="h-4 w-4" /> Gallery
          </div>
          <h2 className="font-display text-4xl sm:text-6xl">A Taste of <span className="text-gradient-brand">New Bites</span></h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Sizzling moments, happy faces, and food that speaks for itself.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[140px] sm:auto-rows-[180px]">
          {TILES.map((t, i) => {
            const rot = (i % 2 === 0 ? -3 : 3);
            return (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.85, rotate: rot }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => open(i, e)}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-brand-red ${
                  t.span === "wide" ? "col-span-2" : ""
                } ${t.span === "tall" ? "row-span-2" : ""}`}
              >
                <img src={t.src} alt={t.caption} loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-3 text-left translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="text-[10px] uppercase tracking-widest text-brand-yellow font-bold">New Bites</div>
                  <div className="font-display text-lg leading-tight text-white">{t.caption}</div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
            <img src={mascot} alt="" className="h-6 w-6" /> More on Instagram @newbites.penumur
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[140] bg-black/95 backdrop-blur grid place-items-center p-4"
            onClick={close}
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 50) dx > 0 ? prev() : next();
              touchStartX.current = null;
            }}
          >
            <button onClick={close} aria-label="Close"
              className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/10 hover:bg-brand-red text-white grid place-items-center transition">
              <X className="h-5 w-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/10 hover:bg-brand-red text-white grid place-items-center transition">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/10 hover:bg-brand-red text-white grid place-items-center transition">
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.figure
              key={active}
              initial={{ scale: reduced ? 1 : 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full"
            >
              <img src={TILES[active].src} alt={TILES[active].caption}
                className="w-full max-h-[78vh] object-contain rounded-2xl" />
              <figcaption className="text-center text-white/90 mt-4 font-display text-xl tracking-wide">
                {TILES[active].caption}
                <span className="ml-2 text-xs text-white/50">{active + 1} / {TILES.length}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
