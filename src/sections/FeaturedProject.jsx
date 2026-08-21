import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import Scanner from "../components/Scanner";
import { featuredProject, pipeline } from "../data/portfolio";

export default function FeaturedProject() {
  return (
    <section id="work" className="py-24 border-t border-white/[0.08]">
      <div className="wrap px-7 max-w-[1080px] mx-auto">
        <SectionHeading num="03" title="Featured" accent="Project" />

        <TiltCard maxTilt={3} className="rounded-2xl">
          <div className="glass rounded-2xl p-7 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
              <h3 className="font-display text-[26px] font-semibold">
                {featuredProject.name}
              </h3>
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11.5px] text-teal border border-teal/40 rounded-full px-3 py-1.5 flex items-center gap-2"
              >
                <span className="w-[6px] h-[6px] rounded-full bg-teal pulse-dot" />
                Live Demo ↗
              </a>
            </div>
            <p className="text-ink-dim text-[15px] max-w-[640px] mb-8">
              {featuredProject.description}
            </p>

            {/* PIPELINE VISUALIZATION */}
            <div className="mb-8 overflow-x-auto">
              <div className="flex items-stretch gap-0 min-w-max py-2">
                {pipeline.map((stage, i) => (
                  <motion.div
                    key={stage}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.45 }}
                    className="flex items-center"
                  >
                    <div
                      className={`rounded-xl border px-4 py-3 font-mono text-[11.5px] whitespace-nowrap ${
                        i === 0 || i === pipeline.length - 1
                          ? "border-white/15 text-ink-dim bg-white/[0.02]"
                          : "border-teal/30 text-teal bg-teal/[0.05]"
                      }`}
                    >
                      {stage}
                    </div>
                    {i < pipeline.length - 1 && (
                      <span className="mx-2 text-ink-dimmer">→</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-8">
              {featuredProject.features.map((f) => (
                <div key={f} className="flex gap-2.5 text-[13.5px] text-ink-dim">
                  <span className="text-pink">▸</span>
                  {f}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {featuredProject.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono text-[12px] px-3 py-1.5 rounded-md border border-white/10 text-ink-dim"
                >
                  {s}
                </span>
              ))}
            </div>

            <Scanner />

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[13px] font-medium px-6 py-3 rounded-lg bg-pink text-[#150910] hover:bg-[#ff679e] transition-colors"
              >
                LAUNCH LIVE SCANNER
              </a>
              <a
                href={featuredProject.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[13px] px-6 py-3 rounded-lg border border-white/15 hover:border-teal hover:text-teal transition-colors"
              >
                VIEW SOURCE ↗
              </a>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
