/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PageTitle } from "@/components/admin/page-title";
import { Icon, cx } from "@/components/site/ui";
import { toggleService } from "@/lib/actions/services";
import { requireStaff } from "@/lib/auth";
import { formatDurations } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import type { Service } from "@/lib/types";

export default async function AdminServicesPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("services").select("*, category:service_categories(name)").order("sort_order");
  const services = (data ?? []) as (Service & { category: { name: string } | null })[];

  return (
    <>
      <PageTitle
        title="Dịch vụ"
        description="Thêm, sửa, ẩn/hiện các dịch vụ trên website."
        action={
          <Link href="/admin/dich-vu/moi" className="inline-flex items-center gap-2 min-h-[48px] px-gutter-lg rounded-full bg-light-primary hover:bg-sage-deep text-light-on-primary font-label text-label-lg">
            <Icon name="add" /> Thêm dịch vụ
          </Link>
        }
      />
      <div className="bg-white border border-light-outline-variant rounded-xl overflow-hidden">
        {services.length === 0 && <p className="p-gutter-lg font-body text-body-md text-light-on-surface-variant">Chưa có dịch vụ nào.</p>}
        <ul className="divide-y divide-light-outline-variant">
          {services.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-gutter-md p-gutter-md">
              <div className="w-20 h-16 rounded-md overflow-hidden bg-light-surface-container shrink-0">
                {s.thumbnail_path && <img src={mediaUrl(s.thumbnail_path)} alt="" className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1 min-w-[200px]">
                <p className="font-title text-title-md">{s.name}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {s.category?.name ?? "Chưa phân loại"} · {formatDurations(s.durations)} {s.is_featured && "· ⭐ Nổi bật"}
                </p>
              </div>
              <form action={toggleService}>
                <input type="hidden" name="id" value={s.id} />
                <input type="hidden" name="value" value={String(!s.is_published)} />
                <button
                  type="submit"
                  className={cx(
                    "inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full font-label text-label-sm",
                    s.is_published ? "bg-sage-tint text-sage-deep" : "bg-light-surface-container-high text-light-on-surface-variant",
                  )}
                  title="Bấm để đổi trạng thái"
                >
                  <Icon name={s.is_published ? "visibility" : "visibility_off"} className="text-[18px]" />
                  {s.is_published ? "Đang hiển thị" : "Đang ẩn"}
                </button>
              </form>
              <Link href={`/admin/dich-vu/${s.id}`} className="inline-flex items-center gap-1.5 min-h-[48px] px-gutter-md rounded-full border border-light-primary text-light-primary hover:bg-light-primary-container font-label text-label-md">
                <Icon name="edit" className="text-[18px]" /> Sửa
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
