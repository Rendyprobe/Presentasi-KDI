export default function ProgressIndicator({ current, total, progress }) {
  return (
    <header className="fixed left-5 right-5 top-5 z-30">
      <div className="mx-auto flex max-w-7xl items-center gap-4 rounded-md border border-white/10 bg-ink/55 px-4 py-3 shadow-neon backdrop-blur-xl">
        <div className="min-w-[72px] text-sm font-semibold text-slate-200">
          {current} / {total}
        </div>

        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan via-violet to-plasma transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="hidden items-center gap-1.5 md:flex" aria-label="Slide progress dots">
          {Array.from({ length: total }, (_, index) => (
            <span
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index + 1 === current ? "w-7 bg-cyan shadow-neon" : "w-2 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}
