import type { Metadata } from "next";

// CMS luôn render theo phiên đăng nhập, không bao giờ cache tĩnh.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Quản trị", robots: { index: false, follow: false } };

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-light-surface">{children}</div>;
}
