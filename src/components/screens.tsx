"use client";

import { motion } from "framer-motion";

import { PhoneFrame } from "@/components/phone-frame";
import { screens } from "@/lib/designs";

const shown = [
  screens.home,
  screens.editorMonths,
  screens.editorStory,
  screens.format,
  screens.editorMoon,
  screens.editorStars,
  screens.homeRecaps,
];

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

/** A scrolling strip of real Simulator screenshots. */
export function Screens() {
  return (
    <section id="screens" aria-labelledby="screens-heading" className="relative overflow-hidden bg-ink py-16 text-paper lg:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-[420px] w-[420px] rounded-full bg-violet/45 blur-[130px]" />
        <div className="absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-red/25 blur-[130px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.16em] text-lilac">
              A look inside
            </span>
            <h2 id="screens-heading" className="mt-3 font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              Bright, calm, <span className="italic text-lilac">out of your photos&apos; way</span>
            </h2>
          </div>
          <p className="max-w-sm text-paper/70">
            Real screens from the iPhone app. Swipe through them →
          </p>
        </div>
      </div>

      <div className="no-scrollbar relative mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto overflow-y-hidden px-6 pb-10 pt-6 sm:px-10 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {shown.map((s, i) => (
          <motion.figure
            key={s.src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
            className={`shrink-0 snap-center ${tilts[i % tilts.length]} transition-transform duration-300 hover:rotate-0`}
          >
            <PhoneFrame src={s.src} alt={s.alt} className="w-[230px] sm:w-[250px]" sizes="250px" />
            <figcaption className="mt-5 text-center font-display italic text-2xl text-paper/75">{s.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
