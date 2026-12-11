import { formatPhone, telLink, zaloLink } from "@/lib/contact";
import type { SiteSettings } from "@/lib/types";
import { Icon } from "./ui";

export function FloatingContact({ settings }: { settings: SiteSettings }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5">
      {settings.messenger_url && (
        <a
          href={settings.messenger_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn Messenger An Yên"
          className="inline-flex items-center gap-2 min-h-[48px] px-3.5 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface shadow-md hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <Icon name="forum" className="text-[22px] text-light-primary" />
          <span className="font-label text-label-sm hidden sm:inline">Messenger</span>
        </a>
      )}
      <a
        href={telLink(settings.phone)}
        aria-label={`Gọi ngay ${formatPhone(settings.phone)}`}
        className="inline-flex items-center gap-2 min-h-[48px] px-3.5 py-2 rounded-full bg-light-primary text-light-on-primary shadow-md hover:bg-sage-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        <Icon name="call" className="text-[22px]" />
        <span className="font-label text-label-sm">Gọi ngay</span>
      </a>
      <a
        href={zaloLink(settings.zalo_phone)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Đặt lịch qua Zalo"
        className="inline-flex items-center gap-2 min-h-[52px] px-4 py-2.5 rounded-full bg-zalo-blue hover:bg-zalo-blue-hover text-light-on-primary shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        <Icon name="chat" className="text-[24px]" />
        <span className="font-label text-label-md font-semibold">Zalo</span>
      </a>
    </div>
  );
}
