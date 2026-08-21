import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import { otherProjects } from "../data/portfolio";

export default function OtherProjects() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="py-24 border-t border-white/[0.08]">
      <div className="wrap px-7 max-w-[1080px] mx-auto">
        <SectionHeading num="04" title="Other Work" />

        <div className="grid sm:grid-cols-2 gap-5">
          {otherProjects.map((p) => (
            <TiltCard key={p.name} maxTilt={6} className="rounded-2xl cursor-pointer">
              <button
                onClick={() => setExpanded(p)}
                className="text-left w-full glass rounded-2xl p-6 hover:border-white/20 transition-colors border border-white/[0.08]"
                data-cursor-active
              >
                <h3 className="font-display text-[18px] font-semibold mb-2">
                  {p.name}
                </h3>
                <p className="text-ink-dim text-[13.5px] mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[12px] px-2.5 py-1 rounded-md border border-white/10 text-ink-dim"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </button>
            </TiltCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setExpanded(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-8 max-w-[480px] w-full"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-display text-[22px] font-semibold">
                  {expanded.name}
                </h3>
                <button
                  onClick={() => setExpanded(null)}
                  className="font-mono text-[11px] text-ink-dimmer hover:text-ink"
                  aria-label="Close"
                >
                  CLOSE
                </button>
              </div>
              <p className="text-ink-dim text-[14.5px] mb-6">{expanded.description}</p>
              <div className="flex flex-wrap gap-2">
                {expanded.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[12px] px-2.5 py-1 rounded-md border border-teal/30 text-teal"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
