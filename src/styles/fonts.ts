import { Hanken_Grotesk } from "next/font/google";
import localFont from "next/font/local";

// Newsreader, cut to what the site uses: weights 400 to 500 and sizes from 20 px up.
// Half the size of the file from Google, with the same drawing. CREDITS.md says how it was made
const heading = localFont({
  src: "./fonts/newsreader-latin.woff2",
  weight: "400 500",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman", // the fallback takes the same space, so nothing jumps
});

// The Japanese characters of the headings, cut to those of src/i18n/ja.ts. Not preloaded, so only
// a visitor of a Japanese page downloads it. CREDITS.md says how to cut it again
const headingJapanese = localFont({
  src: "./fonts/noto-serif-jp-headings.woff2",
  weight: "400",
  variable: "--font-noto-serif-jp",
  preload: false,
  adjustFontFallback: false,
});

// Downloaded at build time and served by the site itself: no request goes to Google.
// A variable font: one file covers every weight
const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});

// These classes only create the CSS variables. _tokens.scss decides where they are used
export const fontVariables = `${heading.variable} ${headingJapanese.variable} ${body.variable}`;
