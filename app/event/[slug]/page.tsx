import { notFound } from "next/navigation";
import { events } from "@/lib/events";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) return { title: "Event not found" };
  return {
    title: `${event.title} — ${event.venue}`,
    alternates: { canonical: `/event/${slug}` },
  };
}

export default async function Event({ params }: P) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) notFound();
  return (
    <main className="wrap page">
      <span className="kicker">eNaFe Sounds / EVENT</span>
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      <p>
        {event.venue} · {event.date}
      </p>
    </main>
  );
}
