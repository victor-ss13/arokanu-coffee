import { locales, type Locale } from "@/i18n/locales";

// Placeholder: the header, the hero and the other sections come next
export function HomePage({ locale }: { locale: Locale }) {
  const { dict } = locales[locale];

  return (
    <main id="main" className="container">
      <p>{dict.demoNotice}</p>
      <h1>{dict.home.title}</h1>
      <p>{dict.home.text}</p>
    </main>
  );
}
