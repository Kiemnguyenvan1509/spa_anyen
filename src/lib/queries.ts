// ĐỌC dữ liệu cho website công khai (luôn đọc mới từ Supabase khi dựng trang).
// Trang HTML được cache 5 phút (ISR); refreshSite() trong actions/common.ts xoá cache trang ngay khi lưu trong CMS.
import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";
import * as demo from "@/lib/data/demo";
import type {
  Category,
  GalleryImage,
  GalleryVideo,
  Post,
  PriceList,
  Service,
  SiteSettings,
  Testimonial,
  Therapist,
} from "@/lib/types";

export const TAGS = {
  settings: "settings",
  services: "services",
  priceLists: "price-lists",
  therapists: "therapists",
  testimonials: "testimonials",
  gallery: "gallery",
  posts: "posts",
} as const;

/**
 * Chạy truy vấn; chưa cấu hình Supabase thì trả dữ liệu mẫu.
 * KHÔNG dùng unstable_cache: lớp cache dữ liệu này từng giữ nội dung cũ sau khi lưu trong CMS
 * (KTV thứ 5 không hiện, câu chuyện đã xoá vẫn hiện). React cache() chỉ gộp truy vấn trùng
 * trong CÙNG một lượt dựng trang. Tốc độ vẫn nhờ cache trang HTML (ISR, 5 phút),
 * và refreshSite() xoá cache trang đó ngay khi lưu.
 */
function cached<T>(_tag: string, key: string, demoValue: T, run: () => Promise<T>) {
  if (!isSupabaseConfigured) return async () => demoValue;
  return cache(async () => {
    try {
      return await run();
    } catch (error) {
      console.error(`[queries] ${key}:`, error);
      return demoValue instanceof Array ? ([] as T) : demoValue;
    }
  });
}

async function rows<T>(query: PromiseLike<{ data: unknown; error: { message: string } | null }>): Promise<T> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data as T;
}

export const getSettings = cached<SiteSettings>(TAGS.settings, "settings", demo.demoSettings, async () => {
  const data = await rows<SiteSettings | null>(createPublicClient().from("site_settings").select("*").eq("id", 1).maybeSingle());
  return { ...demo.demoSettings, ...(data ?? {}) };
});

export const getServiceCategories = cached<Category[]>(TAGS.services, "service-categories", demo.demoServiceCategories, () =>
  rows(createPublicClient().from("service_categories").select("*").order("sort_order")),
);

export const getServices = cached<Service[]>(TAGS.services, "services", demo.demoServices, () =>
  rows(createPublicClient().from("services").select("*").eq("is_published", true).order("sort_order")),
);

export async function getServiceBySlug(slug: string) {
  return (await getServices()).find((s) => s.slug === slug) ?? null;
}

export const getPriceLists = cached<PriceList[]>(TAGS.priceLists, "price-lists", demo.demoPriceLists, () =>
  rows(createPublicClient().from("price_lists").select("*").eq("is_published", true).order("sort_order")),
);

export const getTherapists = cached<Therapist[]>(TAGS.therapists, "therapists", demo.demoTherapists, () =>
  rows(createPublicClient().from("therapists").select("*").eq("is_published", true).order("sort_order")),
);

export const getTestimonials = cached<Testimonial[]>(TAGS.testimonials, "testimonials", demo.demoTestimonials, () =>
  rows(createPublicClient().from("testimonials").select("*").eq("is_published", true).order("sort_order")),
);

export const getGalleryImages = cached<GalleryImage[]>(TAGS.gallery, "gallery-images", demo.demoGalleryImages, () =>
  rows(createPublicClient().from("gallery_images").select("*").eq("is_published", true).order("sort_order")),
);

export const getGalleryVideos = cached<GalleryVideo[]>(TAGS.gallery, "gallery-videos", demo.demoGalleryVideos, () =>
  rows(createPublicClient().from("gallery_videos").select("*").eq("is_published", true).order("sort_order")),
);

export const getPostCategories = cached<Category[]>(TAGS.posts, "post-categories", demo.demoPostCategories, () =>
  rows(createPublicClient().from("post_categories").select("*").order("sort_order")),
);

export const getPosts = cached<Post[]>(TAGS.posts, "posts", demo.demoPosts, () =>
  rows(
    createPublicClient()
      .from("posts")
      .select("*, category:post_categories(name, slug)")
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false }),
  ),
);

export async function getPostBySlug(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}
