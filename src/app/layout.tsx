import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import { SITE_URL } from "@/lib/env";
import { mediaUrl } from "@/lib/media";
import { getSettings } from "@/lib/queries";
import "./globals.css";

const lora = Lora({ subsets: ["latin", "vietnamese"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-lora" });
const beVietnam = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-be-vietnam" });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const title = s.seo_title ?? s.spa_name;
  const og = mediaUrl(s.og_image_path) ?? mediaUrl(s.hero_image_path);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${s.spa_name}` },
    description: s.seo_description ?? undefined,
    openGraph: { type: "website", locale: "vi_VN", siteName: s.spa_name, title, description: s.seo_description ?? undefined, images: og ? [og] : undefined },
  };
}

export const viewport: Viewport = { themeColor: "#2F4A3A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${lora.variable} ${beVietnam.variable}`}>
      <head>
        {/* Icon font: display=block để không lộ tên icon dạng chữ khi đang tải */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0..1,0&display=block"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased">{children}</body>
    </html>
  );
}
