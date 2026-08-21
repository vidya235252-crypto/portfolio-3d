import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import { blog } from "../data/portfolio";

export default function Blog() {
  return (
    <section id="blog" className="py-24 border-t border-white/[0.08]">
      <div className="wrap px-7 max-w-[1080px] mx-auto">
        <SectionHeading num="07" title="Research" accent="Archive" />

        <TiltCard maxTilt={3} className="rounded-2xl">
          <a
            href={blog.url}
            target="_blank"
            rel="noreferrer"
            data-cursor-active
            className="block glass rounded-2xl p-8 md:p-10 border border-white/[0.08] hover:border-pink/30 transition-colors"
          >
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="max-w-[560px]">
                <div className="font-mono text-[10.5px] text-ink-dimmer tracking-widest mb-4">
                  ENCRYPTED_DOC // SECVIDYA.LOG
                </div>
                <h3 className="font-display text-[24px] font-semibold mb-3">
                  {blog.name}
                </h3>
                <p className="text-ink-dim text-[14.5px] mb-6">
                  {blog.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {blog.topics.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11.5px] px-2.5 py-1 rounded-md border border-white/10 text-ink-dim"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0.6 }}
                whileHover={{ opacity: 1 }}
                className="font-mono text-[12px] text-pink border border-pink/40 rounded-full px-4 py-2 flex items-center gap-2 whitespace-nowrap"
              >
                <span className="w-[6px] h-[6px] rounded-full bg-pink pulse-dot" />
                Read the blog ↗
              </motion.div>
            </div>
          </a>
        </TiltCard>
      </div>
    </section>
  );
}
