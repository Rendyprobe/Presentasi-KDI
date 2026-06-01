import { motion } from "framer-motion";
import {
  Activity,
  Archive,
  Ban,
  Braces,
  Code2,
  Database,
  FileLock2,
  Filter,
  GitPullRequest,
  GraduationCap,
  KeyRound,
  LockKeyhole,
  MonitorSmartphone,
  MousePointerClick,
  Repeat2,
  ScanLine,
  ServerCog,
  Shield,
  ShieldCheck,
  TextCursorInput,
  TriangleAlert,
  Workflow,
  Zap,
} from "lucide-react";
import ComparisonGrid from "./ComparisonGrid.jsx";
import DiagramFlow from "./DiagramFlow.jsx";
import FigureGallery from "./FigureGallery.jsx";

const accentText = {
  cyan: "text-cyan",
  violet: "text-violet",
  plasma: "text-plasma",
  acid: "text-acid",
  amber: "text-amber",
};

const accentGradient = {
  cyan: "from-cyan via-sky-300 to-violet",
  violet: "from-violet via-cyan to-plasma",
  plasma: "from-plasma via-violet to-cyan",
  acid: "from-acid via-cyan to-violet",
  amber: "from-amber via-cyan to-plasma",
};

const iconMap = {
  Activity,
  Archive,
  Ban,
  Braces,
  Code2,
  Database,
  FileLock2,
  Filter,
  GitPullRequest,
  GraduationCap,
  Input: TextCursorInput,
  KeyRound,
  LockKeyhole,
  MonitorSmartphone,
  MousePointerClick,
  Repeat2,
  ServerCog,
  ShieldCheck,
  TriangleAlert,
  Workflow,
};

const slideMotion = {
  initial: { opacity: 0, x: 42, scale: 0.985, filter: "blur(14px)" },
  animate: { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, x: -42, scale: 0.985, filter: "blur(14px)" },
};

function Badge({ children, accent }) {
  return (
    <div className="hud-badge inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-200 shadow-neon backdrop-blur-xl">
      <ScanLine size={14} className={accentText[accent]} />
      {children}
    </div>
  );
}

function PointList({ points, accent }) {
  return (
    <ul className="mt-7 grid gap-3">
      {points.map((point, index) => (
        <motion.li
          key={point}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 + index * 0.05, duration: 0.35 }}
          className="grid grid-cols-[auto_1fr] items-start gap-3 text-sm leading-6 text-slate-300 md:text-base"
        >
          <span
            className={`signal-dot mt-2 h-2 w-2 rounded-full bg-gradient-to-r ${accentGradient[accent]} shadow-neon`}
            aria-hidden="true"
          />
          <span>{point}</span>
        </motion.li>
      ))}
    </ul>
  );
}

function IconCard({ card, index, accent }) {
  const Icon = iconMap[card.icon] ?? ShieldCheck;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.16 + index * 0.08, duration: 0.38 }}
      style={{ animationDelay: `${index * 0.45}s` }}
      className="floating-panel relative overflow-hidden rounded-md border border-white/10 bg-white/[0.055] p-4 shadow-violet backdrop-blur-xl"
    >
      <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accentGradient[accent]}`} />
      <div className="flex items-start gap-3">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-md border border-white/10 bg-white/10 ${accentText[accent]}`}>
          <Icon size={21} />
        </span>
        <div>
          <h3 className="text-base font-semibold text-white">{card.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{card.body}</p>
        </div>
      </div>
    </motion.article>
  );
}

function CoverVisual({ slide, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, rotateX: 8 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      transition={{ delay: 0.18, duration: 0.6 }}
      className="floating-panel hero-panel relative min-h-[430px] overflow-hidden rounded-md border border-cyan-300/20 bg-white/[0.045] p-6 shadow-neon backdrop-blur-xl"
    >
      <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accentGradient[accent]}`} />
      <div className="absolute inset-5 rounded-md border border-white/10" />
      <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-cyan/25" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-violet/15" />

      <div className="relative z-10 flex h-full min-h-[378px] flex-col items-center justify-center text-center">
        <div className="grid h-28 w-28 place-items-center rounded-md border border-cyan-300/25 bg-cyan/10 text-cyan shadow-neon">
          <Shield size={58} strokeWidth={1.4} />
        </div>

        <div className="mt-8 grid w-full max-w-md grid-cols-3 gap-3">
          {(slide.highlights ?? []).map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + index * 0.1, duration: 0.35 }}
              style={{ animationDelay: `${index * 0.3}s` }}
              className="mini-bounce rounded-md border border-white/10 bg-ink/55 px-3 py-3 text-sm font-semibold text-slate-200"
            >
              {item}
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-4 text-cyan/80">
          <Database size={28} />
          <span className={`h-px w-24 bg-gradient-to-r ${accentGradient[accent]}`} />
          <MonitorSmartphone size={28} />
        </div>

        <p className="mt-7 max-w-lg text-lg font-semibold text-white">{slide.quote}</p>
      </div>
    </motion.div>
  );
}

function CardsVisual({ cards = [], accent }) {
  return (
    <div className={`grid gap-4 ${cards.length > 3 ? "md:grid-cols-2" : ""}`}>
      {cards.map((card, index) => (
        <IconCard key={card.title} card={card} index={index} accent={accent} />
      ))}
    </div>
  );
}

function ImpactVisual({ points, accent }) {
  const icons = [Database, KeyRound, TriangleAlert, Activity, ShieldCheck];

  return (
    <div className="grid gap-3">
      {points.map((point, index) => {
        const Icon = icons[index % icons.length];
        return (
          <motion.div
            key={point}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.16 + index * 0.07, duration: 0.35 }}
            style={{ animationDelay: `${index * 0.34}s` }}
            className="floating-panel relative flex items-center gap-4 overflow-hidden rounded-md border border-white/10 bg-white/[0.052] p-4 backdrop-blur-xl"
          >
            <div className={`absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b ${accentGradient[accent]}`} />
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-md bg-white/10 ${accentText[accent]}`}>
              <Icon size={20} />
            </span>
            <p className="text-sm leading-6 text-slate-200 md:text-base">{point}</p>
          </motion.div>
        );
      })}
    </div>
  );
}

function TimelineVisual({ cards = [], accent }) {
  return (
    <div className="relative space-y-4">
      <div className={`absolute bottom-7 left-5 top-7 w-px bg-gradient-to-b ${accentGradient[accent]}`} />
      {cards.map((card, index) => (
        <div key={card.title} className="relative pl-10">
          <span className={`signal-dot absolute left-[14px] top-5 h-4 w-4 rounded-full bg-gradient-to-r ${accentGradient[accent]} shadow-neon`} />
          <IconCard card={card} index={index} accent={accent} />
        </div>
      ))}
    </div>
  );
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function TeamVisual({ members = [], accent }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {members.map((member, index) => (
        <motion.article
          key={member.name}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 + index * 0.08, duration: 0.38 }}
          className="floating-panel relative overflow-hidden rounded-md border border-white/10 bg-white/[0.055] p-4 shadow-violet backdrop-blur-xl"
        >
          <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accentGradient[accent]}`} />
          <div className="flex items-start gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border border-white/15 bg-white/10 shadow-neon">
              <div
                className={`absolute inset-0 grid place-items-center bg-gradient-to-br ${accentGradient[accent]} text-2xl font-black text-ink`}
                aria-hidden="true"
              >
                {getInitials(member.name)}
              </div>
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={`Foto ${member.name}`}
                  className="relative h-full w-full object-cover"
                  loading="eager"
                />
              ) : null}
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold leading-6 text-white">{member.name}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">NIM</p>
              <p className="mt-1 text-sm font-semibold leading-5 text-slate-200">{member.nim}</p>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

function ClosingVisual({ slide, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18, duration: 0.55 }}
      className="floating-panel hero-panel relative min-h-[360px] overflow-hidden rounded-md border border-cyan-300/20 bg-white/[0.05] p-8 shadow-neon backdrop-blur-xl"
    >
      <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accentGradient[accent]}`} />
      <div className="absolute -right-10 -top-10 h-36 w-36 rotate-45 border border-cyan/20" />
      <div className="absolute -bottom-12 -left-8 h-40 w-40 rotate-45 border border-violet/20" />
      <div className="relative z-10 flex min-h-[300px] flex-col justify-center">
        <Zap size={38} className={accentText[accent]} />
        <p className="mt-7 text-4xl font-black leading-tight text-white md:text-5xl">{slide.quote}</p>
        <div className="mt-8 grid gap-3 text-sm text-slate-300">
          {(slide.highlights ?? []).map((label) => (
            <div key={label} className="flex items-center gap-3">
              <span className={`energy-line h-px w-10 bg-gradient-to-r ${accentGradient[accent]}`} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function VisualPanel({ slide, accent, onOpenImage }) {
  if (slide.figures?.length && slide.visualType !== "submission") {
    return <FigureGallery figures={slide.figures} onOpenImage={onOpenImage} />;
  }

  if (slide.visualType === "cover") {
    return <CoverVisual slide={slide} accent={accent} />;
  }

  if (slide.visualType === "diagram") {
    return <DiagramFlow diagram={slide.diagram} accentClass={accentGradient[accent]} />;
  }

  if (slide.visualType === "comparison") {
    return <ComparisonGrid rows={slide.comparison} />;
  }

  if (slide.visualType === "impact") {
    return <ImpactVisual points={slide.points} accent={accent} />;
  }

  if (slide.visualType === "timeline") {
    return <TimelineVisual cards={slide.cards} accent={accent} />;
  }

  if (slide.visualType === "team") {
    return <TeamVisual members={slide.members} accent={accent} />;
  }

  if (slide.visualType === "submission") {
    return <FigureGallery figures={slide.figures} onOpenImage={onOpenImage} />;
  }

  if (slide.visualType === "closing") {
    return <ClosingVisual slide={slide} accent={accent} />;
  }

  return <CardsVisual cards={slide.cards} accent={accent} />;
}

export default function Slide({ slide, onOpenImage }) {
  const accent = slide.accent ?? "cyan";

  return (
    <motion.section
      variants={slideMotion}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-screen items-center px-5 pb-28 pt-24 sm:px-8 lg:h-screen lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="min-w-0">
          <Badge accent={accent}>{slide.badge}</Badge>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="kinetic-title mt-6 max-w-4xl text-4xl font-black leading-tight text-white md:text-5xl xl:text-6xl"
          >
            {slide.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.42 }}
            className={`mt-5 max-w-3xl text-lg font-semibold leading-8 md:text-xl ${accentText[accent]}`}
          >
            {slide.subtitle}
          </motion.p>

          {slide.points?.length ? <PointList points={slide.points} accent={accent} /> : null}
        </div>

        <div className="min-w-0">
          <VisualPanel slide={slide} accent={accent} onOpenImage={onOpenImage} />
        </div>
      </div>
    </motion.section>
  );
}
