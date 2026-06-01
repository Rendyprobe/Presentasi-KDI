import { motion } from "framer-motion";
import { Image, Maximize2 } from "lucide-react";

function getAssetSrc(src) {
  if (!src || /^https?:\/\//.test(src)) return src;
  return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`;
}

export default function FigureGallery({ figures = [], onOpenImage }) {
  if (!figures.length) return null;

  return (
    <div className={`grid gap-3 ${figures.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {figures.map((figure, index) => {
        const figureWithResolvedSrc = { ...figure, src: getAssetSrc(figure.src) };

        return (
          <motion.button
            key={figure.src}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 + index * 0.08, duration: 0.38 }}
            onClick={() => onOpenImage?.(figureWithResolvedSrc)}
            className="floating-panel group relative overflow-hidden rounded-md border border-cyan-300/20 bg-white/[0.055] text-left shadow-neon outline-none backdrop-blur-xl transition duration-200 hover:-translate-y-1 hover:border-cyan-200/50 focus-visible:ring-2 focus-visible:ring-cyan/70"
            style={{ animationDelay: `${index * 0.35}s` }}
          >
            <div
              className={`relative overflow-hidden bg-gradient-to-br from-white/[0.98] via-slate-100 to-slate-300 ${
                figure.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[16/9]"
              }`}
            >
              <div className="absolute inset-2 rounded-sm border border-ink/10 bg-white/70 shadow-inner" />
              <img
                src={figureWithResolvedSrc.src}
                alt={figure.caption ?? figure.title}
                className="relative z-10 h-full w-full object-contain p-3 transition duration-300 group-hover:scale-[1.025] sm:p-4"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink/45 to-transparent" />
              <div className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-md border border-white/15 bg-ink/75 text-cyan shadow-neon backdrop-blur-md">
                <Maximize2 size={15} />
              </div>
            </div>

            <div className="p-3">
              <div className="flex items-center gap-2 text-sm font-semibold leading-5 text-white">
                <Image size={15} className="shrink-0 text-cyan" />
                <span className="truncate">{figure.title}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-300">{figure.caption}</p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
