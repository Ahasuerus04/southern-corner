import { catalog } from "@/lib/catalog";
import { notFound } from "next/navigation";
import { TrackDetail } from "@/components/track-detail";
type P = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: P) {
  const { slug } = await params,
    [t] = await catalog({ slug, kind: "music" });
  if (!t) return { title: "Track not found" };
  return {
    title: `${t.title} — ${t.artist}`,
    description: t.description,
    alternates: { canonical: `/music/${slug}` },
    openGraph: {
      title: t.title,
      description: t.description,
      images: [t.cover],
    },
  };
}
export default async function Detail({ params }: P) {
  const { slug } = await params,
    [t] = await catalog({ slug, kind: "music" });
  if (!t) notFound();
  const related = (await catalog({ genre: t.genre, kind: "music", limit: 5 }))
    .filter((x) => x.id !== t.id)
    .slice(0, 4);
  return (
    <TrackDetail
      track={t}
      related={related}
      backHref="/music"
      backLabel="Back to library"
      kicker={`TRACK / ${t.genre.toUpperCase()}`}
      relatedTitle="Related tracks"
      relatedMore="Browse library"
    />
  );
}
