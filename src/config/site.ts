// Site data, not copy. Like an Angular environment.ts, but committed: none of it is secret.
export const site = {
  // The address visitors use, with no slash at the end. Update it if the site moves to a domain
  url: "https://arokanu-coffee.vsampaio-dev.workers.dev",
  name: "Arokanu Coffee", // never translated
  // true = noindex on every page and no sitemap entries. Stays true: the company is fictional
  preview: true as boolean,
} as const;
