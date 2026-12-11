import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/admin/form";
import { PageTitle } from "@/components/admin/page-title";
import { Icon } from "@/components/site/ui";
import { deleteService } from "@/lib/actions/services";
import { requireStaff } from "@/lib/auth";
import { mediaUrl } from "@/lib/media";
import type { Category, Service } from "@/lib/types";
import { ServiceForm } from "./service-form";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ da_luu?: string }> };

export default async function EditServicePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { da_luu } = await searchParams;
  const { supabase } = await requireStaff();
  const isNew = id === "moi";
  const [{ data: categories }, { data: service }] = await Promise.all([
    supabase.from("service_categories").select("*").order("sort_order"),
    isNew ? Promise.resolve({ data: null }) : supabase.from("services").select("*").eq("id", id).maybeSingle<Service>(),
  ]);
  if (!isNew && !service) notFound();

  return (
    <>
      <Link href="/admin/dich-vu" className="inline-flex items-center gap-1 mb-gutter-sm font-label text-label-md text-light-primary hover:underline">
        <Icon name="arrow_back" className="text-[18px]" /> Danh sách dịch vụ
      </Link>
      <PageTitle
        title={isNew ? "Thêm dịch vụ" : `Sửa: ${service!.name}`}
        action={
          !isNew && (
            <div className="flex gap-gutter-sm">
              <Link href={`/dich-vu/${service!.slug}`} target="_blank" className="inline-flex items-center gap-1.5 min-h-[48px] px-gutter-md rounded-full border border-light-outline-variant font-label text-label-md">
                <Icon name="open_in_new" className="text-[18px]" /> Xem trên web
              </Link>
              <form action={deleteService}>
                <input type="hidden" name="id" value={service!.id} />
                <ConfirmButton
                  message={`Xóa dịch vụ "${service!.name}"? Hành động này không thể hoàn tác.`}
                  className="inline-flex items-center gap-1.5 min-h-[48px] px-gutter-md rounded-full border border-[#8C1D18] text-[#8C1D18] hover:bg-[#FDECEA] font-label text-label-md"
                >
                  <Icon name="delete" className="text-[18px]" /> Xóa
                </ConfirmButton>
              </form>
            </div>
          )
        }
      />
      <ServiceForm service={service} categories={(categories ?? []) as Category[]} thumbUrl={mediaUrl(service?.thumbnail_path)} saved={da_luu === "1"} />
    </>
  );
}
