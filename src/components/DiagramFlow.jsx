import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  FileLock2,
  KeyRound,
  MonitorSmartphone,
  PanelTop,
  ServerCog,
  ShieldCheck,
  UserRound,
} from "lucide-react";

const icons = {
  Database,
  FileLock2,
  KeyRound,
  MonitorSmartphone,
  PanelTop,
  ServerCog,
  ShieldCheck,
  UserRound,
};

export default function DiagramFlow({ diagram, accentClass }) {
  if (!diagram?.lanes?.length) return null;

  return (
    <div className="space-y-5">
      {diagram.lanes.map((lane, laneIndex) => (
        <motion.div
          key={lane.label}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 + laneIndex * 0.12, duration: 0.45 }}
          style={{ animationDelay: `${laneIndex * 0.55}s` }}
          className="floating-panel rounded-md border border-white/10 bg-white/[0.045] p-4 shadow-neon backdrop-blur-xl"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className={`h-px flex-1 bg-gradient-to-r ${accentClass} opacity-60`} />
            <p className="text-sm font-semibold text-slate-200">{lane.label}</p>
            <span className={`h-px flex-1 bg-gradient-to-l ${accentClass} opacity-60`} />
          </div>

          <div className="grid gap-3 md:grid-flow-col md:auto-cols-fr md:items-stretch">
            {lane.steps.map((step, index) => {
              const Icon = icons[step.icon] ?? ShieldCheck;
              const isLast = index === lane.steps.length - 1;
              const labelWords = step.label.split(" ");

              return (
                <div key={`${lane.label}-${step.label}`} className="grid gap-3 md:grid-cols-[1fr_auto]">
                  <div
                    className="mini-bounce relative min-h-[112px] overflow-hidden rounded-md border border-cyan-300/20 bg-ink/60 p-3"
                    style={{ animationDelay: `${index * 0.24}s` }}
                  >
                    <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accentClass}`} />
                    <div className="flex h-full min-w-0 flex-col justify-between gap-3">
                      <div className="flex min-w-0 flex-col items-center justify-center gap-2 text-center">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-white/10 bg-white/10 text-cyan">
                          <Icon size={18} />
                        </span>
                        <p className="text-sm font-semibold leading-5 text-white xl:text-base">
                          {labelWords.map((word) => (
                            <span key={word} className="block whitespace-nowrap">
                              {word}
                            </span>
                          ))}
                        </p>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div className={`h-full rounded-full bg-gradient-to-r ${accentClass}`} />
                      </div>
                    </div>
                  </div>

                  {!isLast && (
                    <div className="hidden items-center text-cyan/80 md:flex">
                      <ArrowRight size={22} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
