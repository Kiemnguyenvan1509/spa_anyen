import Link from "next/link";
import { AdminMobileNav, AdminSidebar } from "@/components/admin/sidebar";
import { Icon } from "@/components/site/ui";
import { signOut } from "@/lib/actions/auth";
import { requireStaff } from "@/lib/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, profile } = await requireStaff();
  return (
    <div className="flex min-h-screen bg-light-surface">
      <AdminSidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur border-b border-light-outline-variant">
          <div className="flex items-center justify-between gap-gutter-md px-page-margin lg:px-gutter-xl min-h-[72px]">
            <AdminMobileNav />
            <div className="flex-1" />
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-2 min-h-[48px] px-gutter-md rounded-full border border-light-primary text-light-primary hover:bg-light-primary-container font-label text-label-md"
            >
              <Icon name="open_in_new" className="text-[20px]" /> Xem website
            </Link>
            <div className="hidden sm:flex flex-col items-end">
              <span className="font-label text-label-md text-light-on-surface">{profile.full_name ?? user.email}</span>
              <span className="font-label text-label-sm text-light-on-surface-variant">{profile.role === "admin" ? "Quản trị viên" : "Biên tập viên"}</span>
            </div>
            <form action={signOut}>
              <button type="submit" className="inline-flex items-center gap-1.5 min-h-[48px] px-gutter-md rounded-full hover:bg-light-surface-container font-label text-label-md">
                <Icon name="logout" className="text-[20px]" /> Đăng xuất
              </button>
            </form>
          </div>
        </header>
        <main className="flex-1 px-page-margin lg:px-gutter-xl py-gutter-xl">{children}</main>
      </div>
    </div>
  );
}
