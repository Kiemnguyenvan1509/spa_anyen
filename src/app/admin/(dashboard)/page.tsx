import Link from "next/link";
import { PageTitle } from "@/components/admin/page-title";
import { Icon } from "@/components/site/ui";
import { requireStaff } from "@/lib/auth";

export default async function DashboardPage() {
  const { supabase, profile } = await requireStaff();
  const count = async (table: string) => (await supabase.from(table).select("*", { count: "exact", head: true })).count ?? 0;
  const [services, therapists, posts, images, logs] = await Promise.all([
    count("services"),
    count("therapists"),
    count("posts"),
    count("gallery_images"),
    supabase.from("activity_logs").select("id, summary, created_at").order("created_at", { ascending: false }).limit(8),
  ]);
  const stats = [
    { label: "Dịch vụ", value: services, icon: "spa", href: "/admin/dich-vu" },
    { label: "Kỹ thuật viên", value: therapists, icon: "groups", href: "/admin/ktv" },
    { label: "Bài viết", value: posts, icon: "article", href: "/admin/bai-viet" },
    { label: "Ảnh thư viện", value: images, icon: "photo_library", href: "/admin/thu-vien" },
  ];
  const quick = [
    { label: "Cập nhật bảng giá", icon: "sell", href: "/admin/bang-gia" },
    { label: "Thêm dịch vụ", icon: "add_circle", href: "/admin/dich-vu/moi" },
    { label: "Sửa giờ mở cửa", icon: "schedule", href: "/admin/thong-tin#gio-mo-cua" },
    { label: "Đổi banner trang chủ", icon: "view_carousel", href: "/admin/thong-tin#banner" },
  ];
  const time = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

  return (
    <>
      <PageTitle title={`Xin chào, ${profile.full_name ?? "bạn"} 👋`} description="Đây là tổng quan nội dung website An Yên." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md mb-gutter-xl">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="bg-white border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-2 hover:border-light-primary">
            <Icon name={s.icon} className="text-[28px] text-light-primary" />
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">{s.value}</span>
            <span className="font-label text-label-md text-light-on-surface-variant">{s.label}</span>
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <section className="bg-white border border-light-outline-variant rounded-xl p-gutter-lg">
          <h2 className="font-title text-title-lg mb-gutter-md">Thao tác nhanh</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            {quick.map((q) => (
              <Link key={q.label} href={q.href} className="flex items-center gap-3 min-h-[64px] px-gutter-md rounded-lg bg-light-primary-container text-light-on-primary-container hover:bg-sage-tint font-label text-label-lg">
                <Icon name={q.icon} className="text-[26px]" /> {q.label}
              </Link>
            ))}
          </div>
        </section>
        <section className="bg-white border border-light-outline-variant rounded-xl p-gutter-lg">
          <h2 className="font-title text-title-lg mb-gutter-md">Cập nhật gần đây</h2>
          {logs.data?.length ? (
            <ul className="flex flex-col divide-y divide-light-outline-variant">
              {logs.data.map((l) => (
                <li key={l.id} className="py-3 flex items-center justify-between gap-gutter-md">
                  <span className="font-body text-body-md">{l.summary}</span>
                  <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">{time.format(new Date(l.created_at))}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-body-md text-light-on-surface-variant">Chưa có thay đổi nào.</p>
          )}
        </section>
      </div>
    </>
  );
}
