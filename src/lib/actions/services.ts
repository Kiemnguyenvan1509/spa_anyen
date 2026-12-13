"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/auth";
import { TAGS } from "@/lib/queries";
import { slugify } from "@/lib/slugify";
import { refreshSite, uploadSession, bool, errorMessage, fail, int, lines, logActivity, pairs, removeImages, text, type ActionState } from "./common";

export async function saveService(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  const up = uploadSession(supabase);
  const id = text(fd, "id");
  let savedId = id;
  try {
    const name = text(fd, "name");
    if (!name) return fail("Vui lòng nhập tên dịch vụ.");
    const slug = slugify(text(fd, "slug") ?? name);
    const durations = (text(fd, "durations") ?? "")
      .split(/[,\s/]+/)
      .map(Number)
      .filter((n) => n > 0);

    const thumbnail = await up.image(fd.get("thumbnail"), "services");
    const payload = {
      name,
      slug,
      category_id: text(fd, "category_id"),
      short_description: text(fd, "short_description"),
      content_html: text(fd, "content_html"),
      benefits: lines(fd, "benefits"),
      suitable_for: lines(fd, "suitable_for"),
      process: pairs(fd, "process").map(([title, description]) => ({ title, description })),
      faqs: pairs(fd, "faqs").map(([question, answer]) => ({ question, answer })),
      durations,
      contraindications: text(fd, "contraindications"),
      is_featured: bool(fd, "is_featured"),
      is_published: bool(fd, "is_published"),
      sort_order: int(fd, "sort_order") ?? 0,
      seo_title: text(fd, "seo_title"),
      seo_description: text(fd, "seo_description"),
      ...(thumbnail && { thumbnail_path: thumbnail }),
    };

    if (id) {
      const { data: old } = await supabase.from("services").select("thumbnail_path").eq("id", id).single();
      const { error } = await supabase.from("services").update(payload).eq("id", id);
      if (error) throw new Error(error.code === "23505" ? "Đường dẫn (slug) đã tồn tại." : error.message);
      up.commit();
      if (thumbnail) await removeImages(supabase, [old?.thumbnail_path]);
      await logActivity(supabase, user.id, "update", "services", `Đã cập nhật dịch vụ ${name}`, id);
    } else {
      const { data, error } = await supabase.from("services").insert(payload).select("id").single();
      if (error) throw new Error(error.code === "23505" ? "Đường dẫn (slug) đã tồn tại." : error.message);
      up.commit();
      savedId = data.id;
      await logActivity(supabase, user.id, "create", "services", `Đã thêm dịch vụ ${name}`, data.id);
    }
    refreshSite(TAGS.services);
  } catch (e) {
    await up.rollback();
    return fail(errorMessage(e));
  }
  if (!id) redirect(`/admin/dich-vu/${savedId}?da_luu=1`);
  return { ok: true, message: "Đã lưu thay đổi. Website đã cập nhật." };
}

export async function deleteService(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return;
  const { data } = await supabase.from("services").select("name, thumbnail_path").eq("id", id).single();
  await supabase.from("services").delete().eq("id", id);
  await removeImages(supabase, [data?.thumbnail_path]);
  await logActivity(supabase, user.id, "delete", "services", `Đã xóa dịch vụ ${data?.name ?? ""}`, id);
  refreshSite(TAGS.services);
  redirect("/admin/dich-vu");
}

export async function toggleService(fd: FormData) {
  const { supabase } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return;
  await supabase.from("services").update({ is_published: fd.get("value") === "true" }).eq("id", id);
  refreshSite(TAGS.services);
}
