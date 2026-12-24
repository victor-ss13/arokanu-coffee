import { OriginPage } from "@/components/origin-page/OriginPage";
import { rootLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata(rootLocale, "origin");

export default function Page() {
  return <OriginPage locale={rootLocale} />;
}
