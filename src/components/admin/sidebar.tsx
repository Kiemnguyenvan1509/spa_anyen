"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon, LogoMark, cx } from "@/components/site/ui";

export const ADMIN_NAV = [
  { href: "/admin", icon: "dashboard", label: "Tổng quan" },
  { href: "/admin/dich-vu", icon: "spa", label: "Dịch vụ" },
  { href: "/admin/bang-gia", icon: "sell", label: "Bảng giá" },
  { href: "/admin/ktv", icon: "groups", label: "Đội ngũ KTV" },
  { href: "/admin/thu-vien", icon: "photo_library", label: "Thư viện" },
  { href: "/admin/bai-viet", icon: "article", label: "Bài viết" },
  { href: "/admin/danh-gia", icon: "reviews", label: "Đánh giá khách hàng" },
  { href: "/admin/thong-tin", icon: "location_on", label: "Thông tin & Banner" },
  { href: "/admin/tai-khoan", icon: "manage_accounts", label: "Tài khoản" },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Menu quản trị" className="flex flex-col gap-1">
      {ADMIN_NAV.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cx(
              "flex items-center gap-3 min-h-[48px] px-3.5 rounded-lg font-label text-label-md",
              active ? "bg-light-primary text-light-on-primary" : "text-light-on-surface hover:bg-light-surface-container",
            )}
          >
            <Icon name={item.icon} className={cx("text-[22px]", !active && "text-light-primary")} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-2.5 px-2 pt-1">
      <LogoMark height={36} className="shrink-0" />
      <div className="flex flex-col">
        <span className="font-title text-title-md text-light-on-surface leading-tight">An Yên – Quản trị</span>
        <span className="font-label text-label-sm text-light-on-surface-variant">Quản lý nội dung web</span>
      </div>
    </div>
  );
}

export function AdminSidebar() {
  return (
    <aside className="hidden lg:flex w-[280px] shrink-0 bg-light-surface border-r border-light-outline-variant flex-col justify-between p-gutter-md sticky top-0 h-screen overflow-y-auto">
      <div className="flex flex-col gap-gutter-lg">
        <Brand />
        <NavLinks />
      </div>
      <div className="p-3.5 rounded-xl bg-light-primary-container text-light-on-primary-container flex flex-col gap-1.5">
        <span className="font-label text-label-md">Cần trợ giúp?</span>
        <p className="font-body text-body-sm">Liên hệ người phụ trách kỹ thuật khi cần hướng dẫn thêm.</p>
      </div>
    </aside>
  );
}

export function AdminMobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Mở menu quản trị"
        className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-light-outline-variant bg-light-surface-container-low"
      >
        <Icon name="menu" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="w-[280px] bg-light-surface p-gutter-md flex flex-col gap-gutter-lg overflow-y-auto">
            <div className="flex items-center justify-between">
              <Brand />
              <button type="button" onClick={() => setOpen(false)} aria-label="Đóng menu" className="w-12 h-12 inline-flex items-center justify-center rounded-full">
                <Icon name="close" />
              </button>
            </div>
            <NavLinks onNavigate={() => setOpen(false)} />
          </div>
          <button type="button" aria-label="Đóng menu" className="flex-1 bg-forest-green/60" onClick={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
