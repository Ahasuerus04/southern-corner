import Link from "next/link";
import { PlayTrack } from "./player";
import { DownloadButton } from "./download";
import { Cards, SectionHead } from "./tracks";
import { clock, type Track } from "@/lib/types";

export function TrackDetail({
  track,
  related,
  backHref,
  backLabel,
  kicker,
  relatedTitle,
  relatedMore,
}: {
  track: Track;
  related: Track[];
  backHref: string;
  backLabel: string;
  kicker: string;
  relatedTitle: string;
  relatedMore: string;
}) {
  return (
    <main className="wrap page">
      <Link className="link" href={backHref}>
        {backLabel}
      </Link>
      <div className="detail" style={{ marginTop: 24 }}>
        <img src={track.cover} alt={`${track.title} cover`} />
        <div>
          <span className="kicker">{kicker}</span>
          <h1>{track.title}</h1>
          <h2>{track.artist}</h2>
          <p>{track.description}</p>
          <p>
            {clock(track.duration)} · {track.downloads} downloads · Added{" "}
            {track.created.slice(0, 10)}
          </p>
          <div className="actions">
            <PlayTrack list={[track, ...related]} label />
            <DownloadButton id={track.id} label />
          </div>
        </div>
      </div>
      {!!related.length && (
        <section>
          <SectionHead
            title={relatedTitle}
            type="new"
            href={backHref}
            more={relatedMore}
          />
          <Cards list={related} />
        </section>
      )}
    </main>
  );
}
