import { formatPhone, telLink } from "@/lib/contact";
import { summarizeHours } from "@/lib/format";
import type { SiteSettings } from "@/lib/types";
import { Container, Icon } from "./ui";

export function MapPanel({ settings, className = "" }: { settings: SiteSettings; className?: string }) {
  const s = settings;
  return (
    <div className={`rounded-xl border border-light-outline-variant bg-light-surface-container p-gutter-lg flex flex-col justify-between gap-gutter-md min-h-[300px] ${className}`}>
      <span className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md">
        <Icon name="location_on" className="text-[20px] text-light-primary" />
        <span>Bản đồ Google Maps · Phú Nhuận</span>
      </span>
      {s.map_embed_url ? (
        <iframe
          src={s.map_embed_url}
          title={`Bản đồ đường đến ${s.spa_name}`}
          className="w-full flex-1 min-h-[280px] rounded-lg border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-sm py-gutter-xl rounded-lg bg-light-surface border border-dashed border-light-outline">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-primary-container text-light-primary" aria-hidden="true">
            <Icon name="map" className="text-[32px]" />
          </span>
          <p className="font-title text-title-md text-light-on-surface px-gutter-md">{s.address}</p>
        </div>
      )}
      {s.google_maps_url && (
        <a
          href={s.google_maps_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[48px] font-label text-label-lg text-light-primary hover:underline self-start"
        >
          <span>Mở chỉ đường trên Google Maps</span>
          <Icon name="open_in_new" className="text-[20px]" />
        </a>
      )}
    </div>
  );
}

function Row({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-gutter-sm">
      <Icon name={icon} className="text-[22px] text-light-primary mt-0.5" />
      <div>
        <p className="font-label text-label-md text-light-on-surface-variant">{label}</p>
        {children}
      </div>
    </div>
  );
}

export function ContactBlock({ settings }: { settings: SiteSettings }) {
  const s = settings;
  return (
    <section className="py-section lg:py-section-lg">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <MapPanel settings={s} className="lg:col-span-7" />
        <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg lg:p-gutter-xl flex flex-col justify-center gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">Thông tin liên hệ</h2>
          {s.address && (
            <Row icon="pin_drop" label="Địa chỉ">
              <p className="font-body text-body-md text-light-on-surface">{s.address}</p>
            </Row>
          )}
          <Row icon="schedule" label="Giờ mở cửa">
            <p className="font-body text-body-md text-light-on-surface tabular-nums">{summarizeHours(s.opening_hours)}</p>
          </Row>
          <Row icon="call" label="Hotline / Zalo">
            <a href={telLink(s.phone)} className="font-title text-title-lg text-light-primary tabular-nums hover:underline">
              {formatPhone(s.phone)}
            </a>
          </Row>
          {s.email && (
            <Row icon="mail" label="Email">
              <a href={`mailto:${s.email}`} className="font-body text-body-md text-light-on-surface hover:underline break-all">
                {s.email}
              </a>
            </Row>
          )}
        </div>
      </Container>
    </section>
  );
}
