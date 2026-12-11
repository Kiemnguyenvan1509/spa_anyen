import type { Metadata } from "next";
import { PriceListViewer } from "@/components/site/price-list-viewer";
import { Container, CtaBand, Icon, PageHeader, ZaloButton } from "@/components/site/ui";
import { getPriceLists, getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Bảng giá",
  description: "Bảng giá dịch vụ massage, đá nóng, giác hơi, cạo gió tại Massage Khiếm Thị An Yên – niêm yết rõ ràng, không phát sinh chi phí.",
};

export default async function PricePage() {
  const [s, lists] = await Promise.all([getSettings(), getPriceLists()]);
  return (
    <>
      <PageHeader title="Bảng giá dịch vụ" subtitle="Giá niêm yết rõ ràng – không phát sinh chi phí" crumbs={[{ label: "Bảng giá" }]} />
      <section className="py-section lg:py-section-lg">
        <Container>
          {lists.length > 0 ? (
            <PriceListViewer lists={lists} />
          ) : (
            <div className="max-w-[640px] mx-auto rounded-xl border-2 border-dashed border-light-outline bg-light-surface-container-low p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-primary-container text-light-primary">
                <Icon name="receipt_long" className="text-[34px]" />
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">Bảng giá đang được cập nhật</h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Bạn vui lòng nhắn Zalo để được báo giá chi tiết theo liệu trình và thời lượng mong muốn.
              </p>
              <ZaloButton phone={s.zalo_phone} label="Nhận báo giá qua Zalo" />
            </div>
          )}
        </Container>
      </section>
      <CtaBand phone={s.zalo_phone} title="Cần tư vấn liệu trình phù hợp?" subtitle="Nhắn Zalo cho chúng tôi để được tư vấn miễn phí" />
    </>
  );
}
