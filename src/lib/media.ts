import { MEDIA_BASE_URL } from "@/lib/env";

export const MEDIA_BUCKET = "massage-anyen-media";

/** Đổi đường dẫn trong Storage (vd. "services/abc.webp") thành URL công khai. */
export function mediaUrl(path: string | null | undefined, fallback?: string): string | undefined {
  if (!path) return fallback;
  // URL đầy đủ hoặc file tĩnh trong /public
  if (/^https?:\/\//.test(path) || path.startsWith("/")) return path;
  return `${MEDIA_BASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/${path}`;
}
