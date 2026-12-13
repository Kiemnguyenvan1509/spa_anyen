import { FloatingContact } from "@/components/site/floating-contact";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SITE_URL } from "@/lib/env";
import { mediaUrl } from "@/lib/media";
import { getSettings } from "@/lib/queries";

// Trang công khai được làm mới tối đa mỗi giờ (bài viết hẹn giờ), và ngay khi CMS lưu.
export const revalidate = 300; // an toàn: sửa thẳng trong Supabase Studio thì web tự cập nhật sau ≤ 5 phút

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const dayCodes = ["", "Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: s.spa_name,
    url: SITE_URL,
    telephone: s.phone,
    email: s.email ?? undefined,
    image: mediaUrl(s.hero_image_path),
    logo: `${SITE_URL}/images/logo.png`,
    address: { "@type": "PostalAddress", streetAddress: s.address, addressLocality: "TP. Hồ Chí Minh", addressCountry: "VN" },
    openingHours: s.opening_hours.filter((h) => !h.closed).map((h) => `${dayCodes[h.day]} ${h.open}-${h.close}`),
    sameAs: [s.facebook_url].filter(Boolean),
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <a href="#noi-dung" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-light-primary focus:text-light-on-primary focus:px-4 focus:py-2 focus:rounded-full">
        Bỏ qua tới nội dung chính
      </a>
      <SiteHeader phone={s.phone} zaloPhone={s.zalo_phone} />
      <main id="noi-dung" className="flex-1">
        {children}
      </main>
      <SiteFooter settings={s} />
      <FloatingContact settings={s} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
