"use server";

import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { fail, text, type ActionState } from "./common";

export async function signIn(_: ActionState, fd: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return fail("Chưa cấu hình Supabase (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY).");
  const email = text(fd, "email");
  const password = text(fd, "password");
  if (!email || !password) return fail("Vui lòng nhập email và mật khẩu.");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return fail("Email hoặc mật khẩu không đúng.");
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/dang-nhap");
}

export async function changePassword(_: ActionState, fd: FormData): Promise<ActionState> {
  const password = text(fd, "password");
  const confirm = text(fd, "confirm");
  if (!password || password.length < 8) return fail("Mật khẩu mới cần ít nhất 8 ký tự.");
  if (password !== confirm) return fail("Hai mật khẩu chưa khớp nhau.");
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  return error ? fail(error.message) : { ok: true, message: "Đã đổi mật khẩu." };
}
