"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { designs } from "@/lib/designs";

const steps = [
  {
    title: "Pick a template",
    description:
      "Month recaps, Christmas cards, food spots, grids, or a blank post, square or story.",
    tone: "bg-red text-paper",
    image: designs.monthsJan,
  },
  {
    title: "Make it yours",
    description:
      "Tap a photo to fill it from your library, type over the words, change fonts, colours and stickers.",
    tone: "bg-violet text-paper",
    image: designs.yoursJul,
  },
  {
    title: "Save to Photos",
    description:
      "Export in the size you need. It lands in Photos, ready for Instagram, TikTok or the group chat.",
    tone: "bg-lilac text-ink",
    image: designs.balloonsMay,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-paper py-16 lg:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-[0.16em] text-violet">
            How it works
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            From camera roll to feed in <span className="italic text-red">three taps</span>
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Okay, maybe a few more if you can&apos;t pick a font. We get it.
          </p>
        </motion.div>

        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className={`${step.tone} ridges relative flex min-h-[300px] flex-col overflow-hidden rounded-[1.75rem] p-7`}
            >
              <span className="font-display text-6xl italic leading-none">
                {index + 1}
              </span>
              <h3 className="mt-3 font-display text-3xl leading-tight">{step.title}</h3>
              <p className="mt-2 max-w-[17rem] text-[15px] leading-relaxed">
                {step.description}
              </p>
              <div className="stamp absolute -bottom-10 -right-6 w-[130px] rotate-[8deg]">
                <Image
                  src={step.image.src}
                  alt=""
                  width={step.image.width}
                  height={step.image.height}
                  sizes="130px"
                  className="block h-auto w-full"
                />
              </div>
              <div className="h-24" />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
