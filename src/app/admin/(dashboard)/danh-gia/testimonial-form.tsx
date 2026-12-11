"use client";

import { useState } from "react";
import { ActionForm, Field, Input, SubmitButton, Textarea, Toggle } from "@/components/admin/form";
import { Icon, cx } from "@/components/site/ui";
import { saveTestimonial } from "@/lib/actions/testimonials";
import type { Testimonial } from "@/lib/types";

export function TestimonialForm({ t }: { t?: Testimonial }) {
  const [rating, setRating] = useState(t?.rating ?? 5);
  const key = t?.id ?? "moi";
  return (
    <ActionForm action={saveTestimonial} className="flex flex-col gap-gutter-md">
      {t && <input type="hidden" name="id" value={t.id} />}
      <input type="hidden" name="rating" value={rating} />
      <Field label="Tên khách *" htmlFor={`name-${key}`} hint="Ví dụ: Chị Thanh Thảo · Phú Nhuận">
        <Input id={`name-${key}`} name="customer_name" defaultValue={t?.customer_name} required />
      </Field>
      <div className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg">Số sao</span>
        <div className="flex gap-1" role="radiogroup" aria-label="Số sao">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} sao`} onClick={() => setRating(n)} className="w-11 h-11 inline-flex items-center justify-center rounded-md hover:bg-light-surface-container">
              <Icon name="star" filled={n <= rating} className={cx("text-[28px]", n <= rating ? "text-terracotta" : "text-light-outline")} />
            </button>
          ))}
        </div>
      </div>
      <Field label="Nội dung đánh giá *" htmlFor={`content-${key}`}>
        <Textarea id={`content-${key}`} name="content" rows={3} defaultValue={t?.content} required />
      </Field>
      <div className="flex flex-wrap items-end gap-gutter-md">
        <Field label="Thứ tự" htmlFor={`sort-${key}`}><Input id={`sort-${key}`} name="sort_order" type="number" defaultValue={t?.sort_order ?? 0} className="w-24" /></Field>
        <Toggle name="is_published" label="Hiển thị" defaultChecked={t?.is_published ?? true} />
      </div>
      <SubmitButton>{t ? "Lưu" : "Thêm đánh giá"}</SubmitButton>
    </ActionForm>
  );
}
