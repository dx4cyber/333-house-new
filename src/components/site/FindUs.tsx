import { motion } from "motion/react";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";

const MAPS_URL = "https://maps.app.goo.gl/o6c8FwkmZFRxTzN98";
const EMBED_SRC =
  "https://www.google.com/maps?q=Jl.+Bono+Timur,+Ketajen,+Gedangan,+Sidoarjo&output=embed";

export function FindUs() {
  return (
    <section id="find-us" className="relative border-t border-white/20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
            ◆ 03 / Find Us
          </p>
          <h2
            className="mt-4 font-display font-bold leading-none"
            style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}
          >
            COME <span className="text-white/30">THROUGH.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-px bg-white/20 lg:grid-cols-5">
          {/* info column */}
          <div className="space-y-px bg-white/20 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-black p-8"
            >
              <div className="flex items-center gap-3 text-white/50">
                <Clock size={16} />
                <span className="font-display text-xs uppercase tracking-[0.3em]">
                  Hours
                </span>
              </div>
              <p className="mt-4 font-display text-xs uppercase tracking-[0.25em] text-white/60">
                Everyday
              </p>
              <p className="mt-2 font-display text-4xl font-bold md:text-5xl">
                07:00 — 23:00
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-black p-8"
            >
              <div className="flex items-center gap-3 text-white/50">
                <MapPin size={16} />
                <span className="font-display text-xs uppercase tracking-[0.3em]">
                  Address
                </span>
              </div>
              <p className="mt-4 font-display text-xl leading-relaxed">
                Jl. Bono Timur, Ketajen,<br />
                Kec. Gedangan,<br />
                Kabupaten Sidoarjo.
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-brutal btn-brutal-hover mt-8 gap-2"
              >
                Open in Maps <ArrowUpRight size={16} />
              </a>
            </motion.div>
          </div>

          {/* map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative bg-black lg:col-span-3"
          >
            <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <iframe
                src={EMBED_SRC}
                className="map-dark absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="333 HOUSE location"
              />
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-black px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white border border-white hover:bg-white hover:text-black transition-colors"
              >
                Directions <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
