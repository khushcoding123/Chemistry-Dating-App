import { notFound } from "next/navigation";
import { chapters, extras } from "@/data/chapters";
import { Chapter } from "@/components/Lessons";
import { Rubric, PrintButton } from "@/components/Rubric";
import { Discover } from "@/components/Explore";
import { Sources, Stories } from "@/components/Reference";
import { Learn } from "@/components/Learn";
const slugs = [
  ...chapters.map((c) => c.slug),
  "discover",
  "learn",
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
      (slug === "learn" ? "Learn" : "Discover"),
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const num = chapters.findIndex((c) => c.slug === slug);
  if (num >= 0) return <Chapter num={num} />;
  switch (slug) {
    case "learn":
      return <Learn />;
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
            <small className="eyebrow">Teacher’s edition</small>
            <h1>Chemistry Match</h1>
            <p>Everyone’s just looking for a full shell.</p>
            <p className="printauthor">
              Khush Kothari · Chemical Bonding Project
            </p>
            <PrintButton />
            <nav className="teacherdesk controlonly" aria-label="Teacher’s desk">
              <p>
                Everything the rubric asks for, on one page. Sources and the
                self-evaluation also have their own pages:
              </p>
              <a href="/sources/">Sources</a>
              <a href="/rubric/">Self-evaluation rubric</a>
            </nav>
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
