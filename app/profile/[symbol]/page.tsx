import { elements } from "@/data/elements";
import { notFound } from "next/navigation";
import { ProfileDetail } from "@/components/Explore";
export const dynamicParams = false;
export function generateStaticParams() {
  return elements.map((e) => ({ symbol: e.symbol }));
}
type Props = { params: Promise<{ symbol: string }> };
export async function generateMetadata({ params }: Props) {
  const { symbol } = await params;
  return {
    title: elements.find((e) => e.symbol === symbol)?.name ?? "Profile",
  };
}
export default async function Page({ params }: Props) {
  const { symbol } = await params;
  if (!elements.some((e) => e.symbol === symbol)) notFound();
  return <ProfileDetail sym={symbol} />;
}
