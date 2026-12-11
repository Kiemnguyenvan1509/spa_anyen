import { ConfirmButton, Card } from "@/components/admin/form";
import { PageTitle } from "@/components/admin/page-title";
import { Icon } from "@/components/site/ui";
import { deletePriceList } from "@/lib/actions/price-lists";
import { requireStaff } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import type { PriceList } from "@/lib/types";
import { EditPriceListForm, NewPriceListForm } from "./price-forms";

export default async function AdminPricePage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("price_lists").select("*").order("sort_order");
  const lists = (data ?? []) as PriceList[];

  return (
    <>
      <PageTitle title="Bảng giá" description="Tải lên ảnh bảng giá do spa thiết kế. Có thể có nhiều ảnh (Massage, Combo, Ưu đãi…)." />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg items-start">
        <Card title="Thêm bảng giá mới">
          <NewPriceListForm />
        </Card>
        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {lists.length === 0 && (
            <p className="md:col-span-2 p-gutter-lg rounded-xl border border-dashed border-light-outline font-body text-body-md text-light-on-surface-variant">
              Chưa có ảnh bảng giá. Website đang hiện “Bảng giá đang được cập nhật”.
            </p>
          )}
          {lists.map((l) => (
            <Card key={l.id}>
              <EditPriceListForm list={l} imageUrl={mediaUrl(l.image_path)} />
              <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant">Cập nhật: {formatDate(l.updated_at)}</span>
                <form action={deletePriceList}>
                  <input type="hidden" name="id" value={l.id} />
                  <ConfirmButton message={`Xóa bảng giá "${l.title}"?`} className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-full text-[#8C1D18] hover:bg-[#FDECEA] font-label text-label-md">
                    <Icon name="delete" className="text-[18px]" /> Xóa
                  </ConfirmButton>
                </form>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
