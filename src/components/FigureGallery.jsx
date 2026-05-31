import { motion } from "framer-motion";
import { Image, Maximize2 } from "lucide-react";

export default function FigureGallery({ figures = [], onOpenImage }) {
  if (!figures.length) return null;

  return (
    <div className={`grid gap-4 ${figures.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {figures.map((figure, index) => (
        <motion.button
          key={figure.src}
          type="button"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 + index * 0.08, duration: 0.38 }}
          onClick={() => onOpenImage?.(figure)}
          className="floating-panel group relative overflow-hidden rounded-md border border-cyan-300/20 bg-white/[0.055] text-left shadow-neon outline-none backdrop-blur-xl transition duration-200 hover:-translate-y-1 hover:border-cyan-200/50 focus-visible:ring-2 focus-visible:ring-cyan/70"
          style={{ animationDelay: `${index * 0.35}s` }}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-ink/80">
            <img
              src={figure.src}
              alt={figure.caption ?? figure.title}
              className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-[1.03]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent opacity-90" />
            <div className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-md border border-white/15 bg-ink/70 text-cyan shadow-neon backdrop-blur-md">
              <Maximize2 size={17} />
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Image size={16} className="text-cyan" />
              {figure.title}
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-300">{figure.caption}</p>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
