import { site } from "@/lib/site";

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Written as the questions people type into search and ask AI assistants.
 * Also rendered as FAQPage structured data, so keep every answer true to the app.
 */
export function getFaqs(): FaqItem[] {
  return [
    {
      question: "What is the PostStudio app?",
      answer:
        "PostStudio is a template app for iPhone that turns your photos into Instagram posts, stories and carousels. Pick a template, fill the photo slots from your library, change the words, fonts and stickers, and save the result to Photos.",
    },
    {
      question: "Which sizes can I make?",
      answer:
        "4:5 posts, 1:1 squares, 3:4 portrait, 4:3 landscape, 16:9 wide and 9:16 stories, plus any custom size. Templates rearrange themselves for each size, so one design works for the feed and for stories.",
    },
    {
      question: "Can I make Instagram carousels?",
      answer:
        "Yes. A design can have many slides. Add, reorder and preview them side by side, then export the set. The month recap templates come with a slide for every month of the year.",
    },
    {
      question: "What kinds of templates are there?",
      answer:
        "Photo grids, month recaps (Balloon Month, Make It Yours, Month in 4 Photos, The Best of This Month), Christmas designs (Merry Christmas, Snow Day, Little Stars), food and places (On the Table) and moments (To the Moon, Crop Frame). New templates appear in the app without an update.",
    },
    {
      question: "Can I use videos?",
      answer:
        "Yes. Photo slots accept videos from your library too, and you can pan and zoom any photo or video to get the crop right.",
    },
    {
      question: "Can I use my own fonts?",
      answer:
        "Yes. PostStudio comes with 43 fonts, from clean sans serifs to handwriting and pixel fonts, and you can upload a font file of your own.",
    },
    {
      question: "Do I need an account?",
      answer:
        "No. There is no sign-up and no login. Your projects are saved on your iPhone as you work.",
    },
    {
      question: "Is PostStudio free?",
      answer: "Yes. PostStudio is free to download, with no ads.",
    },
    {
      question: "Are my photos private?",
      answer:
        "Your photos and designs stay on your iPhone or iPad. PostStudio reads your photo library only so you can pick photos, has no analytics or tracking, and never uploads your designs. It goes online only to download new templates and fonts.",
    },
    {
      question: "Is PostStudio available on Android?",
      answer: `Not yet. PostStudio is an iPhone app (it also runs on iPad) and needs ${site.minimumOs} or later.`,
    },
    {
      question: "Who makes PostStudio?",
      answer: `PostStudio is made by ${site.company}. For support, email ${site.supportEmail}.`,
    },
  ];
}
