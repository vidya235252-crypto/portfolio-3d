import { heroNodes } from "../data/portfolio";

export default function HeroFallback2D() {
  const radius = 42; // percent of container
  return (
    <div className="relative w-full aspect-square max-w-[480px] mx-auto">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        {heroNodes.map((node, i) => {
          const angle = (i / heroNodes.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * radius;
          const y = 50 + Math.sin(angle) * radius;
          return (
            <line
              key={node.id}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke="#2dd4bf"
              strokeOpacity="0.18"
              strokeWidth="0.4"
            />
          );
        })}
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-pink/25 border border-pink/50 blur-[1px] animate-pulse" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-pink to-fuchsia-700 shadow-[0_0_60px_rgba(240,80,138,0.5)]" />

      {heroNodes.map((node, i) => {
        const angle = (i / heroNodes.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(angle) * radius;
        const y = 50 + Math.sin(angle) * radius;
        return (
          <a
            key={node.id}
            href={node.href}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <div className="w-3 h-3 rounded-full bg-teal shadow-[0_0_14px_rgba(45,212,191,0.7)] group-hover:scale-150 transition-transform" />
            <div className="absolute top-5 left-1/2 -translate-x-1/2 font-mono text-[10px] text-ink-dim whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              {node.label.toUpperCase()}
            </div>
          </a>
        );
      })}
    </div>
  );
}
