/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { TherapistCard } from "@/components/site/cards";
import { ScrollRow } from "@/components/site/scroll-row";
import { Container, CtaBand, Icon, PageHeader, SectionHeading } from "@/components/site/ui";
import { mediaUrl } from "@/lib/media";
import { PLACEHOLDER } from "@/lib/placeholders";
import { getSettings, getTherapists } from "@/lib/queries";
import { sanitize } from "@/lib/sanitize";

export const metadata: Metadata = {
  title: "Đội ngũ kỹ thuật viên",
  description: "Đội ngũ kỹ thuật viên khiếm thị được đào tạo bài bản, tận tâm với từng khách hàng tại Massage Khiếm Thị An Yên.",
};

const VALUES = [
  { icon: "favorite", title: "Tận tâm", text: "Lắng nghe cơ thể và cảm nhận của từng khách hàng trong suốt buổi trị liệu." },
  { icon: "workspace_premium", title: "Chuyên nghiệp", text: "Kỹ thuật được đào tạo bài bản, quy trình rõ ràng, vệ sinh sạch sẽ." },
  { icon: "visibility", title: "Minh bạch", text: "Giá niêm yết công khai, tư vấn trung thực, không ép dịch vụ." },
];

export default async function TeamPage() {
  const [s, therapists] = await Promise.all([getSettings(), getTherapists()]);
  const certificates = therapists.flatMap((t) => t.certificate_paths.map((p) => ({ path: p, name: t.full_name })));

  return (
    <>
      <PageHeader
        title="Những đôi tay có “mắt”"
        subtitle="Đội ngũ kỹ thuật viên khiếm thị được đào tạo bài bản, tận tâm với từng khách hàng."
        crumbs={[{ label: "Đội ngũ KTV" }]}
      />

      <section className="py-section lg:py-section-lg">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">Câu chuyện An Yên</h2>
            {s.mission_text && <p className="font-body text-body-lg text-light-on-surface text-pretty">{s.mission_text}</p>}
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Với xúc giác nhạy bén đặc trưng, các kỹ thuật viên của An Yên dò đúng điểm căng cơ và điều chỉnh lực tay theo phản hồi của
              bạn. Mỗi buổi trị liệu là sự kết hợp giữa tay nghề, sự lắng nghe và lòng tôn trọng lẫn nhau.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-light-outline-variant shadow-sm">
            <img src={mediaUrl(s.mission_image_path, PLACEHOLDER.mission)} alt="Đội ngũ kỹ thuật viên An Yên" className="w-full aspect-[4/3] object-cover" />
          </div>
        </Container>
      </section>

      <section className="bg-light-surface-container py-section">
        <Container>
          <SectionHeading title="Giá trị của chúng tôi" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
            {VALUES.map((v) => (
              <article key={v.title} className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                  <Icon name={v.icon} className="text-[26px]" />
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">{v.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{v.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-section lg:py-section-lg">
        <Container>
          <SectionHeading title="Gặp gỡ kỹ thuật viên" subtitle="Bạn có thể chọn KTV nam hoặc nữ khi nhắn Zalo đặt lịch." />
          {therapists.length > 0 ? (
            <ScrollRow label="kỹ thuật viên">
              {/* Hiện TẤT CẢ KTV đang bật hiển thị: máy tính 4 người / màn hình, bấm mũi tên hoặc kéo ngang để xem tiếp */}
              {therapists.map((t) => (
                  <TherapistCard key={t.id} therapist={t} onSelect>
                    {t.story_html && (
                      <details className="rounded-md bg-light-surface-container border border-light-outline-variant px-gutter-sm">
                        <summary className="min-h-[44px] flex items-center cursor-pointer font-label text-label-md text-light-primary">
                          Đọc câu chuyện
                        </summary>
                        <div className="prose-anyen font-body text-body-sm pb-gutter-sm" dangerouslySetInnerHTML={{ __html: sanitize(t.story_html) }} />
                      </details>
                    )}
                  </TherapistCard>
              ))}
            </ScrollRow>
          ) : (
            <p className="font-body text-body-md text-light-on-surface-variant">Thông tin đội ngũ đang được cập nhật.</p>
          )}
        </Container>
      </section>

      {certificates.length > 0 && (
        <section className="bg-light-surface-container py-section">
          <Container>
            <SectionHeading title="Chứng nhận & đào tạo" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
              {certificates.map((c) => (
                <a key={c.path} href={mediaUrl(c.path)} target="_blank" rel="noopener noreferrer" className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                  <img src={mediaUrl(c.path)} alt={`Chứng nhận của ${c.name}`} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                </a>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand phone={s.zalo_phone} title="Hãy để đôi tay của chúng tôi chăm sóc bạn" />
    </>
  );
}
