import { Card, ConfirmButton } from "@/components/admin/form";
import { PageTitle } from "@/components/admin/page-title";
import { Icon } from "@/components/site/ui";
import { deleteTestimonial } from "@/lib/actions/testimonials";
import { requireStaff } from "@/lib/auth";
import type { Testimonial } from "@/lib/types";
import { TestimonialForm } from "./testimonial-form";

export default async function AdminTestimonialsPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("testimonials").select("*").order("sort_order");
  const list = (data ?? []) as Testimonial[];
  return (
    <>
      <PageTitle title="Đánh giá khách hàng" description="Chỉ đăng đánh giá thật của khách (có thể xin phép khách để trích lại từ Facebook/Google)." />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg items-start">
        <Card title="Thêm đánh giá">
          <TestimonialForm />
        </Card>
        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {list.length === 0 && <p className="md:col-span-2 p-gutter-lg rounded-xl border border-dashed border-light-outline font-body text-body-md text-light-on-surface-variant">Chưa có đánh giá. Mục “Khách hàng nói gì” trên trang chủ đang ẩn.</p>}
          {list.map((t) => (
            <Card key={t.id}>
              <TestimonialForm t={t} />
              <form action={deleteTestimonial} className="pt-gutter-sm border-t border-light-outline-variant flex justify-end">
                <input type="hidden" name="id" value={t.id} />
                <ConfirmButton message={`Xóa đánh giá của ${t.customer_name}?`} className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-full text-[#8C1D18] hover:bg-[#FDECEA] font-label text-label-md">
                  <Icon name="delete" className="text-[18px]" /> Xóa
                </ConfirmButton>
              </form>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
