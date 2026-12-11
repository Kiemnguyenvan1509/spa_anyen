"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { mediaUrl } from "@/lib/media";
import type { GalleryImage, GalleryVideo } from "@/lib/types";
import { Icon, cx } from "./ui";

export function GalleryTabs({ images, videos }: { images: GalleryImage[]; videos: GalleryVideo[] }) {
  const [tab, setTab] = useState<"images" | "videos">("images");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const go = (d: number) => setIndex((i) => (i + d + images.length) % images.length);
  const current = images[index];

  const tabBtn = (id: "images" | "videos", label: string, icon: string) => (
    <button
      role="tab"
      aria-selected={tab === id}
      onClick={() => setTab(id)}
      className={cx(
        "inline-flex items-center gap-2 min-h-[48px] px-gutter-lg rounded-full font-label text-label-lg transition-colors duration-state-change",
        tab === id ? "bg-light-primary text-light-on-primary" : "text-light-on-surface hover:bg-light-surface-container",
      )}
    >
      <Icon name={icon} className="text-[20px]" />
      {label}
    </button>
  );

  return (
    <>
      <div role="tablist" aria-label="Loại nội dung" className="inline-flex gap-1 p-1 rounded-full bg-light-surface-container-low border border-light-outline-variant mb-gutter-xl">
        {tabBtn("images", `Hình ảnh (${images.length})`, "photo_library")}
        {tabBtn("videos", `Video (${videos.length})`, "smart_display")}
      </div>

      {tab === "images" ? (
        <div className="columns-2 lg:columns-3 gap-gutter-md [&>*]:mb-gutter-md">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => open(i)}
              className="group block w-full break-inside-avoid rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <img src={mediaUrl(img.image_path)} alt={img.caption ?? ""} className="w-full h-auto transition-transform duration-surface-enter group-hover:scale-[1.02]" loading="lazy" />
              {img.caption && <span className="block px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">{img.caption}</span>}
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg">
          {videos.map((v) => (
            <a
              key={v.id}
              href={v.video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low aspect-[9/16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              {v.thumbnail_path && <img src={mediaUrl(v.thumbnail_path)} alt="" className="w-full h-full object-cover" loading="lazy" />}
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-surface-container-low/90 text-light-primary shadow-md">
                  <Icon name="play_arrow" filled className="text-[30px]" />
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-forest-green/90 px-gutter-md py-3 font-label text-label-md text-light-on-primary">
                {v.title ?? "Xem video trên Facebook"}
              </span>
            </a>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label="Xem ảnh"
        className="m-auto max-w-[95vw] max-h-[95vh] p-0 bg-transparent backdrop:bg-forest-green/85"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {current && (
          <figure className="relative flex flex-col items-center gap-gutter-sm">
            <img src={mediaUrl(current.image_path)} alt={current.caption ?? ""} className="max-h-[82vh] w-auto rounded-xl" />
            {current.caption && <figcaption className="font-body text-body-md text-light-on-primary">{current.caption}</figcaption>}
            <div className="flex gap-gutter-sm">
              <button type="button" onClick={() => go(-1)} aria-label="Ảnh trước" className="w-12 h-12 rounded-full bg-light-surface-container-low inline-flex items-center justify-center"><Icon name="chevron_left" /></button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Đóng" className="w-12 h-12 rounded-full bg-light-surface-container-low inline-flex items-center justify-center"><Icon name="close" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Ảnh sau" className="w-12 h-12 rounded-full bg-light-surface-container-low inline-flex items-center justify-center"><Icon name="chevron_right" /></button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
