import { HomePage } from "@/components/home-page/HomePage";
import { pageMetadata } from "@/i18n/metadata";
import { readLocale, type LangProps } from "@/i18n/params";

export const generateMetadata = async ({ params }: LangProps) =>
  pageMetadata(await readLocale(params), "home");

export default async function Page({ params }: LangProps) {
  return <HomePage locale={await readLocale(params)} />;
}
