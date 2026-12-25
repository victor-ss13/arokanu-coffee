import { RequestPage } from "@/components/request-page/RequestPage";
import { pageMetadata } from "@/i18n/metadata";
import { readLocale, type LangProps } from "@/i18n/params";

export const generateMetadata = async ({ params }: LangProps) =>
  pageMetadata(await readLocale(params), "request");

export default async function Page({ params }: LangProps) {
  return <RequestPage locale={await readLocale(params)} />;
}
