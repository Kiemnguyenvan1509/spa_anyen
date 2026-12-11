import "server-only";
import type { SupabaseClient as BaseClient } from "@supabase/supabase-js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SupabaseClient = BaseClient<any, any, any>;
import { MEDIA_BUCKET } from "@/lib/media";

export type ActionState = { ok: boolean; message: string } | null;

export const ok = (message: string): ActionState => ({ ok: true, message });
export const fail = (message: string): ActionState => ({ ok: false, message });

export const text = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" && v.trim() ? v.trim() : null;
};
export const bool = (fd: FormData, key: string) => fd.get(key) === "on";
export const int = (fd: FormData, key: string) => {
  const n = Number(fd.get(key));
  return Number.isFinite(n) && fd.get(key) !== "" ? Math.round(n) : null;
};
/** Mỗi dòng một mục. */
export const lines = (fd: FormData, key: string) =>
  (text(fd, key) ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
/** Mỗi dòng "Tiêu đề | Nội dung". */
export const pairs = (fd: FormData, key: string) =>
  lines(fd, key).map((l) => {
    const [a, ...rest] = l.split("|");
    return [a.trim(), rest.join("|").trim()] as const;
  });

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX = 5 * 1024 * 1024;

/** Upload ảnh từ form lên Storage, trả về đường dẫn; null nếu không chọn file. */
export async function uploadImage(supabase: SupabaseClient, file: FormDataEntryValue | null, folder: string) {
  if (!(file instanceof File) || file.size === 0) return null;
  if (!ALLOWED.includes(file.type)) throw new Error("Chỉ nhận ảnh JPG, PNG, WEBP.");
  if (file.size > MAX) throw new Error("Ảnh vượt quá 5MB, vui lòng chọn ảnh nhỏ hơn.");
  const ext = file.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (error) throw new Error(`Không tải được ảnh lên: ${error.message}`);
  return path;
}

export async function removeImages(supabase: SupabaseClient, paths: (string | null | undefined)[]) {
  const stored = paths.filter((p): p is string => !!p && !p.startsWith("/") && !/^https?:/.test(p));
  if (stored.length) await supabase.storage.from(MEDIA_BUCKET).remove(stored);
}

export async function logActivity(
  supabase: SupabaseClient,
  userId: string,
  action: "create" | "update" | "delete" | "publish",
  entity: string,
  summary: string,
  entityId?: string,
) {
  await supabase.from("activity_logs").insert({ user_id: userId, action, entity, entity_id: entityId ?? null, summary });
}

export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : "Đã có lỗi xảy ra, vui lòng thử lại.");
