import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { AdminNav } from "@/components/admin-nav";
import { MusicTable } from "@/components/admin/music-table";
import { catalog, catalogCount, genres } from "@/lib/catalog";
import type { TrackKind } from "@/lib/types";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 20;

export default async function ManagePage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    genre?: string;
    kind?: string;
    sort?: string;
    page?: string;
  }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const q = params.q?.slice(0, 120) || "";
  const category = (params.category || params.genre || "").slice(0, 80);
  const kind: TrackKind | "" =
    params.kind === "music" || params.kind === "poem" ? params.kind : "";
  const sort = params.sort || "newest";
  const requestedPage = Math.max(
    1,
    Number.parseInt(params.page || "", 10) || 1,
  );
  const filters = { q, genre: category, kind: kind || undefined };
  const [total, categories] = await Promise.all([
    catalogCount({ ...filters, admin: true }),
    genres({ admin: true, kind: kind || undefined }),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const list = await catalog({
    ...filters,
    admin: true,
    sort,
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });
  const link = (next: number) =>
    "/admin/dashboard/music?" +
    new URLSearchParams({
      q,
      category,
      kind,
      sort,
      page: String(next),
    });

  return (
    <main className="wrap page">
      <span className="kicker">ADMINISTRATOR / CATALOG</span>
      <div className="admin-heading">
        <div>
          <h1>Manage catalog</h1>
          <p>
            {total} {total === 1 ? "item" : "items"} in the archive.
          </p>
        </div>
        <Link className="primary" href="/admin/dashboard/music/new">
          Upload content
        </Link>
      </div>
      <AdminNav />

      <form className="filters" action="/admin/dashboard/music">
        <input
          name="q"
          defaultValue={q}
          aria-label="Search content"
          placeholder="Search title, artist or category"
          maxLength={120}
        />
        <select name="kind" defaultValue={kind} aria-label="Content type">
          <option value="">All content</option>
          <option value="music">Music</option>
          <option value="poem">Poems</option>
        </select>
        <select name="category" defaultValue={category} aria-label="Category">
          <option value="">All categories</option>
          {categories.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <select name="sort" defaultValue={sort} aria-label="Sort content">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="popular">Most downloaded</option>
          <option value="title">Title A–Z</option>
        </select>
        <button className="primary">Apply</button>
        <Link className="secondary" href="/admin/dashboard/music">
          Clear
        </Link>
      </form>

      <MusicTable list={list} />

      <div className="pager">
        {page > 1 && <Link href={link(page - 1)}>Previous page</Link>}
        <span>
          Page {page} of {totalPages}
        </span>
        {page < totalPages && <Link href={link(page + 1)}>Next page</Link>}
      </div>
    </main>
  );
}
