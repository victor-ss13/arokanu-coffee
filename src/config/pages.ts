// Every page of the site and its path in the root language, like a small Angular Routes array.
// Adding a page here makes TypeScript ask for its title and description in the dictionary.
export const pages = {
  home: "/",
  coffees: "/coffees",
  origin: "/origin",
  quality: "/quality-export",
  request: "/request",
} as const;

export type PageKey = keyof typeof pages;

export const allPages = Object.keys(pages) as PageKey[];

// The links of the header, in order. "request" is the button beside them
export const menuPages: PageKey[] = ["coffees", "origin", "quality"];
