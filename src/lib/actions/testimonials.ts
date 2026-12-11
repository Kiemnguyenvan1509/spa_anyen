"use server";

import { updateTag } from "next/cache";
import { requireStaff } from "@/lib/auth";
import { TAGS } from "@/lib/queries";
import { bool, errorMessage, fail, int, logActivity, ok, text, type ActionState } from "./common";

export async function saveTestimonial(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  try {
    const id = text(fd, "id");
    const customer_name = text(fd, "customer_name");
    const content = text(fd, "content");
    if (!customer_name || !content) return fail("Vui lòng nhập tên khách và nội dung đánh giá.");
    const rating = Math.min(5, Math.max(1, int(fd, "rating") ?? 5));
    const payload = { customer_name, content, rating, is_published: bool(fd, "is_published"), sort_order: int(fd, "sort_order") ?? 0 };
    const { error } = id
      ? await supabase.from("testimonials").update(payload).eq("id", id)
      : await supabase.from("testimonials").insert(payload);
    if (error) throw new Error(error.message);
    await logActivity(supabase, user.id, id ? "update" : "create", "testimonials", `${id ? "Đã sửa" : "Đã thêm"} đánh giá của ${customer_name}`, id ?? undefined);
    updateTag(TAGS.testimonials);
    return ok(id ? "Đã lưu đánh giá." : "Đã thêm đánh giá.");
  } catch (e) {
    return fail(errorMessage(e));
  }
}

export async function deleteTestimonial(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return;
  await supabase.from("testimonials").delete().eq("id", id);
  await logActivity(supabase, user.id, "delete", "testimonials", "Đã xóa một đánh giá", id);
  updateTag(TAGS.testimonials);
}

export async function toggleTestimonial(fd: FormData) {
  const { supabase } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return;
  await supabase.from("testimonials").update({ is_published: fd.get("value") === "true" }).eq("id", id);
  updateTag(TAGS.testimonials);
}
