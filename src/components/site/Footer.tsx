import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/20 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div
          className="font-display font-bold leading-[0.85] tracking-tight"
          style={{ fontSize: "clamp(3rem, 12vw, 11rem)" }}
        >
          333<span className="text-white/30">.HOUSE</span>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/20 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-white/60">
            © 2026 333 HOUSE — All rights reserved
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/333.house_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.25em] text-white/80 hover:text-white"
            >
              <Instagram size={16} /> @333.house_
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
