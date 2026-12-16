"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Clapperboard,
  Download,
  Grid2x2Check,
  Layers,
  Sparkles,
  Type,
  type LucideIcon,
} from "lucide-react";

import { screens, type Screen } from "@/lib/designs";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: string;
  screen?: Screen;
  /** Which part of the screenshot to show: CSS object-position, y axis. */
  focus?: string;
}

const features: Feature[] = [
  {
    title: "Carousels, slide by slide",
    description:
      "Add slides, drag them into order and see the whole carousel side by side before you post. Month recaps come with all twelve months.",
    icon: Layers,
    tone: "bg-sky",
    screen: screens.overview,
    focus: "42%",
  },
  {
    title: "Backgrounds with texture",
    description:
      "Your photo, a photo grid, a solid colour or a gradient, topped with fabric, paper, linen or grain.",
    icon: Grid2x2Check,
    tone: "bg-butter",
    screen: screens.background,
    focus: "100%",
  },
  {
    title: "Frames and stickers",
    description:
      "Stamp edges, polaroids and little stars, plus a shelf of crafted stickers. Recolour them or swap one for another.",
    icon: Sparkles,
    tone: "bg-blush",
    screen: screens.stickers,
    focus: "100%",
  },
  {
    title: "Text like TikTok",
    description:
      "Double tap a word and type right on the design. 38 fonts to play with, or upload your own.",
    icon: Type,
    tone: "bg-olive-300",
  },
  {
    title: "Photos and videos",
    description:
      "Any photo slot takes a video too. Pan and zoom to get the crop right, and swap a photo without starting over.",
    icon: Clapperboard,
    tone: "bg-paper-300",
  },
  {
    title: "Saved to Photos",
    description:
      "Export drops the finished post straight into your Photos, ready for Instagram. Share is right there too.",
    icon: Download,
    tone: "bg-butter",
  },
];

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-[0.16em] text-olive-700">
            Features
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Everything a post needs,{" "}
            <span className="font-hand text-[1.05em] not-italic text-olive-600">nothing it doesn&apos;t</span>
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            No account, no blank-canvas panic. Just your photos, a few taps and
            something you actually want to post.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-paper p-7 ${
                feature.screen ? "min-h-[420px]" : ""
              }`}
            >
              <div className={`${feature.tone} flex h-14 w-14 items-center justify-center rounded-2xl`}>
                <feature.icon className="h-7 w-7 text-ink" strokeWidth={2.1} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-3xl leading-tight text-ink">{feature.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{feature.description}</p>

              {feature.screen && (
                <div className="relative -mb-7 mt-7 flex flex-1 items-end justify-center">
                  <div className="relative w-[230px] overflow-hidden rounded-t-[2.2rem] bg-ink p-[7px] pb-0 shadow-xl shadow-ink/20 transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="relative aspect-[506/640] overflow-hidden rounded-t-[1.8rem] bg-[#111]">
                      <Image
                        src={feature.screen.src}
                        alt={feature.screen.alt}
                        fill
                        sizes="230px"
                        className="object-cover"
                        style={{ objectPosition: `50% ${feature.focus ?? "100%"}` }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Guides", "Snap things into line with alignment guides."],
            ["Undo, always", "Undo, redo, group, lock and multi-select."],
            ["Saved as you go", "Projects stay on your iPhone, ready for later."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-dashed border-ink/15 px-5 py-4">
              <p className="font-bold text-ink">{t}</p>
              <p className="mt-1 text-sm text-ink-600">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
