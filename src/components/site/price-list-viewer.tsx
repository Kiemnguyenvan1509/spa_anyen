"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { formatDate } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import type { PriceList } from "@/lib/types";
import { Icon, cx } from "./ui";

export function PriceListViewer({ lists }: { lists: PriceList[] }) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = lists[active];
  const src = mediaUrl(current.image_path)!;

  return (
    <div className="flex flex-col items-center gap-gutter-lg">
      {lists.length > 1 && (
        <div role="tablist" aria-label="Chọn bảng giá" className="flex flex-wrap justify-center gap-gutter-sm">
          {lists.map((l, i) => (
            <button
              key={l.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cx(
                "min-h-[48px] px-gutter-lg py-2 rounded-full font-label text-label-md transition-colors duration-state-change",
                i === active
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container",
              )}
            >
              {l.title}
            </button>
          ))}
        </div>
      )}

      <figure className="w-full max-w-[640px] rounded-xl bg-soft-beige p-gutter-md sm:p-gutter-lg shadow-[0_8px_24px_-6px_rgba(47,74,58,0.12)]">
        <button type="button" onClick={() => dialog.current?.showModal()} className="block w-full rounded-lg overflow-hidden bg-light-surface-container-low cursor-zoom-in">
          <img src={src} alt={current.title} className="w-full h-auto" />
          <span className="sr-only">Phóng to {current.title}</span>
        </button>
        <figcaption className="mt-gutter-md flex flex-col items-center gap-1 text-center">
          <span className="font-title text-title-md text-light-on-surface">{current.title}</span>
          {current.note && <span className="font-body text-body-sm text-light-on-surface-variant">{current.note}</span>}
          <span className="font-label text-label-sm text-light-on-surface-variant">Cập nhật lần cuối: {formatDate(current.updated_at)}</span>
        </figcaption>
      </figure>

      <div className="flex flex-col sm:flex-row gap-gutter-md">
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-gutter-lg rounded-full border border-light-primary text-light-primary hover:bg-light-primary-container font-label text-label-lg"
        >
          <Icon name="zoom_in" className="text-[20px]" /> Phóng to
        </button>
        <a
          href={src}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-gutter-lg rounded-full bg-light-primary hover:bg-sage-deep text-light-on-primary font-label text-label-lg"
        >
          <Icon name="download" className="text-[20px]" /> Tải ảnh bảng giá
        </a>
      </div>

      <dialog
        ref={dialog}
        aria-label={current.title}
        className="m-auto max-w-[95vw] max-h-[95vh] rounded-xl p-0 bg-transparent backdrop:bg-forest-green/80"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="relative">
          <img src={src} alt={current.title} className="max-h-[92vh] w-auto rounded-xl" />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Đóng"
            className="absolute top-3 right-3 inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-low text-light-on-surface shadow-md"
          >
            <Icon name="close" />
          </button>
        </div>
      </dialog>
    </div>
  );
}
