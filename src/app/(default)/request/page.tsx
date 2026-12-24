import { RequestPage } from "@/components/request-page/RequestPage";
import { rootLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata(rootLocale, "request");

export default function Page() {
  return <RequestPage locale={rootLocale} />;
}
