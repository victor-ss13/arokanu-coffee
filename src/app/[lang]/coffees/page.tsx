import { CoffeesPage } from "@/components/coffees-page/CoffeesPage";
import { pageMetadata } from "@/i18n/metadata";
import { readLocale, type LangProps } from "@/i18n/params";

export const generateMetadata = async ({ params }: LangProps) =>
  pageMetadata(await readLocale(params), "coffees");

export default async function Page({ params }: LangProps) {
  return <CoffeesPage locale={await readLocale(params)} />;
}
