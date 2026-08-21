import { useState } from "react";

const GROUP_COLORS = ["#2dd4bf", "#f0508a", "#f2b84b", "#38bdf8", "#a78bfa"];

export default function ConstellationFallback2D({ groups, centerLabel }) {
  const [activeGroup, setActiveGroup] = useState(null);

  return (
    <div className="glass rounded-2xl p-6 md:p-8">
      <div className="text-center font-mono text-[11px] text-pink tracking-widest mb-6">
        {centerLabel}
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        {groups.map((g, gi) => (
          <div
            key={g.label}
            onMouseEnter={() => setActiveGroup(g.label)}
            onMouseLeave={() => setActiveGroup(null)}
            className="min-w-[160px]"
          >
            <div
              className="font-mono text-[10.5px] tracking-widest mb-3 uppercase"
              style={{ color: GROUP_COLORS[gi % GROUP_COLORS.length] }}
            >
              {g.label}
            </div>
            <div className="flex flex-wrap gap-2 max-w-[220px]">
              {g.skills.map((s) => (
                <span
                  key={s}
                  className="font-mono text-[12px] px-2.5 py-1 rounded-md border transition-all"
                  style={{
                    borderColor:
                      activeGroup && activeGroup !== g.label
                        ? "rgba(255,255,255,0.06)"
                        : `${GROUP_COLORS[gi % GROUP_COLORS.length]}55`,
                    color:
                      activeGroup && activeGroup !== g.label ? "#525a70" : "#eef1f6",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
