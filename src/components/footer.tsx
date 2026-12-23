import Image from "next/image";
import Link from "next/link";

import { navLinks, site } from "@/lib/site";

/** Apple's standard licence, used until the app has its own terms. */
const APPLE_EULA = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

const makeLinks = [
  { href: "#templates", label: "Month recap carousels" },
  { href: "#templates", label: "Christmas post templates" },
  { href: "#sizes", label: "Instagram story templates" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-paper">
      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-14 md:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2">
            <Link href="/" className="group mb-5 flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-[9px]"
              />
              <span className="font-display text-2xl leading-none">{site.name}</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-paper/60">
              {site.tagline}. Templates for Instagram posts, stories and
              carousels, in every size, on iPhone.
            </p>
          </div>

          <FooterColumn title="App">
            {navLinks.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
            <FooterLink href="#faq">FAQ</FooterLink>
          </FooterColumn>

          <FooterColumn title="Make">
            {makeLinks.map((link) => (
              <FooterLink key={link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="More">
            <li>
              <Link href="/privacy" className="text-sm text-paper/60 transition-colors hover:text-paper">
                Privacy Policy
              </Link>
            </li>
            <FooterLink href={APPLE_EULA} external>
              Terms of Use (EULA)
            </FooterLink>
            <FooterLink href={`mailto:${site.supportEmail}`}>Support</FooterLink>
            <FooterLink href={site.appStoreUrl} external umamiEvent="Download App Store">
              App Store page
            </FooterLink>
          </FooterColumn>
        </div>

        <div className="relative mt-12 h-24 overflow-hidden sm:h-32 lg:h-44">
          <p
            aria-hidden="true"
            className="absolute bottom-[-0.9rem] select-none font-display text-[4.5rem] italic leading-none tracking-tight text-paper/[0.07] sm:bottom-[-1.2rem] sm:text-[6.5rem] lg:bottom-[-2.6rem] lg:text-[13rem]"
          >
            post it.
          </p>
          <p className="absolute bottom-6 right-1 max-w-[240px] pr-1 text-right font-display italic text-xl leading-snug text-paper/55 sm:bottom-10">
            Made for people with 4,000 photos and nothing to post.
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-paper/10 py-5 sm:flex-row">
          <p className="text-xs text-paper/55">
            &copy; {new Date().getFullYear()} {site.company}. All rights reserved.
            iPhone is a trademark of Apple Inc. Instagram is a trademark of Meta
            Platforms, Inc.
          </p>
          <div className="flex items-center gap-1.5 text-sm font-bold">
            <span className="text-red-300">pick it,</span>
            <span className="text-cloud">make it,</span>
            <span className="text-lilac">post it</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 font-display text-xl">{title}</p>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  external = false,
  umamiEvent,
  children,
}: {
  href: string;
  external?: boolean;
  umamiEvent?: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(umamiEvent
          ? { "data-umami-event": umamiEvent, "data-umami-event-location": "footer" }
          : {})}
        className="text-sm text-paper/60 transition-colors hover:text-paper"
      >
        {children}
      </a>
    </li>
  );
}
