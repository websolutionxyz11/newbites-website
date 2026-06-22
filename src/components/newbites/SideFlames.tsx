// import { useEffect, useState } from "react";

// export function SideFlames() {
//   const [mounted, setMounted] = useState(false);
//   useEffect(() => setMounted(true), []);

//   if (!mounted) return null;

//   return (
//     <>
//       {/* Left flame strip */}
//       <div
//         aria-hidden
//         className="fixed top-0 left-0 w-4 sm:w-6 lg:w-8 h-full -z-0 pointer-events-none hidden md:block"
//       >
//         <div className="fire-col left-0" />
//       </div>

//       {/* Right flame strip */}
//       <div
//         aria-hidden
//         className="fixed top-0 right-0 w-4 sm:w-6 lg:w-8 h-full -z-0 pointer-events-none hidden md:block"
//       >
//         <div className="fire-col right-0" />
//       </div>

//       <style>{`
//         @keyframes fire-rise {
//           0%   { transform: translateY(10%) scaleY(0.85); opacity: 0.55; }
//           25%  { transform: translateY(2%)  scaleY(1.05) scaleX(1.08); opacity: 0.85; }
//           50%  { transform: translateY(-5%) scaleY(0.95) scaleX(0.92); opacity: 0.70; }
//           75%  { transform: translateY(-2%) scaleY(1.02) scaleX(1.05); opacity: 0.90; }
//           100% { transform: translateY(10%) scaleY(0.85); opacity: 0.55; }
//         }
//         @keyframes fire-sway {
//           0%, 100% { transform: translateX(0) skewX(0deg); }
//           33%      { transform: translateX(2px) skewX(2deg); }
//           66%      { transform: translateX(-2px) skewX(-2deg); }
//         }
//         .fire-col {
//           position: absolute;
//           inset: 0;
//           overflow: hidden;
//         }
//         .fire-col::before,
//         .fire-col::after {
//           content: "";
//           position: absolute;
//           bottom: -10%;
//           width: 140%;
//           height: 120%;
//           left: -20%;
//           border-radius: 40% 40% 45% 45% / 60% 60% 55% 55%;
//           filter: blur(10px);
//           transform-origin: bottom center;
//           animation:
//             fire-rise 3.2s ease-in-out infinite,
//             fire-sway 2.8s ease-in-out infinite;
//         }
//         .fire-col::before {
//           background: radial-gradient(ellipse at 50% 80%, oklch(0.65 0.22 30 / 0.55), oklch(0.55 0.20 30 / 0.15) 55%, transparent 80%);
//           animation-delay: 0s, 0.3s;
//         }
//         .fire-col::after {
//           background: radial-gradient(ellipse at 50% 85%, oklch(0.80 0.18 80 / 0.35), oklch(0.70 0.16 50 / 0.10) 50%, transparent 75%);
//           animation-delay: 0.6s, 0.9s;
//           filter: blur(14px);
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .fire-col::before, .fire-col::after {
//             animation: none !important;
//             opacity: 0.35 !important;
//           }
//         }
//       `}</style>
//     </>
//   );
// }
