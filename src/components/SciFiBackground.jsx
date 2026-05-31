const particles = [
  ["8%", "18%", "1.8s"],
  ["18%", "62%", "3.2s"],
  ["24%", "32%", "2.4s"],
  ["36%", "78%", "4.1s"],
  ["44%", "14%", "1.1s"],
  ["58%", "52%", "2.7s"],
  ["68%", "26%", "3.5s"],
  ["76%", "72%", "1.9s"],
  ["84%", "44%", "4.8s"],
  ["92%", "18%", "2.2s"],
  ["12%", "84%", "5.2s"],
  ["52%", "88%", "3.9s"],
  ["88%", "86%", "1.6s"],
];

export default function SciFiBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-radial-cyber" />
      <div className="cyber-grid absolute inset-0 opacity-55" />
      <div className="circuit-lines absolute inset-0 opacity-45" />
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-cyan/45 to-transparent" />
      <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-plasma/35 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cyan/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-violet/12 to-transparent" />

      <div className="absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-cyan/12 to-transparent" />

      <div className="absolute left-[7%] top-[18%] h-48 w-48 rotate-45 animate-drift border border-cyan/15 opacity-60" />
      <div className="absolute bottom-[12%] right-[9%] h-64 w-64 rotate-45 animate-drift border border-plasma/15 opacity-50 [animation-delay:1.8s]" />

      {particles.map(([left, top, delay]) => (
        <span
          key={`${left}-${top}`}
          className="absolute h-1 w-1 animate-pulseGlow rounded-full bg-cyan/80 shadow-neon"
          style={{ left, top, animationDelay: delay }}
        />
      ))}

      <div className="corner-frame left-6 top-6 border-l border-t border-cyan/45" />
      <div className="corner-frame right-6 top-6 border-r border-t border-violet/45" />
      <div className="corner-frame bottom-6 left-6 border-b border-l border-violet/45" />
      <div className="corner-frame bottom-6 right-6 border-b border-r border-cyan/45" />
    </div>
  );
}
