import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import { certifications } from "../data/portfolio";

export default function Certifications() {
  return (
    <section id="certs" className="py-24 border-t border-white/[0.08]">
      <div className="wrap px-7 max-w-[1080px] mx-auto">
        <SectionHeading num="05" title="Credential" accent="Archive" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <TiltCard maxTilt={10} className="rounded-2xl h-full">
                <div className="glass rounded-2xl p-6 h-full flex flex-col justify-between border border-white/[0.08] hover:border-teal/30 transition-colors">
                  <div>
                    <div className="flex items-center gap-2 mb-4 font-mono text-[10px] text-ink-dimmer tracking-widest">
                      <span className="w-[5px] h-[5px] rounded-full bg-teal" />
                      CREDENTIAL // {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="font-display text-[15.5px] font-semibold leading-snug mb-2">
                      {cert.name}
                    </h3>
                    <p className="font-mono text-[11px] text-ink-dimmer">
                      {cert.meta}
                    </p>
                  </div>
                  <div className="mt-6 font-mono text-[11px] text-teal">
                    {cert.date}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
