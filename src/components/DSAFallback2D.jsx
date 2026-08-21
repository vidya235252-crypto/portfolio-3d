export default function DSAFallback2D({ patterns }) {
  const radius = 40;
  return (
    <div className="relative w-full aspect-square max-w-[420px] mx-auto">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        {patterns.map((_, i) => {
          const angle = (i / patterns.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * radius;
          const y = 50 + Math.sin(angle) * radius;
          return (
            <line
              key={i}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke="#38bdf8"
              strokeOpacity="0.2"
              strokeWidth="0.4"
            />
          );
        })}
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-cyan/20 border border-cyan/50 rotate-45" />
      {patterns.map((label, i) => {
        const angle = (i / patterns.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(angle) * radius;
        const y = 50 + Math.sin(angle) * radius;
        return (
          <div
            key={label}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <div className="w-2.5 h-2.5 bg-teal shadow-[0_0_12px_rgba(45,212,191,0.6)]" />
            <div className="absolute top-4 left-1/2 -translate-x-1/2 font-mono text-[9.5px] text-ink-dim whitespace-nowrap">
              {label.toUpperCase()}
            </div>
          </div>
        );
      })}
    </div>
  );
}
