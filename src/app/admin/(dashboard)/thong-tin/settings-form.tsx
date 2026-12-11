"use client";

import { ActionForm, Card, Field, ImageInput, Input, SubmitButton, Textarea } from "@/components/admin/form";
import { saveSettings } from "@/lib/actions/settings";
import { DAY_NAMES } from "@/lib/contact";
import type { SiteSettings } from "@/lib/types";

export function SettingsForm({ s, heroUrl, missionUrl }: { s: SiteSettings; heroUrl?: string; missionUrl?: string }) {
  const hours = [1, 2, 3, 4, 5, 6, 7].map((day) => s.opening_hours.find((h) => h.day === day) ?? { day, open: "09:00", close: "22:00", closed: false });
  const stats = [0, 1, 2].map((i) => s.stats[i] ?? { label: "", value: "" });
  const v = (x: string | null) => x ?? "";

  return (
    <ActionForm action={saveSettings} className="flex flex-col gap-gutter-lg pb-24">
      <Card title="Thông tin chung">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <Field label="Tên spa" htmlFor="spa_name"><Input name="spa_name" defaultValue={s.spa_name} required /></Field>
          <Field label="Khẩu hiệu (slogan)" htmlFor="slogan"><Input name="slogan" defaultValue={v(s.slogan)} /></Field>
        </div>
      </Card>

      <Card title="Liên hệ" description="Số Zalo được dùng cho mọi nút “Đặt lịch qua Zalo” trên website.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <Field label="Số điện thoại" htmlFor="phone"><Input name="phone" defaultValue={s.phone} inputMode="tel" required /></Field>
          <Field label="Số Zalo" htmlFor="zalo_phone"><Input name="zalo_phone" defaultValue={s.zalo_phone} inputMode="tel" required /></Field>
          <Field label="Email" htmlFor="email"><Input name="email" type="email" defaultValue={v(s.email)} /></Field>
          <Field label="Link Facebook" htmlFor="facebook_url"><Input name="facebook_url" type="url" defaultValue={v(s.facebook_url)} /></Field>
          <Field label="Link Messenger" htmlFor="messenger_url" hint="Ví dụ: https://m.me/massagekhiemthianyen"><Input name="messenger_url" type="url" defaultValue={v(s.messenger_url)} /></Field>
        </div>
      </Card>

      <Card title="Địa chỉ & bản đồ">
        <Field label="Địa chỉ" htmlFor="address"><Input name="address" defaultValue={v(s.address)} /></Field>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <Field label="Link Google Maps (nút Chỉ đường)" htmlFor="google_maps_url"><Input name="google_maps_url" type="url" defaultValue={v(s.google_maps_url)} /></Field>
          <Field label="Link nhúng bản đồ" htmlFor="map_embed_url" hint="Google Maps → Chia sẻ → Nhúng bản đồ → copy phần src=&quot;…&quot;">
            <Input name="map_embed_url" type="url" defaultValue={v(s.map_embed_url)} />
          </Field>
        </div>
      </Card>

      <div id="gio-mo-cua" className="scroll-mt-24">
        <Card title="Giờ mở cửa">
          <div className="flex flex-col divide-y divide-light-outline-variant">
            {hours.map((h) => (
              <div key={h.day} className="grid grid-cols-[100px_1fr_1fr_auto] items-center gap-gutter-sm py-2">
                <span className="font-label text-label-lg">{DAY_NAMES[h.day]}</span>
                <Input name={`open_${h.day}`} type="time" defaultValue={h.open} aria-label={`Giờ mở ${DAY_NAMES[h.day]}`} />
                <Input name={`close_${h.day}`} type="time" defaultValue={h.close} aria-label={`Giờ đóng ${DAY_NAMES[h.day]}`} />
                <label className="inline-flex items-center gap-2 min-h-[48px] font-label text-label-md">
                  <input type="checkbox" name={`closed_${h.day}`} defaultChecked={h.closed} className="w-5 h-5 rounded text-light-primary" /> Nghỉ
                </label>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div id="banner" className="scroll-mt-24">
        <Card title="Banner trang chủ" description="Phần đầu tiên khách nhìn thấy khi vào website.">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            <ImageInput name="hero_image" label="Ảnh banner" current={heroUrl} />
            <div className="flex flex-col gap-gutter-md">
              <Field label="Tiêu đề lớn" htmlFor="hero_title"><Textarea name="hero_title" rows={2} defaultValue={v(s.hero_title)} /></Field>
              <Field label="Mô tả" htmlFor="hero_subtitle"><Textarea name="hero_subtitle" rows={3} defaultValue={v(s.hero_subtitle)} /></Field>
              <div className="grid grid-cols-2 gap-gutter-md">
                <Field label="Chữ nút chính" htmlFor="hero_primary_cta"><Input name="hero_primary_cta" defaultValue={v(s.hero_primary_cta)} /></Field>
                <Field label="Chữ nút phụ" htmlFor="hero_secondary_cta"><Input name="hero_secondary_cta" defaultValue={v(s.hero_secondary_cta)} /></Field>
              </div>
              <Field label="Dòng tin cậy" htmlFor="hero_trust_line"><Input name="hero_trust_line" defaultValue={v(s.hero_trust_line)} /></Field>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Sứ mệnh & số liệu" description="Hiển thị ở trang chủ và trang Đội ngũ KTV. Chỉ nhập số liệu đúng thực tế.">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <ImageInput name="mission_image" label="Ảnh mục Sứ mệnh" current={missionUrl} />
          <Field label="Đoạn sứ mệnh" htmlFor="mission_text"><Textarea name="mission_text" rows={6} defaultValue={v(s.mission_text)} /></Field>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          {stats.map((st, i) => (
            <div key={i} className="flex flex-col gap-2 p-gutter-md rounded-lg bg-light-surface">
              <Input name={`stat_value_${i}`} defaultValue={st.value} placeholder="Ví dụ: 10+" aria-label={`Số liệu ${i + 1}`} />
              <Input name={`stat_label_${i}`} defaultValue={st.label} placeholder="Ví dụ: Kỹ thuật viên" aria-label={`Nhãn số liệu ${i + 1}`} />
            </div>
          ))}
        </div>
      </Card>

      <Card title="SEO chung" description="Cách website hiện trên Google và khi chia sẻ lên Facebook/Zalo.">
        <Field label="Tiêu đề website" htmlFor="seo_title"><Input name="seo_title" defaultValue={v(s.seo_title)} maxLength={70} /></Field>
        <Field label="Mô tả" htmlFor="seo_description" hint="Khoảng 150 ký tự."><Textarea name="seo_description" rows={3} defaultValue={v(s.seo_description)} maxLength={200} /></Field>
        <ImageInput name="og_image" label="Ảnh khi chia sẻ (1200×630)" aspect="aspect-[1200/630]" />
      </Card>

      <div className="fixed bottom-0 right-0 left-0 lg:left-[280px] z-20 bg-white/95 border-t border-light-outline-variant px-page-margin lg:px-gutter-xl py-3 flex justify-end">
        <SubmitButton />
      </div>
    </ActionForm>
  );
}
