import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import HUD from "../components/HUD";
import HeroFallback2D from "../components/HeroFallback2D";
import { useWebGLSupport } from "../hooks/useWebGLSupport";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useIsMobile } from "../hooks/useIsMobile";

const HeroScene = lazy(() => import("../three/HeroScene"));

export default function Hero() {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <header className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="absolute inset-0">
        {isMobile ? null : webgl ? (
          <Suspense fallback={<div className="w-full h-full" />}>
            <HeroScene reducedMotion={reduced} />
          </Suspense>
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-70">
            <HeroFallback2D />
          </div>
        )}
      </div>

      {/* readability scrim so text stays crisp over the 3D scene — darkest
          behind the copy on the left, clearing toward the 3D cluster on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/55 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/10 pointer-events-none" />

      <div className="relative z-10 wrap px-7 max-w-[1080px] mx-auto w-full grid md:grid-cols-[1.3fr_0.7fr] gap-10 items-end pt-28 pb-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[12.5px] tracking-[3px] text-pink font-semibold mb-5 flex items-center gap-2.5"
          >
            <span className="w-[18px] h-px bg-pink" />
            {profile.eyebrow}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-[clamp(40px,7vw,74px)] leading-[1.02] tracking-[-1.5px] mb-5"
          >
            {profile.name}
            <span className="text-teal">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[18px] text-ink-dim max-w-[560px] mb-9"
          >
            {profile.roleLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#work"
              className="font-mono text-[13px] font-medium px-6 py-3 rounded-lg bg-pink text-[#150910] hover:bg-[#ff679e] hover:shadow-[0_0_24px_rgba(240,80,138,0.35)] transition-all"
            >
              View Projects
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] px-6 py-3 rounded-lg border border-white/15 hover:border-teal hover:text-teal transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] px-6 py-3 rounded-lg border border-white/15 hover:border-teal hover:text-teal transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.blog}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] px-6 py-3 rounded-lg border border-white/15 hover:border-teal hover:text-teal transition-colors"
            >
              Blog
            </a>
            <a
              href={profile.links.email}
              className="font-mono text-[13px] px-6 py-3 rounded-lg border border-white/15 hover:border-teal hover:text-teal transition-colors"
            >
              Contact
            </a>
          </motion.div>
        </div>

        <div className="flex md:justify-end">
          <HUD />
        </div>
      </div>
    </header>
  );
}
