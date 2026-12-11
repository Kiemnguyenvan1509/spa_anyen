"use client";

import { ActionForm, Card, Field, ImageInput, Input, Select, SubmitButton, Textarea, Toggle } from "@/components/admin/form";
import { saveService } from "@/lib/actions/services";
import type { Category, Service } from "@/lib/types";

export function ServiceForm({ service, categories, thumbUrl, saved }: { service: Service | null; categories: Category[]; thumbUrl?: string; saved?: boolean }) {
  const s = service;
  return (
    <ActionForm action={saveService} initialMessage={saved ? "Đã thêm dịch vụ." : undefined} className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg pb-24">
      {s && <input type="hidden" name="id" value={s.id} />}
      <div className="xl:col-span-2 flex flex-col gap-gutter-lg">
        <Card title="Nội dung chính">
          <Field label="Tên dịch vụ *" htmlFor="name"><Input name="name" defaultValue={s?.name} required /></Field>
          <Field label="Mô tả ngắn" htmlFor="short_description" hint="1–2 câu, hiện ở danh sách dịch vụ.">
            <Textarea name="short_description" rows={3} defaultValue={s?.short_description ?? ""} />
          </Field>
          <Field label="Công dụng" htmlFor="benefits" hint="Mỗi dòng một công dụng.">
            <Textarea name="benefits" rows={4} defaultValue={s?.benefits.join("\n")} />
          </Field>
          <Field label="Phù hợp với ai" htmlFor="suitable_for" hint="Mỗi dòng một đối tượng.">
            <Textarea name="suitable_for" rows={3} defaultValue={s?.suitable_for.join("\n")} />
          </Field>
          <Field label="Quy trình liệu trình" htmlFor="process" hint="Mỗi dòng một bước, dạng: Tên bước | Mô tả">
            <Textarea name="process" rows={5} defaultValue={s?.process.map((p) => `${p.title} | ${p.description}`).join("\n")} />
          </Field>
          <Field label="Câu hỏi thường gặp" htmlFor="faqs" hint="Mỗi dòng một câu, dạng: Câu hỏi | Trả lời">
            <Textarea name="faqs" rows={4} defaultValue={s?.faqs.map((f) => `${f.question} | ${f.answer}`).join("\n")} />
          </Field>
          <Field label="Lưu ý / Chống chỉ định" htmlFor="contraindications">
            <Textarea name="contraindications" rows={3} defaultValue={s?.contraindications ?? ""} />
          </Field>
        </Card>
        <Card title="SEO" description="Để trống sẽ dùng tên và mô tả ngắn.">
          <Field label="Tiêu đề SEO" htmlFor="seo_title"><Input name="seo_title" defaultValue={s?.seo_title ?? ""} maxLength={70} /></Field>
          <Field label="Mô tả SEO" htmlFor="seo_description"><Textarea name="seo_description" rows={2} defaultValue={s?.seo_description ?? ""} maxLength={200} /></Field>
        </Card>
      </div>
      <div className="flex flex-col gap-gutter-lg">
        <Card title="Hiển thị">
          <Toggle name="is_published" label="Hiển thị trên website" defaultChecked={s?.is_published ?? true} />
          <Toggle name="is_featured" label="Nổi bật ở trang chủ" defaultChecked={s?.is_featured ?? true} />
          <Field label="Thứ tự" htmlFor="sort_order" hint="Số nhỏ hiện trước."><Input name="sort_order" type="number" defaultValue={s?.sort_order ?? 0} /></Field>
        </Card>
        <Card>
          <ImageInput name="thumbnail" label="Ảnh đại diện" current={thumbUrl} />
          <Field label="Danh mục" htmlFor="category_id">
            <Select name="category_id" defaultValue={s?.category_id ?? ""}>
              <option value="">— Chưa phân loại —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </Select>
          </Field>
          <Field label="Thời lượng (phút)" htmlFor="durations" hint="Cách nhau bằng dấu phẩy, ví dụ: 60, 90, 120">
            <Input name="durations" defaultValue={s?.durations.join(", ") ?? "60, 90"} />
          </Field>
          <Field label="Đường dẫn" htmlFor="slug" hint="Để trống sẽ tự tạo từ tên.">
            <Input name="slug" defaultValue={s?.slug ?? ""} placeholder="massage-co-vai-gay" />
          </Field>
        </Card>
      </div>
      <div className="fixed bottom-0 right-0 left-0 lg:left-[280px] z-20 bg-white/95 border-t border-light-outline-variant px-page-margin lg:px-gutter-xl py-3 flex justify-end">
        <SubmitButton />
      </div>
    </ActionForm>
  );
}
