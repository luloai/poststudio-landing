import type { Metadata } from "next";

import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { MadeWith } from "@/components/made-with";
import { Templates } from "@/components/templates";
import { Sizes } from "@/components/sizes";
import { Features } from "@/components/features";
import { Screens } from "@/components/screens";
import { HowItWorks } from "@/components/how-it-works";
import { Faq } from "@/components/faq";
import { DownloadCTA } from "@/components/download-cta";
import { Footer } from "@/components/footer";
import { getPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = getPageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  useTitleTemplate: false,
});

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <MadeWith />
        <Templates />
        <Sizes />
        <Features />
        <Screens />
        <HowItWorks />
        <Faq />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  );
}
