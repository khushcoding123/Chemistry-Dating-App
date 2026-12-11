import { notFound } from "next/navigation";
import { chapters, extras } from "@/data/chapters";
import { Chapter } from "@/components/Lessons";
import { Rubric, PrintButton } from "@/components/Rubric";
import { Discover } from "@/components/Explore";
import { Sources, Stories } from "@/components/Reference";
const slugs = [
  ...chapters.map((c) => c.slug),
  "discover",
  ...extras.map((e) => e[0]),
];
export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title:
      chapters.find((c) => c.slug === slug)?.formal ??
      extras.find((e) => e[0] === slug)?.[1] ??
      "Discover",
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const num = chapters.findIndex((c) => c.slug === slug);
  if (num >= 0) return <Chapter num={num} />;
  switch (slug) {
    case "discover":
      return <Discover />;
    case "rubric":
      return <Rubric />;
    case "sources":
      return <Sources />;
    case "success-stories":
      return <Stories />;
    case "print":
      return (
        <div className="printedition">
          <div className="pagehead printcover">
            <small className="eyebrow">HONORS CHEMISTRY · FIELD GUIDE</small>
            <h1>Chemistry Match</h1>
            <p>Everyone’s just looking for a full shell.</p>
            <p className="printauthor">
              Khush Kothari · Chemical Bonding Project
            </p>
            <PrintButton />
          </div>
          {chapters.map((c, i) => (
            <Chapter key={c.slug} num={i} print />
          ))}
          <Stories print />
          <Sources print />
          <Rubric print />
        </div>
      );
    default:
      notFound();
  }
}
