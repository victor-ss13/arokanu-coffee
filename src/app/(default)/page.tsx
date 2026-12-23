import { HomePage } from "@/components/home-page/HomePage";
import { rootLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata(rootLocale, "home");

export default function Page() {
  return <HomePage locale={rootLocale} />;
}
