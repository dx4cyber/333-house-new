import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { menu, formatPrice, type MenuCategory } from "@/lib/menu-data";

export function MenuSection() {
  const [active, setActive] = useState<string>(menu[0].id);
  const current = menu.find((c) => c.id === active) as MenuCategory;

  return (
    <section id="menu" className="relative border-t border-white/20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
              ◆ 01 / Menu
            </p>
            <h2
              className="mt-4 font-display font-bold leading-none"
              style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}
            >
              OUR MENU
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/60">
            Brewed, poured, and plated daily. All prices in thousand rupiah.
          </p>
        </motion.div>

        {/* tabs */}
        <div className="mt-12 flex flex-wrap gap-0 border-y border-white/20">
          {menu.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`relative flex-1 min-w-[120px] px-6 py-5 font-display text-sm font-semibold uppercase tracking-[0.25em] transition-colors ${
                  isActive ? "bg-white text-black" : "text-white/60 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mt-12 space-y-16"
          >
            {current.groups.map((group, gi) => (
              <div key={gi}>
                {group.title && (
                  <h3 className="mb-6 font-display text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                    — {group.title}
                  </h3>
                )}
                <ul className="grid gap-px bg-white/20 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <motion.li
                      key={item.name}
                      whileHover={{ scale: 1.015 }}
                      className="group relative flex items-baseline justify-between bg-black p-6 transition-colors hover:bg-white/[0.03]"
                    >
                      <span className="absolute inset-0 border border-transparent transition-colors group-hover:border-white" />
                      <span className="font-display text-base font-medium uppercase tracking-wide">
                        {item.name}
                      </span>
                      <span className="ml-4 font-display text-base font-bold tabular-nums text-white/90">
                        {formatPrice(item.price)}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
