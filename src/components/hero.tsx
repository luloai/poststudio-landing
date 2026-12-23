"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { AppStoreBadge } from "@/components/app-store-badge";
import { Cloud, Hills, Sparkle, Star, Squiggle } from "@/components/doodles";
import { PhoneFrame } from "@/components/phone-frame";
import { designs, screens } from "@/lib/designs";
import { stats } from "@/lib/site";

export function Hero() {
  return (
    <section className="paper-grid relative flex min-h-screen items-center overflow-hidden bg-paper pt-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-[460px] w-[460px] rounded-full bg-sky/70 blur-[120px]" />
        <div className="absolute -right-24 bottom-24 h-[420px] w-[420px] rounded-full bg-blush/50 blur-[120px]" />
        <div className="absolute left-[46%] top-20 h-[260px] w-[260px] rounded-full bg-butter/60 blur-[100px]" />
      </div>

      <Cloud className="pointer-events-none absolute left-[6%] top-28 hidden w-24 text-white drop-shadow-sm lg:block" />
      <Cloud className="pointer-events-none absolute right-[38%] top-24 hidden w-16 text-white/90 lg:block" />
      <Hills className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-90 sm:h-28" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 pt-16 sm:px-6 lg:px-8 lg:pb-36 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-olive-700 ring-1 ring-olive-600/15 backdrop-blur"
            >
              <Star className="h-4 w-4 text-gold" />
              Post, story &amp; carousel maker for iPhone
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-display text-[3.6rem] leading-[0.92] tracking-[-0.02em] text-ink sm:text-7xl lg:text-[6.2rem]"
            >
              Your camera roll,{" "}
              <span className="relative inline-block italic text-olive-700">
                <span className="relative z-10">post-ready</span>
                <Squiggle className="absolute -bottom-1 left-[-3%] z-0 h-5 w-[106%] text-butter" />
              </span>
              <span className="text-olive-700">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mx-auto mt-7 max-w-lg text-lg leading-relaxed text-ink-600 sm:text-xl lg:mx-0"
            >
              PostStudio is a little design studio in your pocket. Pick a template,
              drop in your photos and words, and save posts, stories and
              carousels to Photos, in any size.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
            >
              <AppStoreBadge location="hero" />
              <a
                href="#templates"
                className="text-[15px] font-bold text-ink underline decoration-olive-500 decoration-2 underline-offset-4 transition-colors hover:text-olive-700"
              >
                See the templates
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-12 flex items-center justify-center gap-5 sm:gap-9 lg:justify-start"
            >
              {stats.map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-5 sm:gap-9">
                  {i > 0 && <div className="h-10 w-px bg-ink/15" />}
                  <div className="flex flex-col-reverse">
                    <dt className="mt-0.5 text-[13px] font-semibold text-ink-500">
                      {stat.label}
                    </dt>
                    <dd className="font-display text-4xl leading-none text-ink">
                      {stat.value}
                    </dd>
                  </div>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative mx-auto h-[600px] w-full max-w-[520px] sm:h-[660px]"
          >
            {/* A finished post behind the phone, left */}
            <motion.div
              initial={{ opacity: 0, x: 30, rotate: 0 }}
              animate={{ opacity: 1, x: 0, rotate: -9 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="stamp absolute left-0 top-16 z-10 w-[44%] sm:left-[-2%]"
            >
              <Image
                src={designs.xmas.src}
                alt={designs.xmas.alt}
                width={designs.xmas.width}
                height={designs.xmas.height}
                sizes="220px"
                className="block h-auto w-full"
                priority
              />
            </motion.div>

            {/* A finished post behind the phone, right */}
            <motion.div
              initial={{ opacity: 0, x: -30, rotate: 0 }}
              animate={{ opacity: 1, x: 0, rotate: 8 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="polaroid absolute bottom-20 right-0 z-10 w-[44%] sm:right-[-3%]"
            >
              <div className="tape tape-blush -top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
              <Image
                src={designs.best1.src}
                alt={designs.best1.alt}
                width={designs.best1.width}
                height={designs.best1.height}
                sizes="220px"
                className="block h-auto w-full"
                priority
              />
              <p className="absolute bottom-2 left-0 right-0 text-center font-hand text-xl text-ink-600">
                best month ever
              </p>
            </motion.div>

            <PhoneFrame
              src={screens.editor.src}
              alt={screens.editor.alt}
              priority
              className="absolute left-1/2 top-0 z-20 w-[270px] -translate-x-1/2 animate-float sm:w-[300px]"
            />

            <Star className="animate-twinkle absolute right-[14%] top-6 z-30 h-12 w-12 text-gold drop-shadow-md" />
            <Sparkle className="absolute bottom-[42%] left-[8%] z-30 h-7 w-7 text-blush-700" />
            <Sparkle className="absolute right-[6%] top-[38%] z-30 h-5 w-5 text-olive-500" />

            <div className="absolute -left-2 bottom-24 z-30 hidden -rotate-6 rounded-xl bg-butter px-4 py-2 font-hand text-2xl font-bold text-ink shadow-xl shadow-ink/10 sm:block">
              tap a photo, swap it ↗
            </div>
            <div className="absolute -right-4 top-28 z-30 hidden rotate-[5deg] rounded-xl bg-blush px-4 py-2 font-hand text-2xl font-bold text-ink shadow-xl shadow-blush/40 sm:block">
              12 months, done ✿
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
