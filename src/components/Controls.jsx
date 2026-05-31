import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";

function ControlButton({ children, disabled, label, onClick, variant = "default" }) {
  const variantClass =
    variant === "primary"
      ? "border-cyan-300/40 bg-cyan/15 text-cyan shadow-neon"
      : "border-white/10 bg-white/[0.07] text-slate-200 hover:border-cyan-300/35 hover:text-white";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold outline-none backdrop-blur-xl transition duration-200 focus-visible:ring-2 focus-visible:ring-cyan/70 disabled:cursor-not-allowed disabled:opacity-40 ${variantClass}`}
    >
      {children}
    </button>
  );
}

export default function Controls({
  isFirst,
  isLast,
  isFullscreen,
  onPrevious,
  onNext,
  onFullscreen,
}) {
  return (
    <nav className="fixed bottom-5 right-5 z-30 flex items-center gap-3" aria-label="Slide controls">
      <ControlButton label="Previous slide" disabled={isFirst} onClick={onPrevious}>
        <ChevronLeft size={18} />
        <span className="hidden sm:inline">Previous</span>
      </ControlButton>

      <ControlButton label={isLast ? "Finish" : "Next slide"} disabled={isLast} onClick={onNext} variant="primary">
        <span className="hidden sm:inline">{isLast ? "Finish" : "Next"}</span>
        <ChevronRight size={18} />
      </ControlButton>

      <ControlButton
        label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        onClick={onFullscreen}
      >
        {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
      </ControlButton>
    </nav>
  );
}
