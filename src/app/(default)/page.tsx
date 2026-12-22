import { HomePage } from "@/components/HomePage";
import { rootLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata(rootLocale, "home");

export default function Page() {
  return <HomePage locale={rootLocale} />;
}
