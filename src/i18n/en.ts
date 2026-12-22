import type { PageKey } from "@/config/pages";

// The title and description of each page, for search engines and link previews
const meta: Record<PageKey, { title: string; description: string }> = {
  home: {
    title: "Arokanu Coffee: green coffee from Kainantu, Papua New Guinea",
    description: "Green coffee processed in Kainantu and prepared for export. A fictional company.",
  },
};

// Every visible or spoken text lives here, never inside a component.
export const en = {
  meta,
  a11y: {
    skipToContent: "Skip to content",
  },
  demoNotice: "Demo project. Arokanu Coffee is a fictional company.",
  home: {
    title: "From the highlands to your roastery.",
    text: "Green coffee processed in Kainantu and prepared for export.",
  },
  notFound: {
    metaTitle: "Page not found: Arokanu Coffee",
    title: "This page isn't here.",
    text: "The link may be old or mistyped.",
    home: "Back to home",
  },
};

// The base language defines the shape: a missing key in another language breaks the build
export type Dictionary = typeof en;
