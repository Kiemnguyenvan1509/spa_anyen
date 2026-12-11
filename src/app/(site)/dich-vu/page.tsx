import type { Metadata } from "next";
import { ServiceList } from "@/components/site/service-list";
import { Container, CtaBand, Icon, PageHeader } from "@/components/site/ui";
import { getServiceCategories, getServices, getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Dịch vụ",
  description: "Massage body, cổ vai gáy, massage chân, đá nóng trị liệu, giác hơi, cạo gió thảo dược tại Massage Khiếm Thị An Yên, Phú Nhuận.",
};

export default async function ServicesPage() {
  const [s, services, categories] = await Promise.all([getSettings(), getServices(), getServiceCategories()]);
  return (
    <>
      <PageHeader title="Dịch vụ tại An Yên" subtitle="Liệu trình chăm sóc sức khỏe bằng đôi tay tận tâm" crumbs={[{ label: "Dịch vụ" }]} />
      <section className="py-section">
        <Container>
          <ServiceList services={services} categories={categories} zaloPhone={s.zalo_phone} />
          <div className="mt-gutter-xl flex items-start gap-gutter-sm p-gutter-lg rounded-lg bg-light-secondary-container border border-light-outline-variant">
            <Icon name="info" className="text-[24px] text-terracotta-deep" />
            <p className="font-body text-body-md text-light-on-secondary-container">
              <strong>Lưu ý:</strong> Không phục vụ dịch vụ không lành mạnh. Vui lòng báo KTV nếu bạn có bệnh lý, đang mang thai hoặc mới phẫu thuật.
            </p>
          </div>
        </Container>
      </section>
      <CtaBand phone={s.zalo_phone} />
    </>
  );
}
