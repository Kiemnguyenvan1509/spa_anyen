/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PageTitle } from "@/components/admin/page-title";
import { Icon, cx } from "@/components/site/ui";
import { requireStaff } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import type { Post } from "@/lib/types";

type Props = { searchParams: Promise<{ trang_thai?: string }> };

export default async function AdminPostsPage({ searchParams }: Props) {
  const { trang_thai } = await searchParams;
  const { supabase } = await requireStaff();
  let query = supabase.from("posts").select("*, category:post_categories(name, slug)").order("created_at", { ascending: false });
  if (trang_thai === "nhap") query = query.eq("status", "draft");
  if (trang_thai === "da-dang") query = query.eq("status", "published");
  const posts = ((await query).data ?? []) as Post[];
  const filters = [
    { v: undefined, label: "Tất cả" },
    { v: "da-dang", label: "Đã đăng" },
    { v: "nhap", label: "Bản nháp" },
  ];
  return (
    <>
      <PageTitle
        title="Bài viết"
        description="Bài viết kiến thức sức khỏe giúp website lên Google tốt hơn."
        action={
          <Link href="/admin/bai-viet/moi" className="inline-flex items-center gap-2 min-h-[48px] px-gutter-lg rounded-full bg-light-primary hover:bg-sage-deep text-light-on-primary font-label text-label-lg">
            <Icon name="edit_square" /> Viết bài mới
          </Link>
        }
      />
      <nav className="flex gap-gutter-sm mb-gutter-md" aria-label="Lọc theo trạng thái">
        {filters.map((f) => (
          <Link
            key={f.label}
            href={f.v ? `/admin/bai-viet?trang_thai=${f.v}` : "/admin/bai-viet"}
            className={cx("inline-flex items-center min-h-[44px] px-gutter-md rounded-full font-label text-label-md", trang_thai === f.v ? "bg-light-primary text-light-on-primary" : "bg-white border border-light-outline-variant")}
          >
            {f.label}
          </Link>
        ))}
      </nav>
      <div className="bg-white border border-light-outline-variant rounded-xl overflow-hidden">
        {posts.length === 0 && <p className="p-gutter-lg font-body text-body-md text-light-on-surface-variant">Chưa có bài viết.</p>}
        <ul className="divide-y divide-light-outline-variant">
          {posts.map((p) => {
            const scheduled = p.status === "published" && p.published_at && new Date(p.published_at) > new Date();
            return (
              <li key={p.id}>
                <Link href={`/admin/bai-viet/${p.id}`} className="flex items-center gap-gutter-md p-gutter-md hover:bg-light-surface">
                  <div className="w-24 h-16 rounded-md overflow-hidden bg-light-surface-container shrink-0">
                    {p.cover_path && <img src={mediaUrl(p.cover_path)} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-title text-title-md truncate">{p.title}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {p.category?.name ?? "Chưa phân loại"} · {p.published_at ? formatDate(p.published_at) : "Chưa đăng"}
                    </p>
                  </div>
                  <span
                    className={cx(
                      "px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap",
                      p.status === "draft" ? "bg-light-surface-container-high text-light-on-surface-variant" : scheduled ? "bg-light-secondary-container text-light-on-secondary-container" : "bg-sage-tint text-sage-deep",
                    )}
                  >
                    {p.status === "draft" ? "Nháp" : scheduled ? "Hẹn giờ" : "Đã đăng"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
