import type { MetadataRoute } from "next";
import { catalog } from "@/lib/catalog";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const routes = ["", "/music", "/poems", "/top-10", "/about"].map((path) => ({
    url: base + path,
  }));
  const kinds: Array<{ kind: "music" | "poem"; segment: string }> = [
    { kind: "music", segment: "/music" },
    { kind: "poem", segment: "/poems" },
  ];
  for (const { kind, segment } of kinds) {
    for (let offset = 0; offset < 24_500; offset += 500) {
      const batch = await catalog({ kind, offset, limit: 500 });
      routes.push(
        ...batch.map((t) => ({ url: `${base}${segment}/${t.slug}` })),
      );
      if (batch.length < 500) break;
    }
  }
  return routes;
}
