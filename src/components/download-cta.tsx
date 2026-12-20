"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { AppStoreBadge } from "@/components/app-store-badge";
import { Star } from "@/components/doodles";
import { designs } from "@/lib/designs";
import { site, stats } from "@/lib/site";

export function DownloadCTA() {
  return (
    <section className="relative overflow-hidden bg-olive-700 py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[10%] top-0 h-[460px] w-[460px] rounded-full bg-olive-400/30 blur-[130px]" />
        <div className="absolute bottom-0 right-[8%] h-[420px] w-[420px] rounded-full bg-blush/20 blur-[130px]" />
      </div>

      <div className="pointer-events-none absolute -left-10 top-10 hidden w-[180px] -rotate-12 lg:block">
        <div className="stamp">
          <Image src={designs.snow.src} alt="" width={designs.snow.width} height={designs.snow.height} sizes="180px" className="block h-auto w-full" />
        </div>
      </div>
      <div className="pointer-events-none absolute -right-8 bottom-10 hidden w-[190px] rotate-[10deg] lg:block">
        <div className="polaroid">
          <Image src={designs.balloonsOct.src} alt="" width={designs.balloonsOct.width} height={designs.balloonsOct.height} sizes="190px" className="block h-auto w-full" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-butter">
            <Star className="h-4 w-4 text-gold" /> Get started
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-paper sm:text-5xl lg:text-6xl">
            Your next post is <span className="italic text-butter">already in your camera roll</span>
          </h2>
          <p className="mt-5 text-lg text-paper/75">
            {site.name} has no ads and needs no account. Open it, pick a
            template, and post something you are proud of tonight.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-9 flex justify-center"
        >
          <AppStoreBadge tone="light" location="cta" />
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-14 flex items-center justify-center gap-5 sm:gap-14"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-5 sm:gap-14">
              {i > 0 && <div className="h-10 w-px bg-paper/20" />}
              <div className="flex flex-col-reverse text-center">
                <dt className="mt-1 text-sm text-paper/65">{stat.label}</dt>
                <dd className="font-display text-4xl leading-none text-paper sm:text-5xl">
                  {stat.value}
                </dd>
              </div>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
