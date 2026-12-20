import Image from "next/image";

import { site } from "@/lib/site";

const badges = {
  dark: "/images/appstore/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg",
  light: "/images/appstore/Download_on_the_App_Store_Badge_US-UK_RGB_wht_092917.svg",
};

export function AppStoreBadge({
  tone = "dark",
  location,
}: {
  tone?: "dark" | "light";
  /** Used in the Umami event so we can see which CTA converts. */
  location: string;
}) {
  return (
    <a
      href={site.appStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-umami-event="Download App Store"
      data-umami-event-location={location}
      className="inline-block transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97]"
    >
      <Image
        src={badges[tone]}
        alt={`Download ${site.name} on the App Store`}
        width={180}
        height={60}
        className="h-[52px] w-auto"
      />
    </a>
  );
}
