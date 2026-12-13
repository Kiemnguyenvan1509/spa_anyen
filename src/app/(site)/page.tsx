/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PostCard, ServiceCard, TestimonialCard, TherapistCard } from "@/components/site/cards";
import { ScrollRow } from "@/components/site/scroll-row";
import { ContactBlock } from "@/components/site/contact-block";
import { ButtonLink, Container, CtaBand, Icon, SectionHeading, ZaloButton } from "@/components/site/ui";
import { formatPhone } from "@/lib/contact";
import { mediaUrl } from "@/lib/media";
import { PLACEHOLDER } from "@/lib/placeholders";
import { getGalleryVideos, getPosts, getPriceLists, getServices, getSettings, getTestimonials, getTherapists } from "@/lib/queries";

const REASONS = [
  { icon: "front_hand", title: "Đôi tay nhạy bén", text: "Xúc giác tinh tế, bấm đúng huyệt đạo, cảm nhận rõ vùng cơ căng cứng." },
  { icon: "verified_user", title: "Kỹ thuật viên được đào tạo", text: "Đào tạo bài bản về giải phẫu cơ thể, giàu kinh nghiệm và luôn tận tâm." },
  { icon: "nest_eco_leaf", title: "Không gian yên tĩnh", text: "Phòng trị liệu sạch sẽ, riêng tư, ánh sáng dịu nhẹ giúp bạn dễ ngủ sâu." },
  { icon: "payments", title: "Giá cả rõ ràng", text: "Niêm yết công khai từng liệu trình, hoàn toàn không phát sinh chi phí ẩn." },
];

export default async function HomePage() {
  const [s, services, priceLists, therapists, testimonials, videos, posts] = await Promise.all([
    getSettings(),
    getServices(),
    getPriceLists(),
    getTherapists(),
    getTestimonials(),
    getGalleryVideos(),
    getPosts(),
  ]);
  const featured = services.filter((sv) => sv.is_featured).slice(0, 6);
  const firstPriceList = priceLists[0];
  const steps = [
    { title: "Nhắn Zalo đặt lịch", text: `Chọn khung giờ phù hợp và nhắn trực tiếp qua Zalo ${formatPhone(s.zalo_phone)}.` },
    { title: "Đến spa, tư vấn tình trạng", text: "Trao đổi vùng cơ đau mỏi và mức lực tay mong muốn cùng lễ tân." },
    { title: "Thư giãn cùng KTV", text: "Trải nghiệm trị liệu trong phòng riêng yên tĩnh, điều chỉnh lực linh hoạt." },
    { title: "Thưởng trà, nghỉ ngơi", text: "Uống trà thảo mộc ấm, thư giãn nhẹ nhàng trước khi ra về." },
  ];

  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-light-surface-container">
        <Container className="py-gutter-xl lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs self-start px-3.5 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
                <Icon name="spa" className="text-[18px]" />
                <span>{s.spa_name} – Phú Nhuận</span>
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">{s.hero_title}</h1>
              {s.hero_subtitle && <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">{s.hero_subtitle}</p>}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
                <ZaloButton phone={s.zalo_phone} label={s.hero_primary_cta ?? "Đặt lịch qua Zalo"} className="min-h-[52px] px-gutter-xl" />
                <ButtonLink href="/bang-gia" variant="outline" className="min-h-[52px] px-gutter-xl">
                  <span className="inline-flex items-center gap-gutter-sm">
                    <Icon name="receipt_long" className="text-[20px]" />
                    {s.hero_secondary_cta ?? "Xem bảng giá"}
                  </span>
                </ButtonLink>
              </div>
              {s.hero_trust_line && (
                <p className="flex flex-wrap items-center gap-2 pt-gutter-xs text-light-on-surface-variant font-label text-label-md">
                  <Icon name="star" filled className="text-[18px] text-terracotta-deep" />
                  <span>{s.hero_trust_line}</span>
                </p>
              )}
            </div>
            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-low">
                <img
                  src={mediaUrl(s.hero_image_path, PLACEHOLDER.hero)}
                  alt="Kỹ thuật viên An Yên đang thực hiện trị liệu vai gáy nhẹ nhàng trong không gian yên tĩnh"
                  className="w-full aspect-[4/3] lg:aspect-[16/11] object-cover"
                  fetchPriority="high"
                />
                {s.slogan && (
                  <div className="bg-light-surface-container-low/95 px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center gap-gutter-sm">
                    <Icon name="volunteer_activism" className="text-[22px] text-light-primary" />
                    <span className="font-body text-body-sm text-light-on-surface">{s.slogan}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. VÌ SAO CHỌN AN YÊN */}
      <section className="py-section lg:py-section-lg">
        <Container>
          <SectionHeading
            title="Vì sao chọn An Yên?"
            subtitle="Mỗi buổi trị liệu là sự kết hợp giữa chuyên môn vững vàng, không gian sạch sẽ và sự minh bạch ngay từ đầu."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {REASONS.map((r) => (
              <article key={r.title} className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm h-full">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                  <Icon name={r.icon} className="text-[26px]" />
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">{r.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{r.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. DỊCH VỤ NỔI BẬT */}
      <section className="bg-light-surface-container py-section lg:py-section-lg">
        <Container>
          <SectionHeading
            title="Dịch vụ nổi bật"
            subtitle="Lựa chọn liệu trình phù hợp với vùng cơ đang mỏi mệt hoặc nhu cầu thư giãn của bạn."
            action={<ZaloButton phone={s.zalo_phone} label="Tư vấn chọn liệu trình qua Zalo" size="sm" />}
          />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {featured.map((sv) => (
              <ServiceCard key={sv.id} service={sv} />
            ))}
          </div>
          <div className="mt-gutter-xl flex justify-center">
            <ButtonLink href="/dich-vu" variant="outline" icon="arrow_forward">
              Xem tất cả dịch vụ
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* 4. BẢNG GIÁ TEASER */}
      <section className="py-section lg:py-section-lg">
        <Container>
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg lg:p-gutter-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                <Icon name="fact_check" className="text-[16px]" />
                <span>Niêm yết minh bạch</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">Bảng giá dịch vụ rõ ràng</h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                An Yên luôn công khai mức giá theo từng thời lượng để bạn an tâm lựa chọn trước khi đến spa, không thu thêm phụ phí.
              </p>
              <div className="pt-gutter-xs">
                <ButtonLink href="/bang-gia" icon="arrow_forward">
                  Xem bảng giá đầy đủ
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-7">
              {firstPriceList ? (
                <Link href="/bang-gia" className="block rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface shadow-sm">
                  <img src={mediaUrl(firstPriceList.image_path)} alt={firstPriceList.title} className="w-full max-h-[480px] object-contain" loading="lazy" />
                </Link>
              ) : (
                <div className="rounded-lg border-2 border-dashed border-light-outline bg-light-surface p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-sm min-h-[260px]">
                  <Icon name="image" className="text-[40px] text-light-primary" />
                  <p className="font-title text-title-md text-light-on-surface">Bảng giá đang được cập nhật</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant max-w-sm">Nhắn Zalo để được báo giá nhanh theo liệu trình bạn quan tâm.</p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. SỨ MỆNH */}
      <section className="bg-light-surface-container py-section lg:py-section-lg">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-low">
              <img src={mediaUrl(s.mission_image_path, PLACEHOLDER.mission)} alt="Kỹ thuật viên tại Massage Khiếm Thị An Yên" className="w-full aspect-[4/3] object-cover" loading="lazy" />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">Sứ mệnh của chúng tôi</h2>
            {s.mission_text && <p className="font-body text-body-lg text-light-on-surface text-pretty">{s.mission_text}</p>}
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Chúng tôi tin rằng giá trị của một buổi trị liệu nằm ở tay nghề chân chính, sự lắng nghe và lòng tôn trọng lẫn nhau.
            </p>
            {s.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-gutter-sm sm:gap-gutter-md pt-gutter-sm">
                {s.stats.map((st) => (
                  <div key={st.label} className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-sm sm:p-gutter-md">
                    <p className="font-headline text-title-lg sm:text-headline-md text-light-primary tabular-nums">{st.value}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">{st.label}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="pt-gutter-xs">
              <ButtonLink href="/doi-ngu-ktv" variant="outline" icon="arrow_forward">
                Tìm hiểu thêm
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. ĐỘI NGŨ KTV */}
      {therapists.length > 0 && (
        <section className="py-section lg:py-section-lg">
          <Container>
            <SectionHeading
              title="Đội ngũ kỹ thuật viên"
              subtitle="Những người thợ lành nghề, lắng nghe cơ thể bạn qua từng nhịp chạm."
              action={
                <ButtonLink href="/doi-ngu-ktv" variant="outline">
                  Xem tất cả KTV
                </ButtonLink>
              }
            />
            {/* Hiện tất cả KTV: máy tính 4 người / màn hình, mũi tên hoặc kéo ngang để xem tiếp */}
            <ScrollRow label="kỹ thuật viên">
              {therapists.map((t) => (
                <TherapistCard key={t.id} therapist={t} />
              ))}
            </ScrollRow>
          </Container>
        </section>
      )}

      {/* 7. QUY TRÌNH */}
      <section className="bg-light-surface-container py-section lg:py-section-lg">
        <Container>
          <SectionHeading title="Quy trình trải nghiệm tại An Yên" subtitle="Đặt lịch nhanh gọn qua Zalo, không cần điền biểu mẫu phức tạp." />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {steps.map((st, i) => (
              <li key={st.title} className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-label text-label-lg tabular-nums ${
                    i === 0 ? "bg-zalo-blue text-light-on-primary" : "bg-light-primary-container text-light-primary"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">{st.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{st.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 8. ĐÁNH GIÁ */}
      {testimonials.length > 0 && (
        <section className="py-section lg:py-section-lg">
          <Container>
            <SectionHeading title="Khách hàng nói gì" subtitle="Cảm nhận thực tế từ những vị khách thường xuyên ghé An Yên tại Phú Nhuận." />
            {/* Hiện TẤT CẢ đánh giá: 3 thẻ/hàng trên máy tính, nhiều hơn thì vuốt/cuộn ngang */}
            <div className="flex gap-gutter-md lg:gap-gutter-lg overflow-x-auto pb-gutter-sm snap-x snap-mandatory">
              {testimonials.map((t) => (
                <div key={t.id} className="shrink-0 snap-start w-[85%] sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-48px)/3)]">
                  <TestimonialCard testimonial={t} />
                </div>
              ))}
            </div>
            {testimonials.length > 3 && (
              <p className="mt-gutter-sm font-label text-label-sm text-light-on-surface-variant">Kéo ngang để xem thêm {testimonials.length - 3} đánh giá.</p>
            )}
          </Container>
        </section>
      )}

      {/* 9. VIDEO & KHOẢNH KHẮC */}
      {videos.length > 0 && (
        <section className="bg-light-surface-container py-section lg:py-section-lg">
          <Container>
            <SectionHeading
              title="Video & khoảnh khắc"
              subtitle="Một góc không gian tĩnh lặng và nhịp làm việc hằng ngày tại An Yên."
              action={
                <ButtonLink href="/thu-vien" variant="outline">
                  Xem thư viện
                </ButtonLink>
              }
            />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg">
              {videos.slice(0, 4).map((v) => (
                <a
                  key={v.id}
                  href={v.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low aspect-[9/14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  {v.thumbnail_path && <img src={mediaUrl(v.thumbnail_path)} alt="" className="w-full h-full object-cover" loading="lazy" />}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    <span className="m-gutter-md inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-low/90 text-light-primary shadow-md">
                      <Icon name="play_arrow" filled className="text-[26px]" />
                    </span>
                    <div className="bg-forest-green/90 px-gutter-md py-3">
                      <span className="font-label text-label-md text-light-on-primary">{v.title ?? "Xem video"}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 10. KIẾN THỨC SỨC KHỎE */}
      {posts.length > 0 && (
        <section className="py-section lg:py-section-lg">
          <Container>
            <SectionHeading
              title="Kiến thức sức khỏe"
              subtitle="Chia sẻ ngắn gọn giúp bạn chăm sóc cơ thể tốt hơn mỗi ngày."
              action={
                <ButtonLink href="/blog" variant="outline">
                  Xem tất cả bài viết
                </ButtonLink>
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
              {posts.slice(0, 3).map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 11. CTA */}
      <CtaBand phone={s.zalo_phone} />

      {/* 12. LIÊN HỆ */}
      <ContactBlock settings={s} />
    </>
  );
}
