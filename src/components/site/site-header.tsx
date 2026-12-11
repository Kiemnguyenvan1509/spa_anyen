"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { formatPhone, telLink, zaloLink } from "@/lib/contact";
import { Icon, LogoMark, cx } from "./ui";
import { NAV_ITEMS, isActive } from "./nav";

export function SiteHeader({ phone, zaloPhone }: { phone: string; zaloPhone: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1240px] mx-auto px-page-margin lg:px-gutter-xl min-h-[72px] flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-gutter-sm min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md px-1"
        >
          <LogoMark height={44} />
          <span className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-tight">An Yên</span>
            <span className="font-label text-label-sm text-light-on-surface-variant hidden sm:inline whitespace-nowrap">Massage Khiếm Thị</span>
          </span>
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-gutter-md xl:gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "font-label text-label-md py-2 whitespace-nowrap transition-colors duration-state-change",
                  active ? "text-light-primary font-semibold hover:text-sage-deep" : "text-light-on-surface-variant hover:text-light-primary",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href={telLink(phone)}
            className="hidden md:inline-flex lg:hidden min-[1360px]:inline-flex items-center gap-gutter-xs min-h-[48px] whitespace-nowrap px-3 rounded-full text-light-on-surface hover:bg-light-surface-container font-label text-label-md tabular-nums transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="call" className="text-[20px]" />
            <span>{formatPhone(phone)}</span>
          </a>
          <a
            href={zaloLink(zaloPhone)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm min-h-[48px] whitespace-nowrap px-gutter-lg py-2.5 rounded-full bg-zalo-blue hover:bg-zalo-blue-hover text-light-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            <Icon name="chat" className="text-[20px]" />
            <span>Đặt lịch qua Zalo</span>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name={open ? "close" : "menu"} className="text-[24px]" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        aria-label="Menu di động"
        className={cx(open ? "block" : "hidden", "lg:hidden border-t border-light-outline-variant bg-light-surface px-page-margin py-gutter-md")}
      >
        <div className="flex flex-col gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cx(
                  "min-h-[48px] flex items-center px-3 rounded-md font-label text-label-lg",
                  active ? "text-light-primary bg-light-primary-container" : "text-light-on-surface hover:bg-light-surface-container",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-gutter-sm flex flex-col gap-gutter-sm">
            <a
              href={zaloLink(zaloPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg rounded-full bg-zalo-blue text-light-on-primary font-label text-label-lg"
            >
              Đặt lịch qua Zalo
            </a>
            <a
              href={telLink(phone)}
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg rounded-full border border-light-primary text-light-primary font-label text-label-lg tabular-nums"
            >
              Gọi {formatPhone(phone)}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
