import { Suspense, lazy } from "react";
import SectionHeading from "../components/SectionHeading";
import ConstellationFallback2D from "../components/ConstellationFallback2D";
import { skillGroups } from "../data/portfolio";
import { useWebGLSupport } from "../hooks/useWebGLSupport";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ConstellationScene = lazy(() => import("../three/ConstellationScene"));

// keep in sync with GROUP_COLORS in three/ConstellationScene.jsx
const GROUP_COLORS = ["#2dd4bf", "#f0508a", "#f2b84b", "#38bdf8", "#a78bfa"];

export default function Skills() {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion();

  return (
    <section id="skills" className="py-24 border-t border-white/[0.08]">
      <div className="wrap px-7 max-w-[1080px] mx-auto">
        <SectionHeading num="02" title="Skill" accent="Constellation" />
        <p className="text-ink-dim text-[14.5px] mb-8 max-w-[520px]">
          Hover a node to reveal its category's skills. Everything shown here
          is a technology I've actually worked with — nothing rated, just
          grouped.
        </p>

        <div className="glass rounded-2xl overflow-hidden h-[440px] md:h-[520px]">
          {webgl ? (
            <Suspense fallback={<div className="w-full h-full" />}>
              <ConstellationScene
                groups={skillGroups}
                centerLabel="SKILLS"
                reducedMotion={reduced}
              />
            </Suspense>
          ) : (
            <div className="h-full flex items-center p-4">
              <ConstellationFallback2D groups={skillGroups} centerLabel="SKILLS" />
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6">
          {skillGroups.map((g, i) => (
            <div key={g.label} className="flex items-center gap-2">
              <span
                className="w-[8px] h-[8px] rounded-full"
                style={{ background: GROUP_COLORS[i % GROUP_COLORS.length] }}
              />
              <span className="font-mono text-[11.5px] text-ink-dim">
                {g.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
