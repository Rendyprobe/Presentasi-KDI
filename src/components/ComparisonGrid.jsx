import { motion } from "framer-motion";
import { Database, MonitorSmartphone } from "lucide-react";

export default function ComparisonGrid({ rows }) {
  if (!rows?.length) return null;

  return (
    <div className="floating-panel overflow-hidden rounded-md border border-white/10 bg-white/[0.045] shadow-violet backdrop-blur-xl">
      <div className="grid grid-cols-[.86fr_1fr_1fr] border-b border-white/10 bg-white/[0.06] text-sm font-semibold text-slate-200">
        <div className="p-4">Aspek</div>
        <div className="flex items-center gap-2 border-l border-white/10 p-4 text-cyan">
          <Database size={18} />
          SQL Injection
        </div>
        <div className="flex items-center gap-2 border-l border-white/10 p-4 text-plasma">
          <MonitorSmartphone size={18} />
          XSS
        </div>
      </div>

      {rows.map((row, index) => (
        <motion.div
          key={row.category}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 + index * 0.08, duration: 0.35 }}
          className="grid grid-cols-[.86fr_1fr_1fr] border-b border-white/10 last:border-b-0"
        >
          <div className="bg-white/[0.035] p-4 text-sm font-semibold text-white">{row.category}</div>
          <div className="border-l border-white/10 p-4 text-sm leading-6 text-slate-300">{row.sql}</div>
          <div className="border-l border-white/10 p-4 text-sm leading-6 text-slate-300">{row.xss}</div>
        </motion.div>
      ))}
    </div>
  );
}
