/**
 * Finished designs exported from the PostStudio app (see README: "Screenshots and designs").
 * Sizes are the files in public/images/designs, so next/image never has to guess.
 */
export interface Design {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const portrait = (name: string, alt: string, width = 768, height = 960): Design => ({
  src: `/images/designs/${name}.jpg`,
  alt,
  width,
  height,
});

export const designs = {
  balloonsJan: portrait("balloons-jan", "Balloon Month template: four photos and a puffy JANUARY title with a red bow"),
  balloonsMay: portrait("balloons-may", "Balloon Month template for May with food and sunset photos"),
  balloonsOct: portrait("balloons-oct", "Balloon Month template for October with coffee and lake photos"),
  yoursJan: portrait("yours-jan", "Make It Yours month recap with stitched JANUARY letters"),
  yoursJul: portrait("yours-jul", "Make It Yours month recap for July"),
  monthsJan: portrait("months-jan", "Month in 4 Photos template with the month written down the middle"),
  monthsAug: portrait("months-aug", "Month in 4 Photos template for August"),
  best1: portrait("best-1", "The Best of This Month cover: a dial of round photos on a red card"),
  best2: portrait("best-2", "The Best of This Month: little moments at home, photos in a house shape"),
  best3: portrait("best-3", "The Best of This Month: a checkerboard calendar of the month's photos"),
  sept: portrait("sept", "September Recap template with big pink letters over a photo"),
  xmas: portrait("xmas", "Merry Christmas template: cross-stitch lettering and a snowflake over a stamp-edged photo"),
  snow: portrait("snow", "Snow Day template: a photo seen through round holes in red fabric", 720, 960),
  stars: portrait("stars", "Little Stars story: three stamp-framed photos on red linen", 539, 960),
  table: portrait("table", "On the Table template: a breakfast menu written over a food photo"),
  moon: portrait("moon", "To the Moon template: five small photos joined like a constellation", 720, 960),
  crop: portrait("crop", "Crop Frame template: a photo with crop marks in the middle"),
  col2: portrait("col2", "2 Photos grid template"),
  col3: portrait("col3", "3 Photos grid template"),
} as const;

/** One design in several sizes, for the "Every size" switcher. */
export const sizedDesigns = [
  {
    id: "balloons",
    name: "Balloon Month",
    sizes: {
      "4:5": { src: "/images/designs/balloons-jan.jpg", width: 768, height: 960 },
      "1:1": { src: "/images/designs/fmt-bal-1x1.jpg", width: 960, height: 960 },
      "9:16": { src: "/images/designs/fmt-bal-9x16.jpg", width: 540, height: 960 },
      "16:9": { src: "/images/designs/fmt-bal-16x9.jpg", width: 960, height: 540 },
    },
  },
  {
    id: "best",
    name: "The Best of This Month",
    sizes: {
      "4:5": { src: "/images/designs/best-1.jpg", width: 768, height: 960 },
      "1:1": { src: "/images/designs/fmt-best-1x1.jpg", width: 960, height: 960 },
      "9:16": { src: "/images/designs/fmt-best-9x16.jpg", width: 540, height: 960 },
    },
  },
  {
    id: "xmas",
    name: "Merry Christmas",
    sizes: {
      "4:5": { src: "/images/designs/xmas.jpg", width: 768, height: 960 },
      "1:1": { src: "/images/designs/fmt-xmas-1x1.jpg", width: 960, height: 960 },
      "9:16": { src: "/images/designs/fmt-xmas-9x16.jpg", width: 540, height: 960 },
    },
  },
] as const;

export type SizeKey = "4:5" | "1:1" | "9:16" | "16:9";

export const sizeOptions: { key: SizeKey; label: string; use: string }[] = [
  { key: "4:5", label: "Post", use: "Feed & carousels" },
  { key: "1:1", label: "Square", use: "Classic grid" },
  { key: "9:16", label: "Story", use: "Stories & Reels" },
  { key: "16:9", label: "Wide", use: "Video & YouTube" },
];

/** Screenshots taken in the iOS Simulator (1320×2868, scaled to 660×1434). */
export interface Screen {
  src: string;
  alt: string;
  caption: string;
}

const screen = (name: string, alt: string, caption: string): Screen => ({
  src: `/images/screens/${name}.jpg`,
  alt,
  caption,
});

export const screens = {
  home: screen("home", "PostStudio home screen with red and purple size tiles and the template gallery", "Start from a template or a blank size"),
  homeRecaps: screen("home-recaps", "PostStudio home screen showing the Months templates", "Templates grouped by moment"),
  editor: screen("editor", "Editing the Balloon Month carousel in PostStudio", "Edit right on the design"),
  editorBest: screen("editor-best", "Editing The Best of This Month in PostStudio", "Three slides, one story"),
  editorMonths: screen("editor-months", "Editing Month in 4 Photos in PostStudio", "Twelve months, ready to go"),
  editorXmas: screen("editor-xmas", "Editing the Merry Christmas template in PostStudio", "Festive in two taps"),
  editorStory: screen("editor-story", "Merry Christmas resized to a 9:16 story", "Same design, story size"),
  editorMoon: screen("editor-moon", "Editing the To the Moon template in PostStudio", "Five photos, one constellation"),
  editorTable: screen("editor-table", "Editing the On the Table template in PostStudio", "Write your menu over the photo"),
  editorStars: screen("editor-stars", "Editing the Little Stars story in PostStudio", "Stamp frames on linen"),
  editorYours: screen("editor-yours", "Editing the Make It Yours carousel in PostStudio", "Every month, your way"),
  overview: screen("overview", "Carousel overview in PostStudio with slides side by side", "See the whole carousel"),
  background: screen("background", "Background tab in PostStudio: photo, grid, colour and texture", "Colour, gradient or texture"),
  format: screen("format", "Format tab in PostStudio with six post sizes", "Six sizes, plus custom"),
  stickers: screen("stickers", "Stickers tab in PostStudio with stamp and polaroid frames", "Frames and stickers"),
} as const;
