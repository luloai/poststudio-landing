"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { Sparkle } from "@/components/doodles";
import { sizedDesigns, sizeOptions, type SizeKey } from "@/lib/designs";

const ratio: Record<SizeKey, number> = { "4:5": 4 / 5, "1:1": 1, "9:16": 9 / 16, "16:9": 16 / 9 };

/** One template, four sizes. Every picture here was exported from the app at that size. */
export function Sizes() {
  const [designId, setDesignId] = useState<string>(sizedDesigns[0].id);
  const [size, setSize] = useState<SizeKey>("4:5");

  const design = sizedDesigns.find((d) => d.id === designId) ?? sizedDesigns[0];
  const available = design.sizes as Partial<Record<SizeKey, { src: string; width: number; height: number }>>;
  const shownSize: SizeKey = available[size] ? size : "4:5";
  const img = available[shownSize]!;

  // Fit the frame inside a 420×420 box (smaller on phones through CSS scale).
  const r = ratio[shownSize];
  const box = 420;
  const w = r >= 1 ? box : box * r;
  const h = r >= 1 ? box / r : box;

  return (
    <section id="sizes" className="paper-grid relative overflow-hidden bg-paper-50 py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.16em] text-olive-700">
            Every size
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Design it once. <span className="italic text-olive-700">Post it everywhere.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-600">
            Every template knows how to rearrange itself. Switch from a 4:5 post
            to a square, a story or a wide video and the photos, words and
            stickers move into place on their own.
          </p>

          <fieldset className="mt-8">
            <legend className="mb-3 text-sm font-bold text-ink-500">Template</legend>
            <div className="flex flex-wrap gap-2">
              {sizedDesigns.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={d.id === designId}
                  onClick={() => setDesignId(d.id)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    d.id === designId
                      ? "bg-olive-600 text-paper"
                      : "bg-white text-ink-600 ring-1 ring-ink/10 hover:text-ink"
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-bold text-ink-500">Size</legend>
            <div className="grid max-w-md grid-cols-4 gap-2">
              {sizeOptions.map((o) => {
                const can = Boolean(available[o.key]);
                const on = o.key === shownSize;
                return (
                  <button
                    key={o.key}
                    type="button"
                    disabled={!can}
                    aria-pressed={on}
                    onClick={() => setSize(o.key)}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl px-2 py-3 transition-all ${
                      on
                        ? "bg-ink text-paper shadow-lg shadow-ink/20"
                        : "bg-white text-ink ring-1 ring-ink/10 hover:-translate-y-0.5"
                    } disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block rounded-[4px] border-2 ${on ? "border-butter" : "border-ink/60"}`}
                      style={{
                        width: ratio[o.key] >= 1 ? 26 : 26 * ratio[o.key],
                        height: ratio[o.key] >= 1 ? 26 / ratio[o.key] : 26,
                      }}
                    />
                    <span className="text-sm font-extrabold">{o.key}</span>
                    <span className={`text-[11px] font-semibold ${on ? "text-paper/70" : "text-ink-500"}`}>
                      {o.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-ink-500">
              Plus 3:4, 4:3 and any custom size in the app.
            </p>
          </fieldset>
        </div>

        <div className="relative flex min-h-[460px] items-center justify-center sm:min-h-[520px]">
          <div className="absolute h-[380px] w-[380px] rounded-full bg-butter/60 blur-[90px]" />
          <Sparkle className="animate-twinkle absolute right-[12%] top-6 h-9 w-9 text-gold" />
          <Sparkle className="absolute bottom-10 left-[10%] h-6 w-6 text-blush-700" />

          <div className="relative origin-center scale-[0.78] sm:scale-100">
            <motion.div
              layout
              animate={{ width: w, height: h }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              className="relative overflow-hidden rounded-[22px] bg-white shadow-2xl shadow-ink/25 ring-[10px] ring-white"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={img.src}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <Image src={img.src} alt={`${design.name} template in ${shownSize}`} fill sizes="420px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <motion.span
              key={shownSize}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap font-hand text-2xl text-ink-600"
            >
              {sizeOptions.find((o) => o.key === shownSize)?.use} · {shownSize}
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
