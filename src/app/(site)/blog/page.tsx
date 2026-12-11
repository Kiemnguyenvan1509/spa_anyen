/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/site/cards";
import { Container, Icon, PageHeader, cx } from "@/components/site/ui";
import { formatDate } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import { getPostCategories, getPosts } from "@/lib/queries";
import { slugify } from "@/lib/slugify";

export const metadata: Metadata = { title: "Kiến thức sức khỏe", description: "Chia sẻ kiến thức massage, trị liệu và sống khỏe từ Massage Khiếm Thị An Yên." };

const PAGE_SIZE = 9;
type Props = { searchParams: Promise<{ q?: string; danh_muc?: string; trang?: string }> };

export default async function BlogPage({ searchParams }: Props) {
  const { q = "", danh_muc = "", trang = "1" } = await searchParams;
  const [posts, categories] = await Promise.all([getPosts(), getPostCategories()]);
  const query = slugify(q).replace(/-/g, " ");
  const filtered = posts.filter(
    (p) =>
      (!danh_muc || p.category?.slug === danh_muc) &&
      (!query || slugify(`${p.title} ${p.excerpt ?? ""}`).replace(/-/g, " ").includes(query)),
  );
  const page = Math.max(1, Number(trang) || 1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const showFeatured = page === 1 && !q && !danh_muc && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const rest = (showFeatured ? filtered.slice(1) : filtered).slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const href = (params: Record<string, string>) => {
    const sp = new URLSearchParams({ ...(q && { q }), ...(danh_muc && { danh_muc }), ...params });
    for (const [k, v] of [...sp.entries()]) if (!v) sp.delete(k);
    const s = sp.toString();
    return s ? `/blog?${s}` : "/blog";
  };

  return (
    <>
      <PageHeader title="Kiến thức sức khỏe" subtitle="Chia sẻ ngắn gọn giúp bạn chăm sóc cơ thể tốt hơn mỗi ngày." crumbs={[{ label: "Blog" }]} />
      <section className="py-section">
        <Container className="flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <nav aria-label="Danh mục bài viết" className="flex flex-wrap gap-gutter-sm">
              {[{ slug: "", name: "Tất cả" }, ...categories].map((c) => (
                <Link
                  key={c.slug || "all"}
                  href={href({ danh_muc: c.slug, trang: "" })}
                  aria-current={danh_muc === c.slug ? "page" : undefined}
                  className={cx(
                    "inline-flex items-center min-h-[48px] px-gutter-lg rounded-full font-label text-label-md transition-colors duration-state-change",
                    danh_muc === c.slug
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container",
                  )}
                >
                  {c.name}
                </Link>
              ))}
            </nav>
            <form action="/blog" role="search" className="relative w-full lg:w-80">
              {danh_muc && <input type="hidden" name="danh_muc" value={danh_muc} />}
              <label htmlFor="blog-search" className="sr-only">Tìm bài viết</label>
              <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant" />
              <input
                id="blog-search"
                name="q"
                defaultValue={q}
                placeholder="Tìm bài viết…"
                className="w-full min-h-[48px] pl-12 pr-4 rounded-full border-light-outline-variant bg-light-surface-container-low font-body text-body-md focus:border-light-primary focus:ring-light-primary"
              />
            </form>
          </div>

          {featured && (
            <article className="group relative grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-md lg:p-gutter-lg shadow-sm">
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-light-surface-container">
                {featured.cover_path && <img src={mediaUrl(featured.cover_path)} alt="" className="w-full h-full object-cover" />}
              </div>
              <div className="flex flex-col justify-center gap-gutter-sm">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-terracotta text-light-on-primary font-label text-label-sm">Bài nổi bật</span>
                <h2 className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface">
                  <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 hover:text-sage-deep">{featured.title}</Link>
                </h2>
                {featured.excerpt && <p className="font-body text-body-md text-light-on-surface-variant">{featured.excerpt}</p>}
                <p className="font-label text-label-md text-light-on-surface-variant">
                  {featured.category?.name} · {formatDate(featured.published_at)}
                </p>
              </div>
            </article>
          )}

          {rest.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
              {rest.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          ) : (
            !featured && <p className="font-body text-body-md text-light-on-surface-variant">Chưa có bài viết phù hợp.</p>
          )}

          {totalPages > 1 && (
            <nav aria-label="Phân trang" className="flex justify-center gap-gutter-sm">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={href({ trang: n === 1 ? "" : String(n) })}
                  aria-current={n === page ? "page" : undefined}
                  className={cx(
                    "inline-flex items-center justify-center w-12 h-12 rounded-full font-label text-label-lg tabular-nums",
                    n === page ? "bg-light-primary text-light-on-primary" : "border border-light-outline-variant hover:bg-light-surface-container",
                  )}
                >
                  {n}
                </Link>
              ))}
            </nav>
          )}
        </Container>
      </section>
    </>
  );
}
