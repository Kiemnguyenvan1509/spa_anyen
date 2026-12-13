/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate, formatDurations } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import type { Post, Service, Testimonial, Therapist } from "@/lib/types";
import { Icon, Stars } from "./ui";

const imgBox = "w-full h-full object-cover";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-3 sm:p-gutter-md shadow-sm flex flex-col gap-gutter-sm h-full">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-light-surface-container">
        {service.thumbnail_path && <img src={mediaUrl(service.thumbnail_path)} alt={service.name} className={imgBox} loading="lazy" />}
      </div>
      <div className="flex flex-col gap-1.5 flex-1">
        {service.durations.length > 0 && (
          <span className="inline-flex items-center gap-1 self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums">
            <Icon name="schedule" className="text-[14px]" />
            <span>{formatDurations(service.durations)}</span>
          </span>
        )}
        <h3 className="font-title text-title-md sm:text-title-lg text-light-on-surface">{service.name}</h3>
        {service.benefits[0] && <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">{service.benefits[0]}</p>}
      </div>
      <Link
        href={`/dich-vu/${service.slug}`}
        className="inline-flex items-center gap-1 min-h-[48px] font-label text-label-md text-light-primary hover:text-sage-deep mt-auto"
      >
        <span>Xem chi tiết</span>
        <Icon name="chevron_right" className="text-[18px]" />
        <span className="sr-only">{service.name}</span>
      </Link>
    </article>
  );
}

export function TherapistCard({ therapist, onSelect, children }: { therapist: Therapist; onSelect?: boolean; children?: ReactNode }) {
  return (
    <article className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col gap-gutter-sm h-full">
      <div className="aspect-square w-full overflow-hidden rounded-md bg-light-surface-container">
        {therapist.avatar_path && (
          <img src={mediaUrl(therapist.avatar_path)} alt={`Kỹ thuật viên ${therapist.full_name}`} className={imgBox} loading="lazy" />
        )}
      </div>
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-title text-title-lg text-light-on-surface">{therapist.full_name}</h3>
        {therapist.years_experience != null && (
          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">{therapist.years_experience} năm KN</span>
        )}
      </div>
      {therapist.specialties.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {therapist.specialties.map((tag, i) => (
            <span
              key={tag}
              className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                i % 2 === 0 ? "bg-light-primary-container text-light-on-primary-container" : "bg-light-secondary-container text-light-on-secondary-container"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      {therapist.quote && <p className="font-body text-body-sm text-light-on-surface-variant italic">“{therapist.quote}”</p>}
      {children}
      {onSelect && (
        <span className="inline-flex items-center gap-1.5 self-start mt-auto px-2.5 py-1 rounded-full bg-sage-tint text-sage-deep font-label text-label-sm">
          <Icon name="verified" className="text-[16px]" filled />
          Đã qua đào tạo chuyên môn
        </span>
      )}
    </article>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md h-full">
      <Stars rating={testimonial.rating} />
      <p className="font-body text-body-md text-light-on-surface flex-1 text-pretty">“{testimonial.content}”</p>
      <p className="font-title text-title-md text-light-primary">{testimonial.customer_name}</p>
    </article>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col gap-gutter-sm h-full relative">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-light-surface-container">
        {post.cover_path && (
          <img
            src={mediaUrl(post.cover_path)}
            alt=""
            className={`${imgBox} transition-transform duration-surface-enter group-hover:scale-[1.02]`}
            loading="lazy"
          />
        )}
      </div>
      {post.category && (
        <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
          {post.category.name}
        </span>
      )}
      <h3 className="font-title text-title-lg text-light-on-surface">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 hover:text-sage-deep focus-visible:outline-none focus-visible:underline">
          {post.title}
        </Link>
      </h3>
      {post.excerpt && <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">{post.excerpt}</p>}
      <p className="font-body text-body-sm text-light-on-surface-variant mt-auto tabular-nums">{formatDate(post.published_at)}</p>
    </article>
  );
}
