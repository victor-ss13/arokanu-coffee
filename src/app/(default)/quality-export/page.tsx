import { PlaceholderPage } from "@/components/placeholder-page/PlaceholderPage";
import { rootLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata(rootLocale, "quality");

export default function Page() {
  return <PlaceholderPage locale={rootLocale} page="quality" />;
}
