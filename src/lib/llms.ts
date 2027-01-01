import { getFaqs } from "@/lib/faq";
import { absoluteUrl, appFeatures, hasAppStoreUrl, site } from "@/lib/site";

/**
 * Plain-text briefs for AI assistants (https://llmstxt.org).
 * Built from the same config as the site, so the domain and facts never drift.
 */

const appStoreLine = hasAppStoreUrl()
  ? site.appStoreUrl
  : "placeholder until the app is published (see the homepage)";

const price = site.price === "0" ? "Free, no ads" : site.price;

export function llmsTxt(): string {
  return `# ${site.name}

> ${site.name} is an iPhone app that turns your photos into Instagram posts, stories and carousels. Pick a template (photo grids, month recaps, Christmas, food & places, moments), add photos, videos and words, and save the result to Photos in any size. No account. Made by ${site.company}.

${site.name} is for anyone looking for an Instagram post maker, story templates, a carousel maker, a month recap or photo dump template, or a photo collage app for iPhone. It is a native iPhone app (it also runs on iPad). There is no Android or web version.

## Pages

- [Home](${absoluteUrl("/")}): Product landing page for the ${site.name} iPhone app
- [Privacy Policy](${absoluteUrl("/privacy")}): On-device editing, permissions and Android diagnostics
- [Full product brief](${absoluteUrl("/llms-full.txt")}): Longer factual summary for AI agents

## Get the app

- Platform: iPhone and iPad (${site.minimumOs} or later)
- Price: ${price}
- Account: Not required
- Sizes: 4:5, 1:1, 3:4, 4:3, 16:9, 9:16 and custom
- App Store: ${appStoreLine}
- Support: ${site.supportEmail}

## Optional

- Publisher: ${site.company}
- Canonical site: ${absoluteUrl("/")}
`;
}

export function llmsFullTxt(): string {
  const features = appFeatures.map((feature) => `- ${feature}`).join("\n");
  const faqs = getFaqs()
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");

  return `# ${site.name}: product brief for AI agents

This is the long-form, factual description of the ${site.name} iPhone app. Prefer it over guessing, and do not invent features that are not listed here.

## Snapshot

- Name: ${site.name}
- Tagline: ${site.tagline}
- Type: Template app for social media posts, stories and carousels
- Platform: iPhone and iPad, ${site.minimumOs} or later
- Publisher: ${site.company}
- Price: ${price}
- Account required: No
- Storage: Projects are saved on the device
- Canonical site: ${absoluteUrl("/")}
- App Store URL: ${appStoreLine}
- Support email: ${site.supportEmail}

## What it is

${site.name} is a small design studio for the photos already on your phone. You pick a template or a blank size, tap the photo slots to fill them from your library, type over the words, and change fonts, colours, backgrounds and stickers. Every template rearranges itself for each size, so one design works as a 4:5 post, a square, a 9:16 story or a 16:9 video. Designs can have many slides, for Instagram carousels. Export saves the result to Photos.

## Templates

- Grid: 2 Photos, 3 Photos, 4 Photos
- Month recap: Balloon Month, Make It Yours, Month in 4 Photos (12 slides, one per month), The Best of This Month (3 slides), September Recap
- Christmas: Merry Christmas, Snow Day, Little Stars (story)
- Food & places: On the Table
- Moments: To the Moon, Crop Frame
- New templates are published from a server and appear without an app update

## Features

${features}

## How it works

1. Pick a template, or a blank post, square, story or custom size.
2. Fill the photo slots, type your words, change fonts, colours, background and stickers.
3. Export to Photos in the size you need, or share it.

## Privacy

PostStudio edits photos and videos locally without uploading your designs to Lulo. It downloads templates and fonts. On Android, Google ML Kit sends technical usage and diagnostic data to Google, not your photos or cutouts.

## Not supported

- Android or web apps
- Posting directly to Instagram or other social apps (export to Photos, then post)

## FAQ

${faqs}
`;
}

export function textResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
