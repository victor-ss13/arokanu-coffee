import { Hanken_Grotesk, Newsreader } from "next/font/google";

// Downloaded at build time and served by the site itself: no request goes to Google.
// Both are variable fonts, so one file covers every weight.
const heading = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"], // optical size: finer strokes in large text
  variable: "--font-newsreader",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});

// These classes only create the two CSS variables. _tokens.scss decides where they are used
export const fontVariables = `${heading.variable} ${body.variable}`;
