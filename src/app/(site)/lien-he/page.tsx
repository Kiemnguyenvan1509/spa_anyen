import type { Metadata } from "next";
import { MapPanel } from "@/components/site/contact-block";
import { Container, Icon, PageHeader } from "@/components/site/ui";
import { DAY_NAMES, formatPhone, telLink, zaloLink } from "@/lib/contact";
import { formatHour } from "@/lib/format";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Liên hệ & Đặt lịch",
  description: "Đặt lịch massage khiếm thị An Yên qua Zalo 0399 260 637. Địa chỉ 111C Hoa Lan, phường Cầu Kiệu (Phú Nhuận cũ), TP.HCM.",
};

const FAQS = [
  { q: "Có cần đặt trước không?", a: "Bạn nên nhắn Zalo trước 30–60 phút để spa giữ phòng và sắp xếp KTV phù hợp, tránh phải chờ." },
  { q: "Spa có phục vụ khách nữ không?", a: "Có. An Yên phục vụ cả khách nam và nữ, bạn có thể chọn KTV nam hoặc nữ khi đặt lịch." },
  { q: "Thanh toán bằng hình thức nào?", a: "Bạn thanh toán tại quầy sau buổi trị liệu. Nhắn Zalo để được báo các hình thức thanh toán hiện có." },
];

export default async function ContactPage() {
  const s = await getSettings();
  const cards = [
    { icon: "chat", title: "Nhắn Zalo", text: formatPhone(s.zalo_phone), href: zaloLink(s.zalo_phone), cta: "Mở Zalo", cls: "bg-zalo-blue hover:bg-zalo-blue-hover text-light-on-primary", ext: true },
    { icon: "call", title: "Gọi điện", text: formatPhone(s.phone), href: telLink(s.phone), cta: "Gọi ngay", cls: "bg-light-primary hover:bg-sage-deep text-light-on-primary", ext: false },
    ...(s.messenger_url
      ? [{ icon: "forum", title: "Facebook Messenger", text: "Nhắn tin fanpage", href: s.messenger_url, cta: "Nhắn tin", cls: "border border-light-primary text-light-primary hover:bg-light-primary-container", ext: true }]
      : []),
  ];

  return (
    <>
      <PageHeader title="Liên hệ & Đặt lịch" subtitle="Nhắn Zalo hoặc gọi điện để giữ chỗ – An Yên luôn sẵn sàng phục vụ bạn." crumbs={[{ label: "Liên hệ" }]} />

      <section className="py-section">
        <Container className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
          {cards.map((c) => (
            <article key={c.title} className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col items-start gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-primary-container text-light-primary">
                <Icon name={c.icon} className="text-[30px]" />
              </span>
              <h2 className="font-title text-title-lg text-light-on-surface">{c.title}</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant tabular-nums">{c.text}</p>
              <a
                href={c.href}
                {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`mt-auto inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-gutter-lg rounded-full font-label text-label-lg transition-colors duration-state-change ${c.cls}`}
              >
                {c.cta}
              </a>
            </article>
          ))}
        </Container>
      </section>

      <section className="pb-section">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">Địa chỉ</h2>
              {s.address && <p className="font-body text-body-md text-light-on-surface">{s.address}</p>}
              {s.email && (
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Email: <a href={`mailto:${s.email}`} className="text-light-primary hover:underline break-all">{s.email}</a>
                </p>
              )}
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">Giờ mở cửa</h2>
              <table className="w-full font-body text-body-md">
                <caption className="sr-only">Giờ mở cửa theo ngày</caption>
                <tbody>
                  {s.opening_hours.map((h) => (
                    <tr key={h.day} className="border-b border-light-outline-variant last:border-0">
                      <th scope="row" className="py-2.5 text-left font-normal">
                        {DAY_NAMES[h.day]}
                      </th>
                      <td className="py-2.5 text-right tabular-nums">{h.closed ? "Nghỉ" : `${formatHour(h.open)} – ${formatHour(h.close)}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <MapPanel settings={s} className="lg:col-span-7" />
        </Container>
      </section>

      <section className="bg-light-surface-container py-section">
        <Container className="max-w-[860px]">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-gutter-lg">Câu hỏi thường gặp</h2>
          <div className="flex flex-col gap-gutter-sm">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-lg bg-light-surface-container-low border border-light-outline-variant">
                <summary className="flex items-center justify-between gap-gutter-md min-h-[56px] px-gutter-lg py-3 cursor-pointer list-none font-title text-title-md text-light-on-surface">
                  {f.q}
                  <Icon name="expand_more" className="text-[24px] text-light-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-gutter-lg pb-gutter-md font-body text-body-md text-light-on-surface-variant">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
