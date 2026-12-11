/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PageTitle } from "@/components/admin/page-title";
import { Icon, cx } from "@/components/site/ui";
import { requireStaff } from "@/lib/auth";
import { mediaUrl } from "@/lib/media";
import type { Therapist } from "@/lib/types";

export default async function AdminTherapistsPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("therapists").select("*").order("sort_order");
  const list = (data ?? []) as Therapist[];
  return (
    <>
      <PageTitle
        title="Đội ngũ KTV"
        description="Thông tin kỹ thuật viên hiển thị ở trang chủ và trang Đội ngũ KTV."
        action={
          <Link href="/admin/ktv/moi" className="inline-flex items-center gap-2 min-h-[48px] px-gutter-lg rounded-full bg-light-primary hover:bg-sage-deep text-light-on-primary font-label text-label-lg">
            <Icon name="person_add" /> Thêm KTV
          </Link>
        }
      />
      {list.length === 0 && <p className="p-gutter-lg rounded-xl border border-dashed border-light-outline font-body text-body-md text-light-on-surface-variant">Chưa có kỹ thuật viên nào.</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
        {list.map((t) => (
          <Link key={t.id} href={`/admin/ktv/${t.id}`} className="group bg-white border border-light-outline-variant rounded-xl overflow-hidden hover:border-light-primary">
            <div className="aspect-square bg-light-surface-container">
              {t.avatar_path && <img src={mediaUrl(t.avatar_path)} alt="" className="w-full h-full object-cover" />}
            </div>
            <div className="p-gutter-md flex flex-col gap-1">
              <span className="font-title text-title-md">{t.full_name}</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">{t.years_experience ?? "?"} năm kinh nghiệm</span>
              <span className={cx("self-start mt-1 px-2.5 py-0.5 rounded-full font-label text-label-sm", t.is_published ? "bg-sage-tint text-sage-deep" : "bg-light-surface-container-high text-light-on-surface-variant")}>
                {t.is_published ? "Đang hiển thị" : "Đang ẩn"}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
