import Link from "next/link";
import { formatPhone } from "@/lib/contact";
import { summarizeHours } from "@/lib/format";
import type { SiteSettings } from "@/lib/types";
import { Icon, LogoMark } from "./ui";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const s = settings;
  return (
    <footer className="bg-forest-green text-light-on-primary pt-section pb-40 sm:pb-24">
      <div className="max-w-[1240px] mx-auto px-page-margin lg:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-sage-deep">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center px-2 py-1.5 rounded-lg bg-white" aria-hidden="true">
                <LogoMark height={36} />
              </span>
              <span className="font-headline text-title-lg text-light-on-primary">{s.spa_name}</span>
            </div>
            <p className="font-body text-body-sm text-light-primary-container text-pretty">
              {s.slogan} — đồng hành tạo công việc ổn định, tự tin cho kỹ thuật viên khiếm thị.
            </p>
            {s.facebook_url && (
              <a
                href={s.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] text-light-on-primary hover:text-light-primary-container font-label text-label-md self-start"
              >
                <Icon name="public" className="text-[22px]" />
                <span>Facebook An Yên</span>
              </a>
            )}
          </div>
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-primary">Liên kết nhanh</h2>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-primary-container">
              <li><Link href="/dich-vu" className="hover:underline">Dịch vụ</Link></li>
              <li><Link href="/bang-gia" className="hover:underline">Bảng giá</Link></li>
              <li><Link href="/doi-ngu-ktv" className="hover:underline">Đội ngũ KTV</Link></li>
              <li><Link href="/blog" className="hover:underline">Kiến thức sức khỏe</Link></li>
              <li><Link href="/lien-he" className="hover:underline">Liên hệ</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-primary">Địa chỉ & Giờ mở cửa</h2>
            {s.address && <p className="font-body text-body-sm text-light-primary-container">{s.address}</p>}
            <p className="font-body text-body-sm text-light-primary-container tabular-nums">Hotline / Zalo: {formatPhone(s.phone)}</p>
            {s.email && <p className="font-body text-body-sm text-light-primary-container">Email: {s.email}</p>}
            <p className="font-body text-body-sm text-light-primary-container tabular-nums">Mở cửa: {summarizeHours(s.opening_hours)}</p>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-primary">Vị trí</h2>
            {s.google_maps_url && (
              <a
                href={s.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-sage-deep p-gutter-md flex flex-col items-center justify-center gap-1.5 text-center hover:bg-sage-green transition-colors duration-state-change"
              >
                <Icon name="location_on" className="text-[28px] text-light-on-primary" />
                <span className="font-label text-label-sm text-light-on-primary">Mở Google Maps</span>
              </a>
            )}
          </div>
        </div>
        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-light-primary-container font-body text-body-sm">
          <p>© {new Date().getFullYear()} {s.spa_name}</p>
          <p className="tabular-nums">Đặt lịch nhanh qua Zalo: {formatPhone(s.zalo_phone)}</p>
        </div>
      </div>
    </footer>
  );
}
