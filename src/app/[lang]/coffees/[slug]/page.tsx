import { LotSheet } from "@/components/lot-sheet/LotSheet";
import { findLot, lots } from "@/data/lots";
import { lotMetadata } from "@/i18n/metadata";
import { readLocale } from "@/i18n/params";

type PageProps = { params: Promise<{ lang: string; slug: string }> };

// One page for each lot, in each language of the layout above
export const generateStaticParams = () => lots.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  return lotMetadata(await readLocale(params), findLot(slug));
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <LotSheet locale={await readLocale(params)} lot={findLot(slug)} />;
}
