import { motion } from "motion/react";
import spaceImg from "@/assets/space.jpg";

export function Space() {
  return (
    <section id="space" className="relative border-t border-white/20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-2 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
              ◆ 02 / Space
            </p>
            <h2
              className="mt-4 font-display font-bold leading-[0.9]"
              style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
            >
              A ROOM <br />
              FOR <span className="text-white/30">SLOW</span> <br />
              HOURS.
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-white/70">
              Concrete walls, warm light, vinyl spinning low. 333 HOUSE is a quiet
              corner built for long conversations, deep work, and the kind of
              afternoons that don't ask anything of you.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-px bg-white/20 max-w-md">
              {[
                { k: "Seats", v: "40+" },
                { k: "WiFi", v: "Fast" },
                { k: "Vinyl", v: "Always" },
                { k: "Vibe", v: "Indie" },
              ].map((s) => (
                <div key={s.k} className="bg-black p-5">
                  <p className="font-display text-xs uppercase tracking-[0.2em] text-white/50">
                    {s.k}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold">{s.v}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden border border-white/20">
              <img
                src={spaceImg}
                alt="Interior 333 HOUSE — brutalist concrete cafe with vinyl shelf"
                width={1280}
                height={1600}
                loading="lazy"
                className="h-full w-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between font-display text-xs uppercase tracking-[0.25em] text-white/80">
                <span>Inside / 333</span>
                <span>N 07° 24'</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
