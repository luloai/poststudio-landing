export const site = {
  name: "PostStudio",
  /** TODO: set to the real App Store name once the listing exists. */
  appStoreName: "PostStudio: Carousel Maker",
  tagline: "Pretty posts from your own photos",
  /** ~56 chars. Default <title> (search results + browser tab). Leads with the head keyword. */
  title: "PostStudio: Instagram Post, Story & Carousel Templates for iPhone",
  titleTemplate: "%s | PostStudio",
  /**
   * ~155 chars, benefit-led. Meta description + Open Graph.
   * Only claim features that ship in the app (see `appFeatures`).
   */
  description:
    "PostStudio turns your photos into Instagram posts, stories and carousels. Pick a template, add photos and words, and save it to Photos in any size. For iPhone.",
  privacyDescription:
    "Privacy policy for PostStudio. No account, no ads, no analytics. Your designs and photos stay on your iPhone or iPad.",
  keywords: [
    "instagram post maker",
    "instagram story templates",
    "carousel maker",
    "photo collage app",
    "month recap template",
    "photo dump template",
    "instagram templates iPhone",
    "story maker",
    "photo grid app",
    "christmas post template",
    "PostStudio app",
  ],
  locale: "en_US",
  language: "en",
  category: "photo",
  /**
   * Canonical origin. Override at build time with NEXT_PUBLIC_SITE_URL.
   * TODO: replace the fallback with the real production domain.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://poststudio.luloai.com",
  /** Square app icon, used in structured data. */
  logo: "/images/app-icon.png",
  ogImageAlt: "PostStudio: templates for Instagram posts, stories and carousels",
  /** TODO: replace with the real App Store listing once the app is published. */
  appStoreUrl: "#",
  /**
   * Numeric App Store ID (e.g. "1234567890").
   * Leave empty until the listing is live. Do not invent an ID.
   * The Smart App Banner (`apple-itunes-app`) is only added once this is set.
   */
  appStoreId: "",
  /** TODO: confirm the price before launch. */
  price: "0",
  /** The Xcode project's deployment target. */
  minimumOs: "iOS 17",
  /** TODO: confirm the support address. */
  supportEmail: "saradrada@luloai.com",
  company: "Lulo",
} as const;

export const navLinks = [
  { href: "#templates", label: "Templates" },
  { href: "#sizes", label: "Every size" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
] as const;

/** Only true, countable facts, taken from the app. */
export const stats = [
  { value: "6", label: "Sizes + custom" },
  { value: "43", label: "Fonts + yours" },
  { value: "0", label: "Sign-ups" },
] as const;

/** True feature list for structured data and AI agents. Keep it in step with the app. */
export const appFeatures = [
  "Templates for Instagram posts, stories and carousels: grids, month recaps, Christmas, food & places and moments",
  "Every template resizes itself to 4:5, 1:1, 3:4, 4:3, 16:9, 9:16 or a custom size",
  "Month recap carousels with one slide per month",
  "Carousels: add, reorder and preview slides in one overview",
  "Photos and videos in any photo slot; pan and zoom to crop",
  "Edit text in place, like TikTok, with 43 fonts or a font you upload",
  "Backgrounds: your photo, a photo grid, a colour, a gradient, or a texture like fabric, paper, linen or grain",
  "Stickers and frames (stamp, polaroid, little stars) that you can recolour and swap",
  "Alignment guides, multi-select, group, lock, undo and redo",
  "Projects are saved on the iPhone as you work",
  "Export saves straight to Photos, with Share as a second option",
  "New templates arrive without an app update",
  "No account, no ads, no analytics",
] as const;

export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/$/, "");
  if (!path || path === "/") {
    return `${base}/`;
  }
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function hasAppStoreId(): boolean {
  return site.appStoreId.length > 0;
}

export function hasAppStoreUrl(): boolean {
  return site.appStoreUrl.startsWith("http");
}
