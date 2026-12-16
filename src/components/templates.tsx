"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { Star } from "@/components/doodles";
import { designs, type Design } from "@/lib/designs";

interface Collection {
  id: string;
  label: string;
  emoji: string;
  blurb: string;
  items: { design: Design; name: string; meta: string }[];
}

/** The collections on the app's Home screen, with template names as they appear there. */
const collections: Collection[] = [
  {
    id: "recaps",
    label: "Month recap",
    emoji: "🎈",
    blurb:
      "Carousels with a slide for every month of the year. Pick the month, add your favourite photos of it, post your recap.",
    items: [
      { design: designs.balloonsJan, name: "Balloon Month", meta: "12 slides" },
      { design: designs.yoursJan, name: "Make It Yours", meta: "12 slides" },
      { design: designs.monthsAug, name: "Month in 4 Photos", meta: "12 slides" },
      { design: designs.best3, name: "The Best of This Month", meta: "3 slides" },
    ],
  },
  {
    id: "christmas",
    label: "Christmas",
    emoji: "❄️",
    blurb:
      "Cross-stitch letters, fabric cut-outs and stamp frames. Cosy enough for the family group chat, nice enough for the feed.",
    items: [
      { design: designs.xmas, name: "Merry Christmas", meta: "1 slide" },
      { design: designs.snow, name: "Snow Day", meta: "1 slide" },
      { design: designs.stars, name: "Little Stars", meta: "Story" },
    ],
  },
  {
    id: "food",
    label: "Food & places",
    emoji: "🥐",
    blurb:
      "For the brunch spot you will not stop talking about. Write the whole menu right over the photo.",
    items: [
      { design: designs.table, name: "On the Table", meta: "1 slide" },
      { design: designs.col2, name: "2 Photos", meta: "Grid" },
    ],
  },
  {
    id: "moments",
    label: "Moments",
    emoji: "🌙",
    blurb:
      "Little stories in one picture: five photos joined like a constellation, or one photo framed like a film still.",
    items: [
      { design: designs.moon, name: "To the Moon", meta: "1 slide" },
      { design: designs.crop, name: "Crop Frame", meta: "1 slide" },
      { design: designs.sept, name: "September Recap", meta: "1 slide" },
    ],
  },
  {
    id: "grids",
    label: "Grids",
    emoji: "▦",
    blurb:
      "Two, three or four photos in a clean grid. Pan and zoom each one until the crop is just right.",
    items: [
      { design: designs.col3, name: "3 Photos", meta: "Grid" },
      { design: designs.col2, name: "2 Photos", meta: "Grid" },
      { design: designs.monthsJan, name: "Month in 4 Photos", meta: "Grid" },
    ],
  },
];

const tilts = [-4, 3, -2, 4];

export function Templates() {
  const [active, setActive] = useState(collections[0].id);
  const current = collections.find((c) => c.id === active) ?? collections[0];

  return (
    <section id="templates" className="relative overflow-hidden bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.16em] text-olive-700">
            Templates
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            A template for <span className="italic text-olive-700">every</span> kind of post
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Grouped by moment, like on the app&apos;s Home screen. New ones show up
            in the app on their own, no update needed.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Template collections"
          className="no-scrollbar mx-auto mt-10 flex max-w-full gap-2 overflow-x-auto px-1 pb-2 sm:justify-center"
        >
          {collections.map((c) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`panel-${c.id}`}
                onClick={() => setActive(c.id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors ${
                  on ? "text-paper" : "bg-white text-ink-600 ring-1 ring-ink/10 hover:text-ink"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">
                  <span aria-hidden="true" className="mr-1.5">
                    {c.emoji}
                  </span>
                  {c.label}
                </span>
              </button>
            );
          })}
        </div>

        <div id={`panel-${current.id}`} role="tabpanel" className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mx-auto mb-12 max-w-xl text-center font-hand text-2xl leading-snug text-ink-600">
                {current.blurb}
              </p>
              <ul className="flex flex-wrap items-start justify-center gap-x-8 gap-y-12">
                {current.items.map((item, i) => (
                  <motion.li
                    key={item.design.src + item.name}
                    initial={{ opacity: 0, y: 30, rotate: 0 }}
                    animate={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
                    whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22, delay: i * 0.06 }}
                    className="polaroid relative w-[230px] sm:w-[250px]"
                  >
                    <div
                      className={`tape ${i % 2 ? "tape-sky" : ""} -top-3 left-1/2 -translate-x-1/2 ${
                        i % 2 ? "rotate-[4deg]" : "rotate-[-3deg]"
                      }`}
                    />
                    <Image
                      src={item.design.src}
                      alt={item.design.alt}
                      width={item.design.width}
                      height={item.design.height}
                      sizes="250px"
                      className="block h-auto w-full"
                    />
                    <div className="absolute bottom-2 left-3 right-3 flex items-baseline justify-between">
                      <span className="font-hand text-[22px] font-bold leading-none text-ink">
                        {item.name}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                        {item.meta}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-14 flex items-center justify-center gap-2 text-center text-[15px] font-semibold text-ink-500">
          <Star className="h-4 w-4 text-gold" />
          Or start from a blank post, square, story or any size you like.
        </p>
      </div>
    </section>
  );
}
