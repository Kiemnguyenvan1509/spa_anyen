import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/admin/form";
import { PageTitle } from "@/components/admin/page-title";
import { Icon } from "@/components/site/ui";
import { deleteTherapist } from "@/lib/actions/therapists";
import { requireStaff } from "@/lib/auth";
import { mediaUrl } from "@/lib/media";
import type { Therapist } from "@/lib/types";
import { TherapistForm } from "./therapist-form";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ da_luu?: string }> };

export default async function EditTherapistPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { da_luu } = await searchParams;
  const { supabase } = await requireStaff();
  const isNew = id === "moi";
  const t = isNew ? null : (await supabase.from("therapists").select("*").eq("id", id).maybeSingle<Therapist>()).data;
  if (!isNew && !t) notFound();
  return (
    <>
      <Link href="/admin/ktv" className="inline-flex items-center gap-1 mb-gutter-sm font-label text-label-md text-light-primary hover:underline">
        <Icon name="arrow_back" className="text-[18px]" /> Danh sách KTV
      </Link>
      <PageTitle
        title={isNew ? "Thêm kỹ thuật viên" : `Sửa: ${t!.full_name}`}
        action={
          t && (
            <form action={deleteTherapist}>
              <input type="hidden" name="id" value={t.id} />
              <ConfirmButton message={`Xóa KTV "${t.full_name}"? Không thể hoàn tác.`} className="inline-flex items-center gap-1.5 min-h-[48px] px-gutter-md rounded-full border border-[#8C1D18] text-[#8C1D18] hover:bg-[#FDECEA] font-label text-label-md">
                <Icon name="delete" className="text-[18px]" /> Xóa
              </ConfirmButton>
            </form>
          )
        }
      />
      <TherapistForm
        t={t}
        avatarUrl={mediaUrl(t?.avatar_path)}
        certs={(t?.certificate_paths ?? []).map((p) => ({ path: p, url: mediaUrl(p)! }))}
        saved={da_luu === "1"}
      />
    </>
  );
}
