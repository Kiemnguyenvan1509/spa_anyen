"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { ActionForm, ConfirmButton, Field, ImageInput, Input, SubmitButton, Toggle } from "@/components/admin/form";
import { Icon, cx } from "@/components/site/ui";
import { deleteGalleryImages, deleteVideo, saveVideo, updateGalleryImage, uploadGalleryImages } from "@/lib/actions/gallery";

type Img = { id: string; url: string; caption: string | null; is_published: boolean };
type Vid = { id: string; video_url: string; title: string | null; thumb?: string; is_published: boolean };

export function GalleryAdmin({ images, videos }: { images: Img[]; videos: Vid[] }) {
  const [tab, setTab] = useState<"images" | "videos">("images");
  const [selected, setSelected] = useState<string[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [previews, setPreviews] = useState<string[]>([]);
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const tabBtn = (id: "images" | "videos", label: string) => (
    <button role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cx("min-h-[48px] px-gutter-lg rounded-full font-label text-label-lg", tab === id ? "bg-light-primary text-light-on-primary" : "hover:bg-light-surface-container")}>
      {label}
    </button>
  );

  return (
    <>
      <div role="tablist" className="inline-flex gap-1 p-1 mb-gutter-lg rounded-full bg-white border border-light-outline-variant">
        {tabBtn("images", `Hình ảnh (${images.length})`)}
        {tabBtn("videos", `Video (${videos.length})`)}
      </div>

      {tab === "images" ? (
        <div className="flex flex-col gap-gutter-lg">
          <section className="bg-white border border-light-outline-variant rounded-xl p-gutter-lg">
            <ActionForm action={uploadGalleryImages} className="flex flex-col gap-gutter-md">
              <label htmlFor="images" className="flex flex-col items-center justify-center gap-2 min-h-[160px] rounded-lg border-2 border-dashed border-light-outline bg-light-surface cursor-pointer hover:border-light-primary text-center p-gutter-md">
                <Icon name="cloud_upload" className="text-[40px] text-light-primary" />
                <span className="font-label text-label-lg">Bấm để chọn ảnh (chọn được nhiều ảnh)</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">JPG, PNG, WEBP – tối đa 5MB mỗi ảnh, tổng tối đa ~10MB mỗi lần</span>
                {previews.length > 0 && (
                  <span className="flex flex-wrap gap-2 justify-center mt-2">
                    {previews.map((p) => <img key={p} src={p} alt="" className="w-16 h-16 object-cover rounded-md" />)}
                  </span>
                )}
              </label>
              <input id="images" name="images" type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => setPreviews([...(e.target.files ?? [])].map((f) => URL.createObjectURL(f)))} />
              <div className="flex flex-wrap items-end gap-gutter-md">
                <div className="flex-1 min-w-[240px]"><Field label="Chú thích chung (không bắt buộc)" htmlFor="caption"><Input name="caption" placeholder="Ví dụ: Phòng trị liệu" /></Field></div>
                <SubmitButton>Tải ảnh lên</SubmitButton>
              </div>
            </ActionForm>
          </section>

          {selected.length > 0 && (
            <form action={async (fd) => { await deleteGalleryImages(fd); setSelected([]); }} className="flex items-center gap-gutter-md p-3 rounded-xl bg-light-secondary-container">
              {selected.map((id) => <input key={id} type="hidden" name="ids" value={id} />)}
              <span className="font-label text-label-lg">Đã chọn {selected.length} ảnh</span>
              <ConfirmButton message={`Xóa ${selected.length} ảnh đã chọn? Không thể hoàn tác.`} className="inline-flex items-center gap-1 min-h-[44px] px-4 rounded-full bg-[#8C1D18] text-white font-label text-label-md">
                <Icon name="delete" className="text-[18px]" /> Xóa ảnh đã chọn
              </ConfirmButton>
              <button type="button" onClick={() => setSelected([])} className="min-h-[44px] px-3 font-label text-label-md">Bỏ chọn</button>
            </form>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-gutter-md">
            {images.map((img) => (
              <div key={img.id} className={cx("relative bg-white border rounded-xl overflow-hidden", selected.includes(img.id) ? "border-light-primary ring-2 ring-light-primary" : "border-light-outline-variant")}>
                <img src={img.url} alt={img.caption ?? ""} className={cx("w-full aspect-square object-cover", !img.is_published && "opacity-50")} />
                <label className="absolute top-2 left-2 w-9 h-9 rounded-md bg-white/95 shadow inline-flex items-center justify-center cursor-pointer">
                  <input type="checkbox" checked={selected.includes(img.id)} onChange={() => toggle(img.id)} className="w-5 h-5 rounded text-light-primary" aria-label="Chọn ảnh" />
                </label>
                {editing === img.id ? (
                  <ActionForm action={updateGalleryImage} className="p-2 flex flex-col gap-2">
                    <input type="hidden" name="id" value={img.id} />
                    <Input name="caption" defaultValue={img.caption ?? ""} placeholder="Chú thích" aria-label="Chú thích" />
                    <Toggle name="is_published" label="Hiển thị" defaultChecked={img.is_published} />
                    <div className="flex gap-1">
                      <SubmitButton className="flex-1 min-h-[40px] px-3 text-label-md">Lưu</SubmitButton>
                      <button type="button" onClick={() => setEditing(null)} className="px-3 font-label text-label-md">Đóng</button>
                    </div>
                  </ActionForm>
                ) : (
                  <button type="button" onClick={() => setEditing(img.id)} className="w-full text-left p-2 font-body text-body-sm text-light-on-surface-variant hover:bg-light-surface min-h-[44px]">
                    {img.caption || <em>Thêm chú thích…</em>} {!img.is_published && "· (ẩn)"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg items-start">
          <section className="bg-white border border-light-outline-variant rounded-xl p-gutter-lg">
            <h2 className="font-title text-title-lg mb-gutter-md">Thêm video</h2>
            <ActionForm action={saveVideo} className="flex flex-col gap-gutter-md">
              <Field label="Link video Facebook/YouTube *" htmlFor="video_url" hint="Mở Reel trên Facebook → Chia sẻ → Sao chép liên kết."><Input name="video_url" type="url" required /></Field>
              <Field label="Tiêu đề" htmlFor="title"><Input name="title" /></Field>
              <ImageInput name="thumbnail" label="Ảnh bìa (dọc 9:16)" aspect="aspect-[9/16] max-h-[320px]" />
              <SubmitButton>Thêm video</SubmitButton>
            </ActionForm>
          </section>
          <div className="xl:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-gutter-md">
            {videos.length === 0 && <p className="col-span-full p-gutter-lg rounded-xl border border-dashed border-light-outline font-body text-body-md text-light-on-surface-variant">Chưa có video.</p>}
            {videos.map((v) => (
              <div key={v.id} className="bg-white border border-light-outline-variant rounded-xl overflow-hidden flex flex-col">
                <div className="aspect-[9/14] bg-light-surface-container">{v.thumb && <img src={v.thumb} alt="" className="w-full h-full object-cover" />}</div>
                <div className="p-2 flex flex-col gap-1">
                  <span className="font-label text-label-md line-clamp-2">{v.title ?? "(Không tiêu đề)"}</span>
                  <a href={v.video_url} target="_blank" rel="noopener noreferrer" className="font-body text-body-sm text-light-primary underline truncate">{v.video_url}</a>
                  <form action={deleteVideo}>
                    <input type="hidden" name="id" value={v.id} />
                    <ConfirmButton message="Xóa video này?" className="inline-flex items-center gap-1 min-h-[40px] text-[#8C1D18] font-label text-label-md"><Icon name="delete" className="text-[18px]" /> Xóa</ConfirmButton>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
