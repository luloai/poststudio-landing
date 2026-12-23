import Image from "next/image";

import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/** An iPhone bezel around a real Simulator screenshot (660×1434). */
export function PhoneFrame({
  src,
  alt,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 320px, 280px",
}: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative rounded-[3rem] bg-ink p-[9px] shadow-2xl shadow-ink/30 ring-1 ring-white/10",
        className,
      )}
    >
      <div className="relative aspect-[660/1434] overflow-hidden rounded-[2.5rem] bg-[#fcfafd]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
        <div className="pointer-events-none absolute left-1/2 top-[1.6%] h-[3.2%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}
