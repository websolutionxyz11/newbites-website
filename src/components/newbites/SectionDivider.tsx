export function SectionDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden className="relative w-full h-12 overflow-hidden" style={{ transform: flip ? "scaleY(-1)" : undefined }}>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="nb-div" x1="0" x2="1">
            <stop offset="0%" stopColor="#E8232A" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#FFC900" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#E8232A" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path
          d="M0 30 Q120 0 240 30 T 480 30 T 720 30 T 960 30 T 1200 30 T 1440 30 L1440 60 L0 60 Z"
          fill="url(#nb-div)"
          opacity="0.18"
        />
        <path
          d="M0 36 Q120 14 240 36 T 480 36 T 720 36 T 960 36 T 1200 36 T 1440 36"
          stroke="url(#nb-div)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </div>
  );
}
