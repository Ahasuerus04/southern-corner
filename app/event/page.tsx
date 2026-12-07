import { Disc3 } from "lucide-react";

export const metadata = {
  title: "Events",
  alternates: { canonical: "/event" },
};

export default function Events() {
  return (
    <main className="wrap page">
      <span className="kicker">eNaFe Sounds / EVENTS</span>
      <h1>Events</h1>
      <p>Live shows and release moments from the archive.</p>
      <div className="empty">
        <Disc3 />
        <h3>No events here yet</h3>
        <p>Check back soon for live shows and release moments.</p>
      </div>
    </main>
  );
}
