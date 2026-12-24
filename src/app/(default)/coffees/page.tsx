import { CoffeesPage } from "@/components/coffees-page/CoffeesPage";
import { rootLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata(rootLocale, "coffees");

export default function Page() {
  return <CoffeesPage locale={rootLocale} />;
}
