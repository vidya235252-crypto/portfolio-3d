import { motion } from "framer-motion";
import { hud } from "../data/portfolio";

const TONE_CLASS = {
  ok: "text-teal",
  pink: "text-pink",
  neutral: "text-ink",
};

export default function HUD() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="glass rounded-xl px-5 py-4 font-mono text-[11.5px] w-full max-w-[320px]"
    >
      <div className="flex items-center gap-2 mb-3 text-ink-dimmer tracking-widest text-[10px]">
        <span className="w-[6px] h-[6px] rounded-full bg-teal pulse-dot" />
        SYSTEM.STATUS
      </div>
      <div className="space-y-2">
        {hud.map((row) => (
          <div key={row.label} className="flex justify-between gap-4">
            <span className="text-ink-dimmer">{row.label}</span>
            <span className={`font-medium ${TONE_CLASS[row.tone] || "text-ink"}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
