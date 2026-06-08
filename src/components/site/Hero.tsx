import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-32"
    >
      {/* grid bg */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="mx-auto w-full max-w-7xl flex-1 px-6 flex flex-col justify-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-white/60"
        >
          ◆ Sidoarjo — Est. 333
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 font-display font-bold leading-[0.85] tracking-tight"
          style={{ fontSize: "clamp(3.5rem, 13vw, 13rem)" }}
        >
          TRIPLETHREE
          <span className="block text-white/30">.HOUSE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 max-w-xl font-display text-lg uppercase tracking-[0.2em] text-white/70 md:text-xl"
        >
          coffee, tea, space &amp; chill
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center gap-6"
        >
          <a href="#menu" className="btn-brutal btn-brutal-hover">
            Explore Menu
          </a>
          <a
            href="#find-us"
            className="group inline-flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-white"
          >
            <span className="relative">
              Visit Us
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-white transition-transform group-hover:scale-x-0" />
            </span>
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
          </a>
        </motion.div>
      </div>

      {/* marquee */}
      <div className="mt-16 overflow-hidden border-y border-white/20 py-4">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.3em]">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-12">
              <span>Open Everyday</span>
              <span className="text-white/40">✦</span>
              <span>07:00 — 23:00</span>
              <span className="text-white/40">✦</span>
              <span>Indie · Garage · Chill</span>
              <span className="text-white/40">✦</span>
              <span>Jl. Bono Timur, Sidoarjo</span>
              <span className="text-white/40">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
