import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolio";

const STAT_ROWS = [
  { k: "TryHackMe rank", v: profile.stats.tryhackmeRank, tone: "text-pink" },
  { k: "Focus", v: profile.stats.focus, tone: "text-ink" },
  { k: "Location", v: profile.stats.location, tone: "text-ink" },
];

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-white/[0.08]">
      <div className="wrap px-7 max-w-[1080px] mx-auto">
        <SectionHeading num="01" title="Identity" accent="/ Profile" />

        <div className="grid md:grid-cols-[1.3fr_1fr] gap-14">
          <div className="glass rounded-2xl p-7 md:p-9 relative overflow-hidden">
            <div className="font-mono text-[11px] text-teal tracking-widest mb-5 flex items-center gap-2">
              <span className="w-[6px] h-[6px] rounded-full bg-teal pulse-dot" />
              whoami --verbose
            </div>
            {profile.bio.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-ink-dim text-[15.5px] leading-relaxed mb-4 max-w-[520px]"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <div className="flex flex-col border-t border-white/[0.08]">
            {STAT_ROWS.map((row, i) => (
              <motion.div
                key={row.k}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ x: 4, borderColor: "rgba(45,212,191,0.35)" }}
                className="flex justify-between items-center py-4 border-b border-white/[0.08] font-mono text-[13.5px] cursor-default transition-colors"
              >
                <span className="text-ink-dim">{row.k}</span>
                <span className={`font-medium ${row.tone}`}>{row.v}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
