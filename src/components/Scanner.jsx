import { useEffect, useState } from "react";
import { scanScript } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";

const TONE_CLASS = {
  prompt: "text-teal",
  dim: "text-ink-dimmer",
  crit: "text-pink font-semibold",
  warn: "text-amber font-semibold",
  ok: "text-teal font-semibold",
};

export default function Scanner() {
  const reduced = useReducedMotion();
  const [lineCount, setLineCount] = useState(reduced ? scanScript.length : 0);

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;

    function run() {
      setLineCount(0);
      scanScript.forEach((_, i) => {
        setTimeout(() => {
          if (!cancelled) setLineCount(i + 1);
        }, i * 550);
      });
    }
    run();
    const interval = setInterval(run, scanScript.length * 550 + 2200);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [reduced]);

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.08]">
        <span className="w-[9px] h-[9px] rounded-full bg-pink" />
        <span className="w-[9px] h-[9px] rounded-full bg-amber" />
        <span className="w-[9px] h-[9px] rounded-full bg-teal" />
        <span className="font-mono text-[11px] text-ink-dimmer ml-1.5">
          reposentinel — scan_output
        </span>
      </div>
      <div className="font-mono text-[12.5px] leading-[1.9] px-5 py-5 min-h-[180px]">
        {scanScript.slice(0, lineCount).map((line, i) => (
          <div key={i} className={`${TONE_CLASS[line.tone]} whitespace-pre-wrap`}>
            {line.text}
          </div>
        ))}
      </div>
      <div className="px-5 pb-4 font-mono text-[10.5px] text-ink-dimmer border-t border-white/[0.06] pt-3">
        ⚠ Portfolio visualization — a scripted demo, not a live scan of your
        system.
      </div>
    </div>
  );
}
