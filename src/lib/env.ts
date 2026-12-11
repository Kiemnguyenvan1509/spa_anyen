export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
/** Schema riêng của website trên Supabase dùng chung. */
export const SUPABASE_SCHEMA = process.env.NEXT_PUBLIC_SUPABASE_SCHEMA ?? "massage_anyen";
/** Nơi trình duyệt tải ảnh Storage. Production: chính tên miền website (Nginx proxy /storage/v1/object/public). */
export const MEDIA_BASE_URL = process.env.NEXT_PUBLIC_MEDIA_URL || SUPABASE_URL;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Chưa cấu hình Supabase → website chạy bằng dữ liệu mẫu, CMS bị khoá. */
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
