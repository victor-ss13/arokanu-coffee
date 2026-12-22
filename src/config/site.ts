// Site data, not copy. Like an Angular environment.ts, but committed: none of it is secret.
export const site = {
  // Placeholder on a reserved domain. Replace it with the real address when the site has a host
  url: "https://arokanu-coffee.example",
  name: "Arokanu Coffee", // never translated
  // true = noindex on every page and no sitemap entries. Stays true: the company is fictional
  preview: true as boolean,
} as const;
