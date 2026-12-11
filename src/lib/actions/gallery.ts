"use server";

import { updateTag } from "next/cache";
import { requireStaff } from "@/lib/auth";
import { TAGS } from "@/lib/queries";
import { errorMessage, fail, logActivity, ok, removeImages, text, uploadImage, type ActionState } from "./common";

export async function uploadGalleryImages(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  try {
    const files = fd.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
    if (!files.length) return fail("Vui lòng chọn ít nhất 1 ảnh.");
    const caption = text(fd, "caption");
    const { data: last } = await supabase.from("gallery_images").select("sort_order").order("sort_order", { ascending: false }).limit(1).maybeSingle();
    let order = (last?.sort_order ?? 0) + 1;
    const rows = [];
    for (const f of files) rows.push({ image_path: (await uploadImage(supabase, f, "gallery"))!, caption, sort_order: order++ });
    const { error } = await supabase.from("gallery_images").insert(rows);
    if (error) throw new Error(error.message);
    await logActivity(supabase, user.id, "create", "gallery_images", `Đã thêm ${rows.length} ảnh vào thư viện`);
    updateTag(TAGS.gallery);
    return ok(`Đã tải lên ${rows.length} ảnh.`);
  } catch (e) {
    return fail(errorMessage(e));
  }
}

export async function updateGalleryImage(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return fail("Thiếu ảnh.");
  const { error } = await supabase
    .from("gallery_images")
    .update({ caption: text(fd, "caption"), is_published: fd.get("is_published") === "on" })
    .eq("id", id);
  if (error) return fail(error.message);
  updateTag(TAGS.gallery);
  return ok("Đã lưu.");
}

export async function deleteGalleryImages(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const ids = fd.getAll("ids").map(String).filter(Boolean);
  if (!ids.length) return;
  const { data } = await supabase.from("gallery_images").select("image_path").in("id", ids);
  await supabase.from("gallery_images").delete().in("id", ids);
  await removeImages(supabase, (data ?? []).map((d) => d.image_path));
  await logActivity(supabase, user.id, "delete", "gallery_images", `Đã xóa ${ids.length} ảnh khỏi thư viện`);
  updateTag(TAGS.gallery);
}

export async function saveVideo(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  try {
    const id = text(fd, "id");
    const video_url = text(fd, "video_url");
    if (!video_url || !/^https?:\/\//.test(video_url)) return fail("Vui lòng dán link video (bắt đầu bằng https://).");
    const thumb = await uploadImage(supabase, fd.get("thumbnail"), "gallery/videos");
    const payload = { video_url, title: text(fd, "title"), is_published: fd.get("is_published") === "on" || !id, ...(thumb && { thumbnail_path: thumb }) };
    if (id) {
      const { data: old } = await supabase.from("gallery_videos").select("thumbnail_path").eq("id", id).single();
      const { error } = await supabase.from("gallery_videos").update(payload).eq("id", id);
      if (error) throw new Error(error.message);
      if (thumb) await removeImages(supabase, [old?.thumbnail_path]);
    } else {
      const { error } = await supabase.from("gallery_videos").insert(payload);
      if (error) throw new Error(error.message);
      await logActivity(supabase, user.id, "create", "gallery_videos", `Đã thêm video ${payload.title ?? ""}`);
    }
    updateTag(TAGS.gallery);
    return ok("Đã lưu video.");
  } catch (e) {
    return fail(errorMessage(e));
  }
}

export async function deleteVideo(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return;
  const { data } = await supabase.from("gallery_videos").select("thumbnail_path, title").eq("id", id).single();
  await supabase.from("gallery_videos").delete().eq("id", id);
  await removeImages(supabase, [data?.thumbnail_path]);
  await logActivity(supabase, user.id, "delete", "gallery_videos", `Đã xóa video ${data?.title ?? ""}`, id);
  updateTag(TAGS.gallery);
}
