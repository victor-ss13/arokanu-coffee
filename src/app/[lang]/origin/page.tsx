import { OriginPage } from "@/components/origin-page/OriginPage";
import { pageMetadata } from "@/i18n/metadata";
import { readLocale, type LangProps } from "@/i18n/params";

export const generateMetadata = async ({ params }: LangProps) =>
  pageMetadata(await readLocale(params), "origin");

export default async function Page({ params }: LangProps) {
  return <OriginPage locale={await readLocale(params)} />;
}
