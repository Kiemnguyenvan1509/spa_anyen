"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/auth";
import { TAGS } from "@/lib/queries";
import { slugify } from "@/lib/slugify";
import { MEDIA_BUCKET } from "@/lib/media";
import { refreshSite, uploadSession, errorMessage, fail, logActivity, removeImages, text, uploadImage, type ActionState } from "./common";

/** Đường dẫn Storage của các ảnh chèn trong nội dung bài. */
const inlineImages = (html: string | null | undefined) =>
  [...(html ?? "").matchAll(new RegExp(`/${MEDIA_BUCKET}/([^"'?\\s]+)`, "g"))].map((m) => m[1]);

export async function savePost(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  const up = uploadSession(supabase);
  const id = text(fd, "id");
  let savedId = id;
  const publish = fd.get("intent") === "publish";
  try {
    const title = text(fd, "title");
    if (!title) return fail("Vui lòng nhập tiêu đề bài viết.");
    const cover = await up.image(fd.get("cover"), "posts");
    const publishedAt = text(fd, "published_at");
    const payload = {
      title,
      slug: slugify(text(fd, "slug") ?? title),
      category_id: text(fd, "category_id"),
      excerpt: text(fd, "excerpt"),
      content_html: text(fd, "content_html"),
      status: publish ? "published" : "draft",
      published_at: publishedAt ? new Date(`${publishedAt}:00+07:00`).toISOString() : publish ? new Date().toISOString() : null,
      seo_title: text(fd, "seo_title"),
      seo_description: text(fd, "seo_description"),
      ...(cover && { cover_path: cover }),
    };
    const dup = (e: { code?: string; message: string }) => new Error(e.code === "23505" ? "Đường dẫn (slug) đã có bài khác dùng." : e.message);
    if (id) {
      const { data: old } = await supabase.from("posts").select("cover_path, content_html").eq("id", id).single();
      const { error } = await supabase.from("posts").update(payload).eq("id", id);
      if (error) throw dup(error);
      up.commit();
      // Xoá ảnh bìa cũ (nếu đã thay) và các ảnh đã bị gỡ khỏi nội dung bài
      const stillUsed = new Set(inlineImages(payload.content_html));
      const droppedInline: string[] = [];
      for (const p of inlineImages(old?.content_html)) {
        if (stillUsed.has(p)) continue;
        // Không xoá nếu ảnh này còn được dán trong bài khác
        const { count } = await supabase.from("posts").select("id", { count: "exact", head: true }).neq("id", id).like("content_html", `%${p}%`);
        if (!count) droppedInline.push(p);
      }
      await removeImages(supabase, [cover && old?.cover_path, ...droppedInline]);
      await logActivity(supabase, user.id, publish ? "publish" : "update", "posts", `${publish ? "Đã đăng" : "Đã lưu nháp"} bài ${title}`, id);
    } else {
      const { data, error } = await supabase.from("posts").insert({ ...payload, author_id: user.id }).select("id").single();
      if (error) throw dup(error);
      up.commit();
      savedId = data.id;
      await logActivity(supabase, user.id, publish ? "publish" : "create", "posts", `${publish ? "Đã đăng" : "Đã tạo nháp"} bài ${title}`, data.id);
    }
    refreshSite(TAGS.posts);
  } catch (e) {
    await up.rollback();
    return fail(errorMessage(e));
  }
  if (!id) redirect(`/admin/bai-viet/${savedId}?da_luu=1`);
  return { ok: true, message: publish ? "Đã đăng bài. Website đã cập nhật." : "Đã lưu nháp." };
}

export async function deletePost(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return;
  const { data } = await supabase.from("posts").select("title, cover_path, content_html").eq("id", id).single();
  await supabase.from("posts").delete().eq("id", id);
  await removeImages(supabase, [data?.cover_path, ...inlineImages(data?.content_html)]);
  await logActivity(supabase, user.id, "delete", "posts", `Đã xóa bài ${data?.title ?? ""}`, id);
  refreshSite(TAGS.posts);
  redirect("/admin/bai-viet");
}

/** Upload ảnh chèn trong bài viết (gọi từ trình soạn thảo). */
export async function uploadPostImage(fd: FormData): Promise<{ url?: string; error?: string }> {
  const { supabase } = await requireStaff();
  try {
    const path = await uploadImage(supabase, fd.get("file"), "posts/content");
    if (!path) return { error: "Chưa chọn ảnh." };
    const { mediaUrl } = await import("@/lib/media");
    return { url: mediaUrl(path) };
  } catch (e) {
    return { error: errorMessage(e) };
  }
}
