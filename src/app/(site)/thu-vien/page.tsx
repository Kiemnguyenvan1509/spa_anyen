import type { Metadata } from "next";
import { GalleryTabs } from "@/components/site/gallery-tabs";
import { Container, Icon, PageHeader } from "@/components/site/ui";
import { getGalleryImages, getGalleryVideos, getSettings } from "@/lib/queries";

export const metadata: Metadata = { title: "Thư viện hình ảnh & video", description: "Hình ảnh không gian và video tại Massage Khiếm Thị An Yên." };

export default async function GalleryPage() {
  const [s, images, videos] = await Promise.all([getSettings(), getGalleryImages(), getGalleryVideos()]);
  return (
    <>
      <PageHeader title="Thư viện hình ảnh & video" subtitle="Một góc không gian tĩnh lặng và nhịp làm việc hằng ngày tại An Yên." crumbs={[{ label: "Thư viện" }]} />
      <section className="py-section">
        <Container>
          <GalleryTabs images={images} videos={videos} />
        </Container>
      </section>
      {s.facebook_url && (
        <section className="pb-section">
          <Container>
            <div className="rounded-xl bg-sage-tint border border-light-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col md:flex-row items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <Icon name="thumb_up" className="text-[36px] text-sage-deep" />
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">Theo dõi chúng tôi trên Facebook</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">Cập nhật video, ưu đãi và hoạt động mới nhất của An Yên.</p>
                </div>
              </div>
              <a
                href={s.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] px-gutter-lg rounded-full bg-light-primary hover:bg-sage-deep text-light-on-primary font-label text-label-lg"
              >
                <Icon name="open_in_new" className="text-[20px]" /> Mở fanpage
              </a>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
