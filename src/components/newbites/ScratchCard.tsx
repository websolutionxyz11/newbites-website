// import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
// import { useEffect, useRef, useState } from "react";
// import { X, Gift, Sparkles } from "lucide-react";
// import { fireConfetti } from "./Confetti";

// const PRIZES = [
//   "10% OFF on your total bill",
//   "Free Coke with any Medium Pizza",
//   "Buy 1 Burger, Get 1 Frankie at 50% OFF",
//   "Free 4pc Crispy Wings on orders above ₹299",
//   "20% OFF — Today Only!",
//   "Free Dessert with Chicken Bucket orders",
// ];

// const STORE_KEY = "newbites:scratch";
// const WA_NUMBER = "919347066382";

// type Stored = { prize: string; shown: boolean; revealed: boolean };

// function readStore(): Stored | null {
//   try { return JSON.parse(sessionStorage.getItem(STORE_KEY) ?? "null"); } catch { return null; }
// }
// function writeStore(s: Stored) { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch { /* no-op */ } }

// export function ScratchCardPopup() {
//   const [open, setOpen] = useState(false);
//   const [prize, setPrize] = useState<string>("");
//   const [revealed, setRevealed] = useState(false);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const drawing = useRef(false);
//   const last = useRef<{ x: number; y: number } | null>(null);
//   const reduced = useReducedMotion();

//   // Mount: pick / restore prize + open after 2s once per session
//   useEffect(() => {
//     const existing = readStore();
//     if (existing) {
//       setPrize(existing.prize);
//       setRevealed(existing.revealed);
//       if (existing.shown && !existing.revealed) {
//         // user closed without revealing — don't re-open automatically
//         return;
//       }
//       if (existing.revealed) return;
//     } else {
//       const p = PRIZES[Math.floor(Math.random() * PRIZES.length)];
//       setPrize(p);
//       writeStore({ prize: p, shown: false, revealed: false });
//     }
//     const t = setTimeout(() => {
//       setOpen(true);
//       const cur = readStore();
//       if (cur) writeStore({ ...cur, shown: true });
//     }, 2000);
//     return () => clearTimeout(t);
//   }, []);

//   // Paint foil on canvas when opened
//   useEffect(() => {
//     if (!open || revealed) return;
//     const c = canvasRef.current;
//     if (!c) return;
//     const ctx = c.getContext("2d");
//     if (!ctx) return;
//     const w = c.width;
//     const h = c.height;
//     const g = ctx.createLinearGradient(0, 0, w, h);
//     g.addColorStop(0, "#FFC900");
//     g.addColorStop(0.5, "#FFE680");
//     g.addColorStop(1, "#E8232A");
//     ctx.fillStyle = g;
//     ctx.fillRect(0, 0, w, h);
//     // Sheen stripes
//     ctx.globalAlpha = 0.18;
//     ctx.fillStyle = "#fff";
//     for (let i = -h; i < w; i += 22) {
//       ctx.beginPath();
//       ctx.moveTo(i, h);
//       ctx.lineTo(i + h, 0);
//       ctx.lineTo(i + h + 6, 0);
//       ctx.lineTo(i + 6, h);
//       ctx.closePath();
//       ctx.fill();
//     }
//     ctx.globalAlpha = 1;
//     // "Scratch Here" label
//     ctx.fillStyle = "#0D0D0D";
//     ctx.font = "bold 22px Poppins, sans-serif";
//     ctx.textAlign = "center";
//     ctx.fillText("✦ SCRATCH HERE ✦", w / 2, h / 2 + 8);
//     ctx.font = "12px Poppins, sans-serif";
//     ctx.fillText("Drag to reveal your surprise", w / 2, h / 2 + 28);
//   }, [open, revealed]);

//   const reveal = () => {
//     if (revealed) return;
//     setRevealed(true);
//     const cur = readStore();
//     if (cur) writeStore({ ...cur, revealed: true });
//     // confetti from canvas center
//     const c = canvasRef.current;
//     if (c) {
//       const r = c.getBoundingClientRect();
//       fireConfetti(r.left + r.width / 2, r.top + r.height / 2);
//     }
//   };

//   const erode = (x: number, y: number) => {
//     const c = canvasRef.current;
//     if (!c) return;
//     const ctx = c.getContext("2d");
//     if (!ctx) return;
//     ctx.globalCompositeOperation = "destination-out";
//     ctx.beginPath();
//     ctx.arc(x, y, 26, 0, Math.PI * 2);
//     ctx.fill();
//     // line from last point for smooth strokes
//     if (last.current) {
//       ctx.lineWidth = 52;
//       ctx.lineCap = "round";
//       ctx.beginPath();
//       ctx.moveTo(last.current.x, last.current.y);
//       ctx.lineTo(x, y);
//       ctx.stroke();
//     }
//     last.current = { x, y };
//   };

//   const checkProgress = () => {
//     const c = canvasRef.current;
//     if (!c) return;
//     const ctx = c.getContext("2d");
//     if (!ctx) return;
//     const img = ctx.getImageData(0, 0, c.width, c.height).data;
//     let cleared = 0;
//     // sample every 16th pixel for perf
//     for (let i = 3; i < img.length; i += 16 * 4) {
//       if (img[i] === 0) cleared++;
//     }
//     const ratio = cleared / (img.length / (16 * 4));
//     if (ratio > 0.5) reveal();
//   };

//   const ptr = (e: React.PointerEvent) => {
//     const c = canvasRef.current;
//     if (!c) return { x: 0, y: 0 };
//     const r = c.getBoundingClientRect();
//     return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
//   };

//   const onDown = (e: React.PointerEvent) => {
//     if (revealed) return;
//     drawing.current = true;
//     last.current = null;
//     const { x, y } = ptr(e);
//     erode(x, y);
//     (e.target as HTMLElement).setPointerCapture(e.pointerId);
//   };
//   const onMove = (e: React.PointerEvent) => {
//     if (!drawing.current || revealed) return;
//     const { x, y } = ptr(e);
//     erode(x, y);
//   };
//   const onUp = () => {
//     if (!drawing.current) return;
//     drawing.current = false;
//     last.current = null;
//     checkProgress();
//   };

//   const close = () => setOpen(false);

//   const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
//     `Hi New Bites! I scratched and won: ${prize} — I'd like to redeem this.`
//   )}`;

//   return (
//     <AnimatePresence>
//       {open && (
//         <motion.div
//           className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
//           initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//           onClick={close}
//         >
//           <motion.div
//             onClick={(e) => e.stopPropagation()}
//             initial={{ y: 40, scale: 0.92, opacity: 0 }}
//             animate={{ y: 0, scale: 1, opacity: 1 }}
//             exit={{ y: 30, scale: 0.95, opacity: 0 }}
//             transition={{ type: "spring", stiffness: 240, damping: 22 }}
//             className="relative w-full max-w-sm bg-card border-2 border-brand-yellow/50 rounded-3xl p-6 sm:p-8 shadow-[0_30px_80px_-10px_rgba(232,35,42,0.5)]"
//           >
//             <button onClick={close} aria-label="Close"
//               className="absolute top-3 right-3 h-9 w-9 rounded-full bg-brand-black/70 hover:bg-brand-red text-white grid place-items-center transition">
//               <X className="h-4 w-4" />
//             </button>

//             <div className="text-center mb-4">
//               <div className="inline-flex items-center gap-1.5 text-brand-yellow text-xs font-black uppercase tracking-widest mb-2">
//                 <Gift className="h-3.5 w-3.5" /> Surprise For You
//               </div>
//               <h3 className="font-display text-2xl sm:text-3xl leading-tight">
//                 🎉 Scratch &amp; Win a <span className="text-gradient-brand">Surprise Discount!</span>
//               </h3>
//             </div>

//             <div className="relative mx-auto rounded-2xl overflow-hidden border border-border bg-brand-black"
//               style={{ width: 300, maxWidth: "100%", aspectRatio: "3 / 2" }}>
//               {/* Prize underneath */}
//               <div className="absolute inset-0 grid place-items-center p-5 text-center bg-gradient-to-br from-brand-charcoal to-black">
//                 <div>
//                   <Sparkles className="h-7 w-7 mx-auto text-brand-yellow mb-2" />
//                   <div className="text-[10px] uppercase tracking-widest text-brand-yellow font-bold mb-1">You won</div>
//                   <motion.div
//                     key={revealed ? "r" : "h"}
//                     initial={revealed ? { scale: 0.6 } : false}
//                     animate={revealed ? { scale: [0.6, 1.15, 1] } : {}}
//                     transition={{ duration: 0.6 }}
//                     className="font-display text-xl sm:text-2xl leading-tight text-brand-red"
//                   >
//                     {prize}
//                   </motion.div>
//                 </div>
//               </div>
//               {/* Foil canvas */}
//               <AnimatePresence>
//                 {!revealed && (
//                   <motion.canvas
//                     ref={canvasRef}
//                     width={600}
//                     height={400}
//                     onPointerDown={onDown}
//                     onPointerMove={onMove}
//                     onPointerUp={onUp}
//                     onPointerCancel={onUp}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.5 }}
//                     className="absolute inset-0 w-full h-full touch-none cursor-grab active:cursor-grabbing"
//                     style={{ touchAction: "none" }}
//                   />
//                 )}
//               </AnimatePresence>
//               {reduced && !revealed && (
//                 <button onClick={reveal} className="absolute inset-0 grid place-items-center bg-brand-yellow/95 text-brand-black font-black">
//                   Tap to reveal
//                 </button>
//               )}
//             </div>

//             <div className="mt-5 flex flex-col items-center gap-2">
//               <a
//                 href={waLink}
//                 target="_blank"
//                 rel="noreferrer"
//                 onClick={() => { if (!revealed) reveal(); }}
//                 className={`w-full inline-flex items-center justify-center gap-2 bg-gradient-brand text-white font-bold px-5 py-3 rounded-full text-sm shadow-[var(--shadow-glow-red)] hover:scale-[1.03] transition ${
//                   revealed ? "" : "opacity-60 pointer-events-none"
//                 }`}
//               >
//                 Claim on WhatsApp
//               </a>
//               <button onClick={close} className="text-xs text-muted-foreground hover:text-foreground transition">
//                 Maybe later
//               </button>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }
