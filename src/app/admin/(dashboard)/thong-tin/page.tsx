import { PageTitle } from "@/components/admin/page-title";
import { requireStaff } from "@/lib/auth";
import { demoSettings } from "@/lib/data/demo";
import { mediaUrl } from "@/lib/media";
import type { SiteSettings } from "@/lib/types";
import { SettingsForm } from "./settings-form";

export default async function SettingsPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle<SiteSettings>();
  const s = { ...demoSettings, ...(data ?? {}) };
  const real = (p: string | null) => (p?.startsWith("/") ? undefined : mediaUrl(p));
  return (
    <>
      <PageTitle title="Thông tin & Banner" description="Thông tin liên hệ, giờ mở cửa, banner trang chủ và SEO." />
      <SettingsForm s={s} heroUrl={real(s.hero_image_path)} missionUrl={real(s.mission_image_path)} />
    </>
  );
}
