import type { OpeningHour } from "@/lib/types";

export function formatDate(iso: string | null | undefined) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(
    new Date(iso),
  );
}

export const formatDurations = (durations: number[]) => (durations.length ? `${durations.join(" / ")} phút` : "");

const hhmm = (t: string) => t.replace(/^0/, "");

/** Tóm tắt giờ mở cửa: "9:00 – 22:00 (cả tuần)" nếu mọi ngày giống nhau. */
export function summarizeHours(hours: OpeningHour[]) {
  const open = hours.filter((h) => !h.closed);
  if (!open.length) return "Liên hệ để biết giờ mở cửa";
  const first = open[0];
  const same = open.every((h) => h.open === first.open && h.close === first.close);
  if (same && open.length === 7) return `${hhmm(first.open)} – ${hhmm(first.close)} (cả tuần)`;
  if (same) return `${hhmm(first.open)} – ${hhmm(first.close)}`;
  return "Xem chi tiết giờ mở cửa";
}

export const formatHour = hhmm;
