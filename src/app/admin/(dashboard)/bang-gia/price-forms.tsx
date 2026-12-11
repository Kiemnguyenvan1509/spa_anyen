"use client";

import { ActionForm, Field, ImageInput, Input, SubmitButton, Toggle } from "@/components/admin/form";
import { createPriceList, updatePriceList } from "@/lib/actions/price-lists";
import type { PriceList } from "@/lib/types";

export function NewPriceListForm() {
  return (
    <ActionForm action={createPriceList} className="flex flex-col gap-gutter-md">
      <ImageInput name="image" label="Ảnh bảng giá *" aspect="aspect-[3/4]" hint="Ảnh dọc, JPG/PNG/WEBP, tối đa 5MB." />
      <Field label="Tiêu đề *" htmlFor="title"><Input name="title" placeholder="Ví dụ: Bảng giá Massage" required /></Field>
      <Field label="Ghi chú hiển thị" htmlFor="note"><Input name="note" placeholder="Ví dụ: Giá đã bao gồm khăn và trà" /></Field>
      <SubmitButton>Tải lên bảng giá</SubmitButton>
    </ActionForm>
  );
}

export function EditPriceListForm({ list, imageUrl }: { list: PriceList; imageUrl?: string }) {
  return (
    <ActionForm action={updatePriceList} className="flex flex-col gap-gutter-sm">
      <input type="hidden" name="id" value={list.id} />
      <ImageInput name="image" label="Ảnh" current={imageUrl} aspect="aspect-[3/4]" hint="Bấm vào ảnh để thay ảnh mới." />
      <Field label="Tiêu đề" htmlFor={`title-${list.id}`}><Input id={`title-${list.id}`} name="title" defaultValue={list.title} required /></Field>
      <Field label="Ghi chú" htmlFor={`note-${list.id}`}><Input id={`note-${list.id}`} name="note" defaultValue={list.note ?? ""} /></Field>
      <div className="flex items-end gap-gutter-md">
        <Field label="Thứ tự" htmlFor={`sort-${list.id}`}><Input id={`sort-${list.id}`} name="sort_order" type="number" defaultValue={list.sort_order} className="w-24" /></Field>
        <Toggle name="is_published" label="Hiển thị" defaultChecked={list.is_published} />
      </div>
      <SubmitButton>Lưu</SubmitButton>
    </ActionForm>
  );
}
