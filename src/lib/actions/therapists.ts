"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/auth";
import { TAGS } from "@/lib/queries";
import { bool, errorMessage, fail, int, logActivity, removeImages, text, uploadImage, type ActionState } from "./common";

export async function saveTherapist(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  const id = text(fd, "id");
  let savedId = id;
  try {
    const full_name = text(fd, "full_name");
    if (!full_name) return fail("Vui lòng nhập họ tên kỹ thuật viên.");
    const avatar = await uploadImage(supabase, fd.get("avatar"), "therapists");
    const certs: string[] = [];
    for (const f of fd.getAll("certificates")) {
      const p = await uploadImage(supabase, f, "therapists/certificates");
      if (p) certs.push(p);
    }
    const keepCerts = fd.getAll("keep_certificates").map(String);
    const payload = {
      full_name,
      years_experience: int(fd, "years_experience"),
      specialties: (text(fd, "specialties") ?? "").split(",").map((s) => s.trim()).filter(Boolean),
      quote: text(fd, "quote"),
      story_html: text(fd, "story_html"),
      is_published: bool(fd, "is_published"),
      sort_order: int(fd, "sort_order") ?? 0,
      ...(avatar && { avatar_path: avatar }),
    };
    if (id) {
      const { data: old } = await supabase.from("therapists").select("avatar_path, certificate_paths").eq("id", id).single();
      const { error } = await supabase.from("therapists").update({ ...payload, certificate_paths: [...keepCerts, ...certs] }).eq("id", id);
      if (error) throw new Error(error.message);
      const removed = (old?.certificate_paths ?? []).filter((p: string) => !keepCerts.includes(p));
      await removeImages(supabase, [avatar && old?.avatar_path, ...removed]);
      await logActivity(supabase, user.id, "update", "therapists", `Đã cập nhật KTV ${full_name}`, id);
    } else {
      const { data, error } = await supabase.from("therapists").insert({ ...payload, certificate_paths: certs }).select("id").single();
      if (error) throw new Error(error.message);
      savedId = data.id;
      await logActivity(supabase, user.id, "create", "therapists", `Đã thêm KTV ${full_name}`, data.id);
    }
    updateTag(TAGS.therapists);
  } catch (e) {
    return fail(errorMessage(e));
  }
  if (!id) redirect(`/admin/ktv/${savedId}?da_luu=1`);
  return { ok: true, message: "Đã lưu thay đổi. Website đã cập nhật." };
}

export async function deleteTherapist(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = text(fd, "id");
  if (!id) return;
  const { data } = await supabase.from("therapists").select("full_name, avatar_path, certificate_paths").eq("id", id).single();
  await supabase.from("therapists").delete().eq("id", id);
  await removeImages(supabase, [data?.avatar_path, ...(data?.certificate_paths ?? [])]);
  await logActivity(supabase, user.id, "delete", "therapists", `Đã xóa KTV ${data?.full_name ?? ""}`, id);
  updateTag(TAGS.therapists);
  redirect("/admin/ktv");
}
