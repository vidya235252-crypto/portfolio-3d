import { Suspense, lazy } from "react";
import SectionHeading from "../components/SectionHeading";
import DSAFallback2D from "../components/DSAFallback2D";
import { dsa } from "../data/portfolio";
import { useWebGLSupport } from "../hooks/useWebGLSupport";
import { useReducedMotion } from "../hooks/useReducedMotion";

const DSAScene = lazy(() => import("../three/DSAScene"));

export default function DSA() {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion();

  return (
    <section id="dsa" className="py-24 border-t border-white/[0.08]">
      <div className="wrap px-7 max-w-[1080px] mx-auto">
        <SectionHeading num="06" title="Problem-Solving" accent="Graph" />

        <div className="grid md:grid-cols-[1fr_1.1fr] gap-10 items-center">
          <div>
            <div className="grid grid-cols-2 gap-4 max-w-[380px] mb-8">
              <div className="glass rounded-xl p-5 border border-white/[0.08]">
                <div className="font-display text-[30px] font-bold text-teal">
                  {dsa.problemsSolved}
                </div>
                <div className="font-mono text-[10.5px] text-ink-dimmer tracking-wide mt-1">
                  PROBLEMS SOLVED
                </div>
              </div>
              <div className="glass rounded-xl p-5 border border-white/[0.08]">
                <div className="font-display text-[30px] font-bold text-cyan">
                  {dsa.corePatterns}
                </div>
                <div className="font-mono text-[10.5px] text-ink-dimmer tracking-wide mt-1">
                  CORE PATTERNS
                </div>
              </div>
            </div>
            <p className="text-ink-dim text-[15px] max-w-[480px] mb-7">
              {dsa.note}
            </p>
            <a
              href={dsa.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block font-mono text-[13px] px-6 py-3 rounded-lg border border-white/15 hover:border-teal hover:text-teal transition-colors"
            >
              View LeetCode Profile ↗
            </a>
          </div>

          <div className="glass rounded-2xl overflow-hidden h-[360px] md:h-[420px]">
            {webgl ? (
              <Suspense fallback={<div className="w-full h-full" />}>
                <DSAScene patterns={dsa.patterns} reducedMotion={reduced} />
              </Suspense>
            ) : (
              <div className="h-full flex items-center justify-center p-4">
                <DSAFallback2D patterns={dsa.patterns} />
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            {dsa.patterns.map((p) => (
              <span
                key={p}
                className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-ink-dim"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
