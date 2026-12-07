import { catalog } from "@/lib/catalog";
import { notFound } from "next/navigation";
import { TrackDetail } from "@/components/track-detail";
type P = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: P) {
  const { slug } = await params,
    [t] = await catalog({ slug, kind: "poem" });
  if (!t) return { title: "Poem not found" };
  return {
    title: `${t.title} — ${t.artist}`,
    description: t.description,
    alternates: { canonical: `/poems/${slug}` },
    openGraph: {
      title: t.title,
      description: t.description,
      images: [t.cover],
    },
  };
}
export default async function Detail({ params }: P) {
  const { slug } = await params,
    [t] = await catalog({ slug, kind: "poem" });
  if (!t) notFound();
  const related = (
    await catalog({ genre: t.genre, kind: "poem", limit: 5 })
  )
    .filter((x) => x.id !== t.id)
    .slice(0, 4);
  return (
    <TrackDetail
      track={t}
      related={related}
      backHref="/poems"
      backLabel="Back to poems"
      kicker={`POEM / ${t.genre.toUpperCase()}`}
      relatedTitle="Related poems"
      relatedMore="Browse poems"
    />
  );
}
