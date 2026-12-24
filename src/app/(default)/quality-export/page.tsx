import { QualityPage } from "@/components/quality-page/QualityPage";
import { rootLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata(rootLocale, "quality");

export default function Page() {
  return <QualityPage locale={rootLocale} />;
}
