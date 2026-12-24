import { LotSheet } from "@/components/lot-sheet/LotSheet";
import { findLot, lots } from "@/data/lots";
import { rootLocale } from "@/i18n/locales";
import { lotMetadata } from "@/i18n/metadata";

type PageProps = { params: Promise<{ slug: string }> };

// The build writes one page for each lot. Any other address is a 404
export const generateStaticParams = () => lots.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  return lotMetadata(rootLocale, findLot(slug));
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <LotSheet locale={rootLocale} lot={findLot(slug)} />;
}
