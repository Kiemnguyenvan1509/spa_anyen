import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export type Profile = { id: string; full_name: string | null; role: "admin" | "editor" };

/** Dùng trong trang/server action CMS: bắt buộc đã đăng nhập và có profile. */
export async function requireStaff() {
  if (!isSupabaseConfigured) redirect("/admin/dang-nhap");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/dang-nhap");
  const { data: profile } = await supabase.from("profiles").select("id, full_name, role").eq("id", user.id).maybeSingle<Profile>();
  if (!profile) redirect("/admin/dang-nhap?loi=khong-co-quyen");
  return { supabase, user, profile };
}
