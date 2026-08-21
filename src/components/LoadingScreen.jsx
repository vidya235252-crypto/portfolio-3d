import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
  { label: "SECURITY MODULE", delay: 250 },
  { label: "REPO SENTINEL", delay: 500 },
  { label: "DETECTION ENGINE", delay: 750 },
  { label: "SYSTEM", delay: 1000, final: true },
];

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1300;

    function tick(now) {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => setVisibleLines(i + 1), line.delay);
    });

    const closeTimer = setTimeout(() => {
      setLeaving(true);
      setTimeout(onDone, 400);
    }, duration + 350);

    return () => clearTimeout(closeTimer);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-bg flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-[300px] font-mono text-[12px]">
            <div className="text-teal tracking-widest mb-4">
              INITIALIZING VIDYA.SEC
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-2">
              <motion.div
                className="h-full bg-gradient-to-r from-teal to-pink"
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </div>
            <div className="text-ink-dimmer mb-5">{progress}%</div>
            <div className="space-y-1.5">
              {BOOT_LINES.map((line, i) => (
                <div
                  key={line.label}
                  className={`flex justify-between transition-opacity duration-300 ${
                    i < visibleLines ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span className="text-ink-dim">{line.label}</span>
                  <span className={line.final ? "text-pink" : "text-teal"}>
                    {line.final ? "READY" : "ONLINE"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
