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

              return (
                <div key={`${lane.label}-${step.label}`} className="grid gap-3 md:grid-cols-[1fr_auto]">
                  <div
                    className="mini-bounce relative min-h-[112px] overflow-hidden rounded-md border border-cyan-300/20 bg-ink/60 p-4"
                    style={{ animationDelay: `${index * 0.24}s` }}
                  >
                    <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accentClass}`} />
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-white/10 bg-white/10 text-cyan">
                          <Icon size={20} />
                        </span>
                        <p className="text-base font-semibold text-white">{step.label}</p>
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
