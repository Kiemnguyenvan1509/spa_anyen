"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { zaloLink } from "@/lib/contact";
import { mediaUrl } from "@/lib/media";
import type { Category, Service } from "@/lib/types";
import { Icon, cx } from "./ui";

export function ServiceList({ services, categories, zaloPhone }: { services: Service[]; categories: Category[]; zaloPhone: string }) {
  const [filter, setFilter] = useState<string>("all");
  const catName = (id: string | null) => categories.find((c) => c.id === id)?.name;
  const visible = filter === "all" ? services : services.filter((s) => s.category_id === filter);
  const chips = [{ id: "all", name: "Tất cả" }, ...categories.filter((c) => services.some((s) => s.category_id === c.id))];

  return (
    <>
      <div className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl" role="group" aria-label="Lọc theo danh mục dịch vụ">
        {chips.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={cx(
              "min-h-[48px] px-gutter-lg py-2 rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary",
              filter === c.id
                ? "bg-light-primary text-light-on-primary"
                : "bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container",
            )}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-gutter-lg">
        {visible.map((s) => (
          <article
            key={s.id}
            className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-md lg:p-gutter-lg shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center"
          >
            <div className="lg:col-span-4 aspect-[4/3] w-full overflow-hidden rounded-lg bg-light-surface-container">
              {s.thumbnail_path && <img src={mediaUrl(s.thumbnail_path)} alt={s.name} className="w-full h-full object-cover" loading="lazy" />}
            </div>
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-headline text-headline-md text-light-on-surface">{s.name}</h2>
                {catName(s.category_id) && (
                  <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                    {catName(s.category_id)}
                  </span>
                )}
              </div>
              {s.short_description && <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{s.short_description}</p>}
              {s.benefits.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 py-1 font-body text-body-sm text-light-on-surface">
                  {s.benefits.slice(0, 4).map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Icon name="check_circle" className="text-[18px] text-light-primary mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.durations.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant">Thời lượng:</span>
                  {s.durations.map((d) => (
                    <span key={d} className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm tabular-nums">
                      {d} phút
                    </span>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <Link
                  href={`/dich-vu/${s.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-gutter-lg py-2.5 rounded-full border border-light-primary text-light-primary hover:bg-light-primary-container font-label text-label-lg"
                >
                  <span>Chi tiết</span>
                  <span className="sr-only">{s.name}</span>
                  <Icon name="arrow_forward" className="text-[18px]" />
                </Link>
                <a
                  href={zaloLink(zaloPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-gutter-lg py-2.5 rounded-full bg-zalo-blue hover:bg-zalo-blue-hover text-light-on-primary font-label text-label-lg"
                >
                  <Icon name="chat" className="text-[20px]" />
                  <span>Đặt lịch qua Zalo</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
