import { AnimatePresence, motion } from "framer-motion";

const stars = Array.from({ length: 82 }, (_, index) => ({
  left: `${(index * 37 + 9) % 100}%`,
  top: `${(index * 53 + 13) % 100}%`,
  size: index % 7 === 0 ? "4px" : index % 4 === 0 ? "3px" : index % 2 === 0 ? "2px" : "1px",
  delay: `${(index % 12) * 0.28}s`,
  duration: `${3.5 + (index % 8) * 0.55}s`,
}));

const matrixColumns = Array.from({ length: 34 }, (_, index) => {
  const chars = ["0", "1", ">", "{", "}", "/", "$", "#"];
  const stream = Array.from({ length: 28 }, (_, charIndex) => chars[(index * 3 + charIndex * 5) % chars.length]).join("\n");

  return {
    left: `${index * 3}%`,
    stream,
    delay: `${(index % 9) * -0.9}s`,
    duration: `${5.6 + (index % 8) * 0.55}s`,
  };
});

const nodes = Array.from({ length: 16 }, (_, index) => ({
  left: `${(index * 19 + 8) % 92}%`,
  top: `${(index * 31 + 16) % 82}%`,
  delay: `${index * 0.18}s`,
}));

const hexCells = Array.from({ length: 36 }, (_, index) => ({
  left: `${(index * 13 + 3) % 96}%`,
  top: `${(index * 17 + 5) % 90}%`,
  delay: `${(index % 12) * 0.22}s`,
}));

const dataBars = Array.from({ length: 22 }, (_, index) => ({
  top: `${index * 4.5}%`,
  width: `${18 + ((index * 11) % 44)}%`,
  delay: `${index * 0.12}s`,
}));

function HudFrame() {
  return (
    <>
      <div className="corner-frame left-6 top-6 border-l border-t border-cyan/45" />
      <div className="corner-frame right-6 top-6 border-r border-t border-violet/45" />
      <div className="corner-frame bottom-6 left-6 border-b border-l border-violet/45" />
      <div className="corner-frame bottom-6 right-6 border-b border-r border-cyan/45" />
    </>
  );
}

function StarsScene() {
  return (
    <>
      <div className="star-nebula" />
      <div className="starfield absolute inset-0">
        {stars.map((star, index) => (
          <span
            key={`star-${index}`}
            className="absolute rounded-full bg-cyan/85 shadow-neon"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>
      <div className="comet comet-a" />
      <div className="comet comet-b" />
      <div className="comet comet-c" />
    </>
  );
}

function MatrixScene() {
  return (
    <div className="matrix-rain absolute inset-0">
      {matrixColumns.map((column, index) => (
        <span
          key={`matrix-${index}`}
          className="matrix-column"
          style={{
            left: column.left,
            animationDelay: column.delay,
            animationDuration: column.duration,
          }}
        >
          {column.stream}
        </span>
      ))}
    </div>
  );
}

function BlackHoleScene() {
  return (
    <div className="black-hole-system">
      <div className="black-hole-disk disk-a" />
      <div className="black-hole-disk disk-b" />
      <div className="black-hole-ring ring-a" />
      <div className="black-hole-ring ring-b" />
      <div className="black-hole-core" />
    </div>
  );
}

function NeuralScene() {
  return (
    <div className="neural-field absolute inset-0">
      <svg className="neural-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M6 22 C22 8, 34 58, 48 38 S78 18, 94 44" />
        <path d="M10 72 C28 48, 44 82, 58 56 S82 42, 96 76" />
        <path d="M18 12 C30 28, 48 20, 62 34 S78 62, 90 54" />
      </svg>
      {nodes.map((node, index) => (
        <span
          key={`node-${index}`}
          className="neural-node"
          style={{ left: node.left, top: node.top, animationDelay: node.delay }}
        />
      ))}
    </div>
  );
}

function OrbitScene() {
  return (
    <div className="orbit-system">
      <div className="orbit-ring orbit-ring-a"><span /></div>
      <div className="orbit-ring orbit-ring-b"><span /></div>
      <div className="orbit-ring orbit-ring-c"><span /></div>
      <div className="orbit-core" />
    </div>
  );
}

function RadarScene() {
  return (
    <div className="radar-system">
      <div className="radar-circle radar-one" />
      <div className="radar-circle radar-two" />
      <div className="radar-circle radar-three" />
      <div className="radar-sweep" />
      <span className="radar-blip blip-a" />
      <span className="radar-blip blip-b" />
      <span className="radar-blip blip-c" />
    </div>
  );
}

function CircuitScene() {
  return (
    <>
      <div className="circuit-board absolute inset-0" />
      <div className="signal-trace trace-a" />
      <div className="signal-trace trace-b" />
      <div className="signal-trace trace-c" />
    </>
  );
}

function ScannerScene() {
  return (
    <>
      <div className="scanner-grid absolute inset-0" />
      <div className="scanner-beam beam-a" />
      <div className="scanner-beam beam-b" />
      <div className="scanner-panel panel-a" />
      <div className="scanner-panel panel-b" />
    </>
  );
}

function ShieldScene() {
  return (
    <div className="shield-aura">
      <div className="shield-ring shield-ring-a" />
      <div className="shield-ring shield-ring-b" />
      <div className="shield-mark" />
    </div>
  );
}

function DatabaseScene() {
  return (
    <>
      <div className="database-tower">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="data-bars">
        {dataBars.map((bar, index) => (
          <span key={`data-${index}`} style={{ top: bar.top, width: bar.width, animationDelay: bar.delay }} />
        ))}
      </div>
    </>
  );
}

function GlitchScene() {
  return (
    <>
      <div className="glitch-field absolute inset-0" />
      <div className="glitch-slice slice-a" />
      <div className="glitch-slice slice-b" />
      <div className="glitch-slice slice-c" />
      <div className="glitch-slice slice-d" />
    </>
  );
}

function HexScene() {
  return (
    <div className="hex-field absolute inset-0">
      {hexCells.map((cell, index) => (
        <span
          key={`hex-${index}`}
          className="hex-cell"
          style={{ left: cell.left, top: cell.top, animationDelay: cell.delay }}
        />
      ))}
    </div>
  );
}

function AuroraScene() {
  return (
    <>
      <div className="aurora-ribbon ribbon-a" />
      <div className="aurora-ribbon ribbon-b" />
      <div className="aurora-ribbon ribbon-c" />
    </>
  );
}

function NovaScene() {
  return (
    <div className="nova-system">
      <div className="nova-core" />
      <div className="nova-ring nova-ring-a" />
      <div className="nova-ring nova-ring-b" />
      <div className="nova-ray ray-a" />
      <div className="nova-ray ray-b" />
      <div className="nova-ray ray-c" />
    </div>
  );
}

const sceneMap = {
  stars: StarsScene,
  matrix: MatrixScene,
  blackhole: BlackHoleScene,
  neural: NeuralScene,
  orbit: OrbitScene,
  radar: RadarScene,
  circuit: CircuitScene,
  scanner: ScannerScene,
  shield: ShieldScene,
  database: DatabaseScene,
  glitch: GlitchScene,
  hex: HexScene,
  aurora: AuroraScene,
  nova: NovaScene,
};

export default function SciFiBackground({ variant = "stars" }) {
  const Scene = sceneMap[variant] ?? StarsScene;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`absolute inset-0 bg-radial-cyber scene-wash scene-${variant}`} />
      <div className="cyber-grid absolute inset-0 opacity-40" />

      <AnimatePresence mode="wait">
        <motion.div
          key={variant}
          initial={{ opacity: 0, scale: 1.02, filter: "blur(12px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.98, filter: "blur(12px)" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Scene />
        </motion.div>
      </AnimatePresence>

      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-cyan/45 to-transparent" />
      <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-plasma/35 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-cyan/12 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
      <HudFrame />
    </div>
  );
}
