# PostStudio — Landing

Landing page for **PostStudio**, the iPhone app that turns your photos into Instagram posts, stories
and carousels (the `PostsStudio` Xcode project in `saradrada/poststudio`). Built with Next.js
(App Router), React 19, Tailwind CSS v4 and shadcn/ui, on the same template as the Dibs landing.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set the production domain with
`NEXT_PUBLIC_SITE_URL=https://your-domain npm run build`.

## Scripts

| Script          | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Serve the production build   |
| `npm run lint`  | Run ESLint                   |

## Structure

```
src/
  app/
    page.tsx              Home page, composes the sections below
    privacy/page.tsx      Privacy policy (on-device projects, templates server, Google Fonts)
    llms.txt/ llms-full.txt/  Plain-text briefs for AI assistants, built from site config
    opengraph-image.tsx   1200x630 share image (twitter-image re-exports it)
    sitemap.ts robots.ts manifest.ts icon.png apple-icon.png favicon.ico
    globals.css           Brand tokens, fonts and the stamp / polaroid / tape utilities
  components/
    navigation.tsx        Sticky nav with scroll + active-section tracking
    hero.tsx              Headline, CTAs, the phone and two finished posts
    made-with.tsx         Two marquee rows of designs exported from the app
    templates.tsx         Collections as tabs (Month recap, Christmas, Food & places…) (client)
    sizes.tsx             One template in 4:5, 1:1, 9:16 and 16:9 (client)
    features.tsx          Feature cards, three with real screenshots
    screens.tsx           Horizontal strip of Simulator screenshots
    how-it-works.tsx      Three steps
    faq.tsx               FAQ + FAQPage structured data
    download-cta.tsx      Red call-to-action with stats
    footer.tsx            Footer
    phone-frame.tsx       iPhone bezel around a screenshot
    doodles.tsx           Star, sparkle, and the icon's cloud and hills
    ui/                   shadcn/ui primitives
  lib/
    site.ts               Name, title, description, keywords, App Store URL/ID, facts
    designs.ts            Every exported design and screenshot, with sizes and alt text
    seo.ts                Metadata + JSON-LD (Organization, WebSite, MobileApplication)
    faq.ts                FAQ answers (also used by llms-full.txt)
    llms.ts               llms.txt content
```

## Screenshots and designs

- `public/images/screens/` are screenshots of the Debug build in the iOS Simulator (iPhone 17 Pro Max,
  status bar set to 9:41), scaled to 660×1434.
- `public/images/designs/` are the templates exported from the app's own canvas at full size, then
  scaled to 960 px.
- The photos inside them are sample photos from [Picsum](https://picsum.photos) (Unsplash licence).
  They were put in the empty photo slots in a throwaway copy of the app, so no app code changed.

## Placeholders to replace before launch

- `site.url` fallback (`https://poststudio.luloai.com`) — or set `NEXT_PUBLIC_SITE_URL`
- `site.appStoreUrl` and `site.appStoreId` once the listing is live
- `site.appStoreName` — not decided yet
- `site.price` — the copy says "free" in the FAQ; change it if the app is paid
- `site.supportEmail` — confirm the address
- `src/app/privacy/page.tsx` needs a legal review

## Design tokens

Colors live in `@theme inline` in `src/app/globals.css`, the same red and purple as the app and its icon:

- `red` — main actions, highlighted words, the download section and the icon's front hill
- `violet` — small labels, the "Made in PostStudio" band and the icon's back hill
- `lilac` — the sky in the hero, notes, cards (`lilac-100`) and highlights on dark sections
- `cloud` — the icon's cream cloud
- `paper`, `ink` — the app's near-white background and deep purple text

Fonts: Instrument Serif (headings, and notes in italic), Figtree (body, one of the app's fonts).
