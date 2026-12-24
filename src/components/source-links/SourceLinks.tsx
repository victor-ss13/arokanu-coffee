import { Fragment } from "react";
import { sources, type SourceKey } from "@/data/sources";
import { locales, type Locale } from "@/i18n/locales";

// "Sources: InterAmerican Coffee, Sucafina", each name with its link
export function SourceLinks({ locale, keys }: { locale: Locale; keys: SourceKey[] }) {
  const { source, sources: plural } = locales[locale].dict.origin;

  return (
    <>
      {keys.length > 1 ? plural : source}{" "}
      {keys.map((key, i) => (
        <Fragment key={key}>
          {i > 0 && ", "}
          <a href={sources[key].url}>{sources[key].name}</a>
        </Fragment>
      ))}
    </>
  );
}
