"use server";

import { updateTag } from "next/cache";
import { requireStaff } from "@/lib/auth";
import { TAGS } from "@/lib/queries";
import { errorMessage, fail, int, logActivity, ok, removeImages, text, uploadImage, type ActionState } from "./common";

export async function createPriceList(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  try {
    const title = text(fd, "title");
    if (!title) return fail("Vui lòng nhập tiêu đề bảng giá.");
    const image = await uploadImage(supabase, fd.get("image"), "price-lists");
    if (!image) return fail("Vui lòng chọn ảnh bảng giá.");
    const { error } = await supabase.from("price_lists").insert({ title, note: text(fd, "note"), image_path: image, sort_order: int(fd, "sort_order") ?? 0 });
    if (error) throw new Error(error.message);
    await logActivity(supabase, user.id, "create", "price_lists", `Đã thêm bảng giá ${title}`);
    updateTag(TAGS.priceLists);
    return ok("Đã cập nhật bảng giá.");
  } catch (e) {
    return fail(errorMessage(e));
  }
}

export async function updatePriceList(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  try {
    const id = text(fd, "id");
    const title = text(fd, "title");
    if (!id || !title) return fail("Thiếu tiêu đề bảng giá.");
    const { data: old } = await supabase.from("price_lists").select("image_path").eq("id", id).single();
    const image = await uploadImage(supabase, fd.get("image"), "price-lists");
    const { error } = await supabase
      .from("price_lists")
      .update({ title, note: text(fd, "note"), is_published: fd.get("is_published") === "on", sort_order: int(fd, "sort_order") ?? 0, ...(image && { image_path: image }) })
      .eq("id", id);
    if (error) throw new Error(error.message);
    if (image) await removeImages(supabase, [old?.image_path]);
    await logActivity(supabase, user.id, "update", "price_lists", `Đã cập nhật bảng giá ${title}`, id);
    updateTag(TAGS.priceLists);
    return ok("Đã lưu.");
  } catch (e) {
    return fail(errorMessage(e));
  }
}

export async function deletePriceList(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return;
  const { data } = await supabase.from("price_lists").select("title, image_path").eq("id", id).single();
  await supabase.from("price_lists").delete().eq("id", id);
  await removeImages(supabase, [data?.image_path]);
  await logActivity(supabase, user.id, "delete", "price_lists", `Đã xóa bảng giá ${data?.title ?? ""}`, id);
  updateTag(TAGS.priceLists);
}
