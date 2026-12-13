"use server";

import { requireStaff } from "@/lib/auth";
import { TAGS } from "@/lib/queries";
import type { OpeningHour } from "@/lib/types";
import { refreshSite, uploadSession, errorMessage, fail, logActivity, ok, removeImages, text, type ActionState } from "./common";

export async function saveSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase, user } = await requireStaff();
  const up = uploadSession(supabase);
  try {
    const phone = text(fd, "phone");
    const zalo = text(fd, "zalo_phone");
    if (!phone || !zalo) return fail("Số điện thoại và số Zalo không được để trống.");

    const opening_hours: OpeningHour[] = [1, 2, 3, 4, 5, 6, 7].map((day) => ({
      day,
      open: text(fd, `open_${day}`) ?? "09:00",
      close: text(fd, `close_${day}`) ?? "22:00",
      closed: fd.get(`closed_${day}`) === "on",
    }));
    const stats = [0, 1, 2]
      .map((i) => ({ value: text(fd, `stat_value_${i}`) ?? "", label: text(fd, `stat_label_${i}`) ?? "" }))
      .filter((s) => s.value && s.label);

    const { data: current } = await supabase.from("site_settings").select("hero_image_path, og_image_path, mission_image_path").eq("id", 1).single();
    const hero = await up.image(fd.get("hero_image"), "site");
    const og = await up.image(fd.get("og_image"), "site");
    const mission = await up.image(fd.get("mission_image"), "site");

    const { error } = await supabase
      .from("site_settings")
      .update({
        spa_name: text(fd, "spa_name") ?? "Massage Khiếm Thị An Yên",
        slogan: text(fd, "slogan"),
        phone,
        zalo_phone: zalo,
        email: text(fd, "email"),
        facebook_url: text(fd, "facebook_url"),
        messenger_url: text(fd, "messenger_url"),
        address: text(fd, "address"),
        google_maps_url: text(fd, "google_maps_url"),
        map_embed_url: text(fd, "map_embed_url"),
        opening_hours,
        hero_title: text(fd, "hero_title"),
        hero_subtitle: text(fd, "hero_subtitle"),
        hero_primary_cta: text(fd, "hero_primary_cta"),
        hero_secondary_cta: text(fd, "hero_secondary_cta"),
        hero_trust_line: text(fd, "hero_trust_line"),
        mission_text: text(fd, "mission_text"),
        stats,
        seo_title: text(fd, "seo_title"),
        seo_description: text(fd, "seo_description"),
        ...(hero && { hero_image_path: hero }),
        ...(og && { og_image_path: og }),
        ...(mission && { mission_image_path: mission }),
      })
      .eq("id", 1);
    if (error) throw new Error(error.message);
    up.commit();

    await removeImages(supabase, [hero && current?.hero_image_path, og && current?.og_image_path, mission && current?.mission_image_path]);
    await logActivity(supabase, user.id, "update", "site_settings", "Đã cập nhật thông tin website");
    refreshSite(TAGS.settings);
    return ok("Đã lưu thay đổi. Website đã cập nhật.");
  } catch (e) {
    await up.rollback();
    return fail(errorMessage(e));
  }
}
