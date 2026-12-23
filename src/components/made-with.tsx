import Image from "next/image";

import { Star } from "@/components/doodles";
import { designs, type Design } from "@/lib/designs";

const rowA: Design[] = [
  designs.balloonsJan,
  designs.xmas,
  designs.best2,
  designs.monthsJan,
  designs.table,
  designs.yoursJan,
  designs.snow,
  designs.sept,
  designs.balloonsOct,
];

const rowB: Design[] = [
  designs.best3,
  designs.moon,
  designs.balloonsMay,
  designs.stars,
  designs.monthsAug,
  designs.col3,
  designs.yoursJul,
  designs.crop,
  designs.best1,
];

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0"];

/** Two rows of finished posts drifting past, all exported from the app. */
export function MadeWith() {
  return (
    <section aria-labelledby="made-with-heading" className="marquee relative overflow-hidden bg-olive-600 py-14 lg:py-20">
      <div className="mx-auto mb-10 flex max-w-7xl flex-col items-center gap-3 px-4 text-center sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-butter">
          <Star className="h-4 w-4 text-gold" /> Made in PostStudio <Star className="h-4 w-4 text-gold" />
        </p>
        <h2 id="made-with-heading" className="font-display text-4xl leading-tight text-paper sm:text-5xl">
          Real designs, <span className="italic text-butter">straight out of the app</span>
        </h2>
      </div>

      <Row items={rowA} className="animate-marquee" />
      <Row items={rowB} className="animate-marquee-reverse mt-6" />
    </section>
  );
}

function Row({ items, className }: { items: Design[]; className: string }) {
  const doubled = [...items, ...items];
  return (
    <div className={`flex w-max items-center gap-6 ${className}`}>
      {doubled.map((d, i) => (
        <div
          key={`${d.src}-${i}`}
          aria-hidden={i >= items.length}
          className={`${tilts[i % tilts.length]} w-[180px] shrink-0 overflow-hidden rounded-2xl bg-paper shadow-xl shadow-black/25 ring-1 ring-black/5 sm:w-[220px]`}
        >
          <Image
            src={d.src}
            alt={i >= items.length ? "" : d.alt}
            width={d.width}
            height={d.height}
            sizes="220px"
            className="block h-auto w-full"
          />
        </div>
      ))}
    </div>
  );
}
