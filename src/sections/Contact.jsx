import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

const LINKS = [
  { label: "Email", href: profile.links.email },
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Blog", href: profile.links.blog },
];

export default function Contact() {
  return (
    <footer className="relative py-28 border-t border-white/[0.08] overflow-hidden">
      {/* subtle shutdown glow that fades in as the section enters view */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(45,212,191,0.10) 0%, rgba(240,80,138,0.06) 45%, transparent 72%)",
        }}
      />

      <div className="wrap px-7 max-w-[1080px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="font-mono text-[11px] text-teal tracking-[3px] mb-4 flex items-center justify-center gap-2">
            <span className="w-[6px] h-[6px] rounded-full bg-teal pulse-dot" />
            SYSTEM READY.
          </div>
          <h2 className="font-display font-semibold text-[clamp(26px,4vw,38px)] max-w-[600px] mx-auto leading-tight">
            Looking for opportunities to build, break, detect, and secure.
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="font-mono text-[13px] px-6 py-3 rounded-lg border border-white/15 hover:border-teal hover:text-teal transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.08]">
          <div className="font-mono text-[11px] text-ink-dimmer">
            © 2026 {profile.name}
          </div>
          <div className="font-mono text-[10.5px] text-ink-dimmer tracking-widest">
            {profile.handle} — CONNECTION CLOSED
          </div>
        </div>
      </div>
    </footer>
  );
}
