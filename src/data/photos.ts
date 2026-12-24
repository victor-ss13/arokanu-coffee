import type { Photo } from "@/lib/images";

// Photos in use on the site. Alt texts are in the dictionary, authors in photoCredits.ts
export const heroPhoto: Photo = {
  file: "coffee-hillside",
  widths: [480, 828, 1200, 1600, 2048],
  width: 2048,
  height: 1229,
  portrait: { file: "coffee-hillside-portrait", width: 1100 },
};

export const beansPhoto: Photo = {
  file: "green-beans",
  widths: [480, 828, 1200, 1600, 2048],
  width: 2048,
  height: 1722,
};
