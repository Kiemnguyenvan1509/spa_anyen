/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/site/cards";
import { Container, Icon, ZaloButton } from "@/components/site/ui";
import { SITE_URL } from "@/lib/env";
import { formatDate } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import { getPostBySlug, getPosts, getServices, getSettings } from "@/lib/queries";
import { sanitize } from "@/lib/sanitize";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  if (!post) return {};
  return {
    title: post.seo_title ?? post.title,
    description: post.seo_description ?? post.excerpt ?? undefined,
    openGraph: { type: "article", publishedTime: post.published_at ?? undefined, images: post.cover_path ? [mediaUrl(post.cover_path)!] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const [s, post, posts, services] = await Promise.all([getSettings(), getPostBySlug(slug), getPosts(), getServices()]);
  if (!post) notFound();
  const related = posts.filter((p) => p.id !== post.id && p.category_id === post.category_id).slice(0, 3);
  const latest = posts.filter((p) => p.id !== post.id).slice(0, 3);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.published_at,
    image: mediaUrl(post.cover_path),
    publisher: { "@type": "Organization", name: s.spa_name },
    mainEntityOfPage: url,
  };

  return (
    <>
      <Container className="py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <article className="lg:col-span-8 max-w-[720px]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 mb-gutter-md font-label text-label-md text-light-on-surface-variant">
            <Link href="/" className="hover:text-light-primary">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-light-primary">Blog</Link>
          </nav>
          {post.category && (
            <Link href={`/blog?danh_muc=${post.category.slug}`} className="inline-block mb-gutter-sm px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              {post.category.name}
            </Link>
          )}
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">{post.title}</h1>
          <p className="mt-gutter-sm font-label text-label-md text-light-on-surface-variant">Đăng ngày {formatDate(post.published_at)}</p>
          {post.cover_path && (
            <img src={mediaUrl(post.cover_path)} alt="" className="mt-gutter-lg w-full aspect-[16/9] object-cover rounded-xl border border-light-outline-variant" />
          )}
          <div className="prose-anyen mt-gutter-xl font-body text-body-lg text-light-on-surface" dangerouslySetInnerHTML={{ __html: sanitize(post.content_html) }} />
          <div className="mt-gutter-xl pt-gutter-lg border-t border-light-outline-variant flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant">Chia sẻ:</span>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-gutter-md rounded-full border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md">
              <Icon name="share" className="text-[18px]" /> Facebook
            </a>
            <a href={`https://sp.zalo.me/share_inline?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-gutter-md rounded-full border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md">
              <Icon name="chat" className="text-[18px]" /> Zalo
            </a>
          </div>
        </article>

        <aside className="lg:col-span-4 flex flex-col gap-gutter-lg lg:sticky lg:top-24 self-start">
          <div className="rounded-xl bg-sage-deep text-light-on-primary p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md">Đặt lịch trải nghiệm</h2>
            <p className="font-body text-body-sm text-light-primary-container">Nhắn Zalo để được tư vấn liệu trình phù hợp với bạn.</p>
            <ZaloButton phone={s.zalo_phone} className="w-full" />
          </div>
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg">
            <h2 className="font-title text-title-lg mb-gutter-sm">Dịch vụ liên quan</h2>
            <ul className="flex flex-col">
              {services.slice(0, 4).map((sv) => (
                <li key={sv.id}>
                  <Link href={`/dich-vu/${sv.slug}`} className="flex items-center justify-between min-h-[48px] font-body text-body-md hover:text-sage-deep">
                    {sv.name} <Icon name="chevron_right" className="text-[20px]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {latest.length > 0 && (
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg">
              <h2 className="font-title text-title-lg mb-gutter-sm">Bài viết mới</h2>
              <ul className="flex flex-col gap-gutter-sm">
                {latest.map((p) => (
                  <li key={p.id}>
                    <Link href={`/blog/${p.slug}`} className="font-body text-body-md hover:text-sage-deep">{p.title}</Link>
                    <p className="font-label text-label-sm text-light-on-surface-variant">{formatDate(p.published_at)}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </Container>

      {related.length > 0 && (
        <section className="bg-light-surface-container py-section">
          <Container>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg mb-gutter-xl">Bài viết cùng chủ đề</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
              {related.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
