"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { ActionForm, Card, Field, ImageInput, Input, SubmitButton, Textarea, Toggle } from "@/components/admin/form";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Icon } from "@/components/site/ui";
import { saveTherapist } from "@/lib/actions/therapists";
import type { Therapist } from "@/lib/types";

export function TherapistForm({ t, avatarUrl, certs, saved }: { t: Therapist | null; avatarUrl?: string; certs: { path: string; url: string }[]; saved?: boolean }) {
  const [kept, setKept] = useState(certs);
  return (
    <ActionForm action={saveTherapist} initialMessage={saved ? "Đã thêm kỹ thuật viên." : undefined} className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg pb-24">
      {t && <input type="hidden" name="id" value={t.id} />}
      <div className="xl:col-span-2 flex flex-col gap-gutter-lg">
        <Card title="Thông tin">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <Field label="Họ tên *" htmlFor="full_name" hint="Ví dụ: Anh Minh Tuấn"><Input name="full_name" defaultValue={t?.full_name} required /></Field>
            <Field label="Số năm kinh nghiệm" htmlFor="years_experience"><Input name="years_experience" type="number" min={0} defaultValue={t?.years_experience ?? ""} /></Field>
          </div>
          <Field label="Chuyên môn" htmlFor="specialties" hint="Cách nhau bằng dấu phẩy, ví dụ: Cổ – Vai – Gáy, Bấm huyệt">
            <Input name="specialties" defaultValue={t?.specialties.join(", ")} />
          </Field>
          <Field label="Câu nói ngắn" htmlFor="quote"><Textarea name="quote" rows={2} defaultValue={t?.quote ?? ""} /></Field>
          <RichTextEditor name="story_html" label="Câu chuyện (không bắt buộc)" defaultValue={t?.story_html} allowImages={false} minHeight="min-h-[180px]" />
        </Card>
        <Card title="Ảnh chứng chỉ" description="Hiện ở mục “Chứng nhận & đào tạo” trên trang Đội ngũ KTV.">
          {kept.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm">
              {kept.map((c) => (
                <div key={c.path} className="relative rounded-lg overflow-hidden border border-light-outline-variant">
                  <img src={c.url} alt="" className="w-full aspect-[4/3] object-cover" />
                  <input type="hidden" name="keep_certificates" value={c.path} />
                  <button type="button" onClick={() => setKept((k) => k.filter((x) => x.path !== c.path))} aria-label="Bỏ ảnh này" className="absolute top-1 right-1 w-9 h-9 rounded-full bg-white/95 inline-flex items-center justify-center shadow">
                    <Icon name="close" className="text-[18px]" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <Field label="Thêm ảnh chứng chỉ" htmlFor="certificates" hint="Có thể chọn nhiều ảnh cùng lúc.">
            <input id="certificates" name="certificates" type="file" multiple accept="image/jpeg,image/png,image/webp" className="font-body text-body-sm file:mr-3 file:min-h-[44px] file:px-4 file:rounded-full file:border-0 file:bg-light-primary-container file:text-light-on-primary-container" />
          </Field>
        </Card>
      </div>
      <div className="flex flex-col gap-gutter-lg">
        <Card>
          <ImageInput name="avatar" label="Ảnh chân dung" current={avatarUrl} aspect="aspect-square" />
          <Toggle name="is_published" label="Hiển thị trên website" defaultChecked={t?.is_published ?? true} />
          <Field label="Thứ tự" htmlFor="sort_order" hint="Số nhỏ hiện trước."><Input name="sort_order" type="number" defaultValue={t?.sort_order ?? 0} /></Field>
        </Card>
      </div>
      <div className="fixed bottom-0 right-0 left-0 lg:left-[280px] z-20 bg-white/95 border-t border-light-outline-variant px-page-margin lg:px-gutter-xl py-3 flex justify-end">
        <SubmitButton />
      </div>
    </ActionForm>
  );
}
