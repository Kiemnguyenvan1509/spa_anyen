import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";
import { getPosts, getServices } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts] = await Promise.all([getServices(), getPosts()]);
  const pages = ["", "/dich-vu", "/bang-gia", "/doi-ngu-ktv", "/thu-vien", "/blog", "/lien-he"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const, priority: p ? 0.8 : 1 })),
    ...services.map((s) => ({ url: `${SITE_URL}/dich-vu/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.published_at ?? undefined, priority: 0.6 })),
  ];
}
