"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { ActionForm, Card, Field, ImageInput, Input, Select, Textarea } from "@/components/admin/form";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Icon } from "@/components/site/ui";
import { savePost } from "@/lib/actions/posts";
import type { Category, Post } from "@/lib/types";

function Buttons({ published }: { published: boolean }) {
  const { pending } = useFormStatus();
  return (
    <div className="flex gap-gutter-sm">
      <button type="submit" name="intent" value="draft" disabled={pending} className="inline-flex items-center gap-2 min-h-[48px] px-gutter-lg rounded-full border border-light-primary text-light-primary font-label text-label-lg disabled:opacity-60">
        <Icon name="draft" className="text-[20px]" /> {published ? "Chuyển về nháp" : "Lưu nháp"}
      </button>
      <button type="submit" name="intent" value="publish" disabled={pending} className="inline-flex items-center gap-2 min-h-[48px] px-gutter-lg rounded-full bg-light-primary hover:bg-sage-deep text-light-on-primary font-label text-label-lg disabled:opacity-60">
        <Icon name={pending ? "progress_activity" : "publish"} className={pending ? "text-[20px] animate-spin" : "text-[20px]"} /> {published ? "Cập nhật bài" : "Đăng bài"}
      </button>
    </div>
  );
}

/** "2026-12-11T15:00:00Z" → "2026-12-11T22:00" (giờ Việt Nam) cho input datetime-local */
const toLocal = (iso: string | null) =>
  iso ? new Date(new Date(iso).getTime() + 7 * 3600_000).toISOString().slice(0, 16) : "";

export function PostForm({ post, categories, coverUrl, saved, siteUrl }: { post: Post | null; categories: Category[]; coverUrl?: string; saved?: boolean; siteUrl: string }) {
  const [title, setTitle] = useState(post?.seo_title ?? post?.title ?? "");
  const [desc, setDesc] = useState(post?.seo_description ?? post?.excerpt ?? "");
  return (
    <ActionForm action={savePost} initialMessage={saved ? "Đã tạo bài viết." : undefined} className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg pb-24">
      {post && <input type="hidden" name="id" value={post.id} />}
      <div className="xl:col-span-2 flex flex-col gap-gutter-lg">
        <Card>
          <label htmlFor="title" className="sr-only">Tiêu đề bài viết</label>
          <input id="title" name="title" defaultValue={post?.title} required placeholder="Tiêu đề bài viết…" onChange={(e) => !post?.seo_title && setTitle(e.target.value)} className="w-full border-0 border-b border-light-outline-variant px-0 py-3 font-headline text-headline-md focus:ring-0 focus:border-light-primary" />
          <RichTextEditor name="content_html" label="Nội dung" defaultValue={post?.content_html} />
        </Card>
      </div>
      <div className="flex flex-col gap-gutter-lg">
        <Card title="Cài đặt bài viết">
          <ImageInput name="cover" label="Ảnh bìa" current={coverUrl} aspect="aspect-[16/9]" />
          <Field label="Danh mục" htmlFor="category_id">
            <Select name="category_id" defaultValue={post?.category_id ?? ""}>
              <option value="">— Chưa phân loại —</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </Field>
          <Field label="Mô tả ngắn" htmlFor="excerpt" hint="Hiện ở danh sách bài viết.">
            <Textarea name="excerpt" rows={3} defaultValue={post?.excerpt ?? ""} onChange={(e) => !post?.seo_description && setDesc(e.target.value)} />
          </Field>
          <Field label="Ngày đăng" htmlFor="published_at" hint="Để trống = đăng ngay khi bấm “Đăng bài”. Chọn ngày tương lai để hẹn giờ.">
            <Input name="published_at" type="datetime-local" defaultValue={toLocal(post?.published_at ?? null)} />
          </Field>
          <Field label="Đường dẫn" htmlFor="slug" hint="Để trống sẽ tự tạo từ tiêu đề."><Input name="slug" defaultValue={post?.slug ?? ""} /></Field>
        </Card>
        <Card title="SEO" description="Xem trước cách bài hiện trên Google.">
          <div className="rounded-lg border border-light-outline-variant p-gutter-md bg-white">
            <p className="font-body text-[13px] text-[#4d5156] truncate">{siteUrl}/blog/{post?.slug ?? "…"}</p>
            <p className="font-body text-[18px] text-[#1a0dab] line-clamp-1">{title || "Tiêu đề bài viết"}</p>
            <p className="font-body text-[14px] text-[#4d5156] line-clamp-2">{desc || "Mô tả bài viết sẽ hiện ở đây."}</p>
          </div>
          <Field label="Tiêu đề SEO" htmlFor="seo_title" hint="Để trống sẽ dùng tiêu đề bài."><Input name="seo_title" maxLength={70} defaultValue={post?.seo_title ?? ""} onChange={(e) => setTitle(e.target.value)} /></Field>
          <Field label="Mô tả SEO" htmlFor="seo_description"><Textarea name="seo_description" rows={2} maxLength={200} defaultValue={post?.seo_description ?? ""} onChange={(e) => setDesc(e.target.value)} /></Field>
        </Card>
      </div>
      <div className="fixed bottom-0 right-0 left-0 lg:left-[280px] z-20 bg-white/95 border-t border-light-outline-variant px-page-margin lg:px-gutter-xl py-3 flex justify-end">
        <Buttons published={post?.status === "published"} />
      </div>
    </ActionForm>
  );
}
