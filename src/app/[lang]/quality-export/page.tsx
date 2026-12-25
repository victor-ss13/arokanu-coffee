import { QualityPage } from "@/components/quality-page/QualityPage";
import { pageMetadata } from "@/i18n/metadata";
import { readLocale, type LangProps } from "@/i18n/params";

export const generateMetadata = async ({ params }: LangProps) =>
  pageMetadata(await readLocale(params), "quality");

export default async function Page({ params }: LangProps) {
  return <QualityPage locale={await readLocale(params)} />;
}
