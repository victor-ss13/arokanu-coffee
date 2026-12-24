import { FactList } from "@/components/fact-list/FactList";
import { locales, type Locale } from "@/i18n/locales";

export function RegionFacts({ locale }: { locale: Locale }) {
  const { altitude, growers, harvest } = locales[locale].dict.origin.facts;

  return (
    <div className="section">
      <div className="container">
        <FactList
          locale={locale}
          facts={[
            { ...altitude, sources: ["arokara", "baroida"] },
            { ...growers, sources: ["country"] },
            { ...harvest, sources: ["country"] },
          ]}
        />
      </div>
    </div>
  );
}
