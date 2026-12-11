import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/admin/form";
import { PageTitle } from "@/components/admin/page-title";
import { Icon } from "@/components/site/ui";
import { deletePost } from "@/lib/actions/posts";
import { requireStaff } from "@/lib/auth";
import { SITE_URL } from "@/lib/env";
import { mediaUrl } from "@/lib/media";
import type { Category, Post } from "@/lib/types";
import { PostForm } from "./post-form";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ da_luu?: string }> };

export default async function EditPostPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { da_luu } = await searchParams;
  const { supabase } = await requireStaff();
  const isNew = id === "moi";
  const [{ data: categories }, post] = await Promise.all([
    supabase.from("post_categories").select("*").order("sort_order"),
    isNew ? Promise.resolve(null) : supabase.from("posts").select("*").eq("id", id).maybeSingle<Post>().then((r) => r.data),
  ]);
  if (!isNew && !post) notFound();
  return (
    <>
      <Link href="/admin/bai-viet" className="inline-flex items-center gap-1 mb-gutter-sm font-label text-label-md text-light-primary hover:underline">
        <Icon name="arrow_back" className="text-[18px]" /> Danh sách bài viết
      </Link>
      <PageTitle
        title={isNew ? "Viết bài mới" : "Sửa bài viết"}
        action={
          post && (
            <div className="flex gap-gutter-sm">
              {post.status === "published" && (
                <Link href={`/blog/${post.slug}`} target="_blank" className="inline-flex items-center gap-1.5 min-h-[48px] px-gutter-md rounded-full border border-light-outline-variant font-label text-label-md">
                  <Icon name="open_in_new" className="text-[18px]" /> Xem trên web
                </Link>
              )}
              <form action={deletePost}>
                <input type="hidden" name="id" value={post.id} />
                <ConfirmButton message={`Xóa bài "${post.title}"? Không thể hoàn tác.`} className="inline-flex items-center gap-1.5 min-h-[48px] px-gutter-md rounded-full border border-[#8C1D18] text-[#8C1D18] hover:bg-[#FDECEA] font-label text-label-md">
                  <Icon name="delete" className="text-[18px]" /> Xóa
                </ConfirmButton>
              </form>
            </div>
          )
        }
      />
      <PostForm post={post} categories={(categories ?? []) as Category[]} coverUrl={mediaUrl(post?.cover_path)} saved={da_luu === "1"} siteUrl={SITE_URL} />
    </>
  );
}
