import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Flame } from "lucide-react";

const KEY = "nb_ads_popup_seen_v1";

export function AdsPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(KEY)) return;
    const t = setTimeout(() => setOpen(true), 25000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Special promotion"
            initial={{ scale: 0.85, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="relative w-full max-w-md rounded-3xl overflow-hidden border border-brand-yellow/30 bg-[#141414] shadow-[0_20px_80px_-10px_rgba(232,35,42,0.55)]"
          >
            {/* glow ring */}
            <div
              aria-hidden
              className="absolute -inset-1 rounded-3xl opacity-60 blur-2xl"
              style={{
                background:
                  "conic-gradient(from 0deg, #E8232A, #FFC900, #E8232A)",
              }}
            />
            <div className="relative bg-[#141414] rounded-3xl p-7 text-center">
              <button
                onClick={close}
                aria-label="Close"
                className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-white/5 hover:bg-white/10 text-white/80"
              >
                <X className="h-4 w-4" />
              </button>

              <motion.div
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full bg-brand-yellow/15 border border-brand-yellow/40 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-yellow"
              >
                <Sparkles className="h-3.5 w-3.5" /> Limited Time
              </motion.div>

              <h3 className="font-display text-3xl sm:text-4xl tracking-wide leading-tight">
                <span className="text-brand-yellow">Hot Combo</span>{" "}
                <span className="text-brand-red">Hour</span>
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Discover this week's chef-curated picks at New Bites, Penumur —
                straight off the tandoor, exclusively featured today.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 text-[11px] text-white/70">
                {[
                  { k: "Pizzas", v: "12+" },
                  { k: "Burgers", v: "8+" },
                  { k: "Wings", v: "Hot 🔥" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="rounded-xl bg-white/[0.04] border border-white/10 py-2"
                  >
                    <div className="font-display text-lg text-brand-yellow">
                      {s.v}
                    </div>
                    <div className="uppercase tracking-wider">{s.k}</div>
                  </div>
                ))}
              </div>

              <a
                href="#menu"
                onClick={close}
                className="mt-6 inline-flex items-center gap-2 bg-gradient-brand text-white font-bold px-6 py-3 rounded-full text-sm shadow-[var(--shadow-glow-red)] hover:scale-105 transition-transform"
              >
                <Flame className="h-4 w-4" /> Explore Menu
              </a>
              <button
                onClick={close}
                className="mt-3 block mx-auto text-[11px] text-white/40 hover:text-white/70 transition"
              >
                Maybe later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
