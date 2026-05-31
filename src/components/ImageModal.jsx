import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { useEffect } from "react";

export default function ImageModal({ figure, onClose }) {
  useEffect(() => {
    if (!figure) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [figure, onClose]);

  return (
    <AnimatePresence>
      {figure && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-ink/88 p-4 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={figure.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative flex max-h-[92vh] w-[min(96vw,1320px)] flex-col overflow-hidden rounded-md border border-cyan-300/30 bg-ink/95 shadow-neon"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold text-cyan">
                  <Maximize2 size={16} />
                  Figure Preview
                </div>
                <h2 className="mt-1 truncate text-lg font-bold text-white">{figure.title}</h2>
              </div>

              <button
                type="button"
                aria-label="Close image preview"
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.06] text-slate-200 transition hover:border-cyan-300/40 hover:text-white focus-visible:ring-2 focus-visible:ring-cyan/70"
              >
                <X size={19} />
              </button>
            </div>

            <div className="grid min-h-0 flex-1 place-items-center bg-black/25 p-3">
              <img
                src={figure.src}
                alt={figure.caption ?? figure.title}
                className="max-h-[76vh] max-w-full rounded-sm object-contain"
              />
            </div>

            {figure.caption && (
              <p className="border-t border-white/10 px-4 py-3 text-sm leading-6 text-slate-300">{figure.caption}</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
