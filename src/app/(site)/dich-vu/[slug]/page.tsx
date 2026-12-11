/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceCard } from "@/components/site/cards";
import { CallButton, Container, CtaBand, Icon, ZaloButton } from "@/components/site/ui";
import { mediaUrl } from "@/lib/media";
import { getServiceBySlug, getServices, getSettings } from "@/lib/queries";
import { sanitize } from "@/lib/sanitize";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getServiceBySlug((await params).slug);
  if (!service) return {};
  return {
    title: service.seo_title ?? service.name,
    description: service.seo_description ?? service.short_description ?? undefined,
    openGraph: { images: service.thumbnail_path ? [mediaUrl(service.thumbnail_path)!] : undefined },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-gutter-md">
      <h2 className="font-headline text-headline-md text-light-on-surface">{title}</h2>
      {children}
    </section>
  );
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const [s, service, all] = await Promise.all([getSettings(), getServiceBySlug(slug), getServices()]);
  if (!service) notFound();
  const others = all.filter((x) => x.id !== service.id).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="bg-light-surface-container border-b border-light-outline-variant">
        <Container className="py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-label text-label-md text-light-on-surface-variant">
              <Link href="/" className="hover:text-light-primary">Trang chủ</Link>
              <span aria-hidden="true">/</span>
              <Link href="/dich-vu" className="hover:text-light-primary">Dịch vụ</Link>
              <span aria-hidden="true">/</span>
              <span className="text-light-primary" aria-current="page">{service.name}</span>
            </nav>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">{service.name}</h1>
            {service.short_description && (
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{service.short_description}</p>
            )}
            <div className="flex flex-col sm:flex-row gap-gutter-md pt-gutter-xs">
              <ZaloButton phone={s.zalo_phone} className="min-h-[52px] px-gutter-xl" />
              <CallButton phone={s.phone} className="min-h-[52px]" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-low">
              {service.thumbnail_path && (
                <img src={mediaUrl(service.thumbnail_path)} alt={service.name} className="w-full aspect-[4/3] object-cover" fetchPriority="high" />
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* NỘI DUNG */}
      <section className="py-section lg:py-section-lg">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-section">
            {service.benefits.length > 0 && (
              <Block title="Công dụng của liệu trình">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant">
                      <Icon name="check_circle" className="text-[22px] text-light-primary mt-0.5" filled />
                      <span className="font-body text-body-md text-light-on-surface">{b}</span>
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {service.content_html && (
              <div className="prose-anyen font-body text-body-md text-light-on-surface" dangerouslySetInnerHTML={{ __html: sanitize(service.content_html) }} />
            )}

            {service.suitable_for.length > 0 && (
              <Block title="Phù hợp với ai?">
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  {service.suitable_for.map((x) => (
                    <li key={x} className="p-gutter-md rounded-lg bg-light-primary-container text-light-on-primary-container font-body text-body-md">
                      {x}
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {service.process.length > 0 && (
              <Block title="Quy trình liệu trình">
                <ol className="flex flex-col gap-gutter-md">
                  {service.process.map((step, i) => (
                    <li key={step.title} className="flex gap-gutter-md">
                      <span className="flex-none inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums">
                        {i + 1}
                      </span>
                      <div className="flex flex-col gap-1 pt-1.5">
                        <h3 className="font-title text-title-md text-light-on-surface">{step.title}</h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Block>
            )}

            {service.faqs.length > 0 && (
              <Block title="Câu hỏi thường gặp">
                <div className="flex flex-col gap-gutter-sm">
                  {service.faqs.map((f) => (
                    <details key={f.question} className="group rounded-lg bg-light-surface-container-low border border-light-outline-variant">
                      <summary className="flex items-center justify-between gap-gutter-md min-h-[56px] px-gutter-lg py-3 cursor-pointer list-none font-title text-title-md text-light-on-surface">
                        {f.question}
                        <Icon name="expand_more" className="text-[24px] text-light-primary transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="px-gutter-lg pb-gutter-md font-body text-body-md text-light-on-surface-variant">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </Block>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface">Thời lượng gợi ý</h2>
              <ul className="flex flex-col gap-gutter-sm">
                {service.durations.map((d) => (
                  <li key={d} className="flex items-center gap-gutter-sm p-3 rounded-md bg-light-surface-container font-label text-label-lg tabular-nums">
                    <Icon name="schedule" className="text-[20px] text-light-primary" />
                    {d} phút
                  </li>
                ))}
              </ul>
              <Link href="/bang-gia" className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline">
                Xem giá trong bảng giá <Icon name="arrow_forward" className="text-[18px]" />
              </Link>
              <ZaloButton phone={s.zalo_phone} className="w-full" />
            </div>
            {service.contraindications && (
              <div className="rounded-xl p-gutter-lg bg-light-secondary-container border border-light-outline-variant flex flex-col gap-gutter-sm">
                <h2 className="inline-flex items-center gap-2 font-title text-title-md text-light-on-secondary-container">
                  <Icon name="warning" className="text-[22px] text-terracotta-deep" />
                  Lưu ý / Chống chỉ định
                </h2>
                <p className="font-body text-body-sm text-light-on-secondary-container">{service.contraindications}</p>
              </div>
            )}
          </aside>
        </Container>
      </section>

      {others.length > 0 && (
        <section className="bg-light-surface-container py-section lg:py-section-lg">
          <Container>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-gutter-xl">Dịch vụ khác tại An Yên</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
              {others.map((o) => (
                <ServiceCard key={o.id} service={o} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <CtaBand phone={s.zalo_phone} />
    </>
  );
}
