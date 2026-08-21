import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems.map((n) => n.id));

  function go(id) {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[900px]">
        <div className="glass rounded-2xl px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-[13px] font-semibold tracking-wide">
            <span className="w-[7px] h-[7px] rounded-full bg-teal pulse-dot" />
            {profile.handle}
          </div>

          <div className="hidden md:flex items-center gap-1 font-mono text-[12px]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`relative px-3 py-1.5 rounded-lg transition-colors ${
                  active === item.id ? "text-teal" : "text-ink-dim hover:text-ink"
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-teal/10 border border-teal/30"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            ))}
          </div>

          <button
            className="md:hidden font-mono text-[12px] text-ink-dim"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass mt-2 rounded-2xl p-2 md:hidden"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl font-mono text-[13px] ${
                    active === item.id ? "text-teal bg-teal/10" : "text-ink-dim"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
