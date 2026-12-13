// ĐỌC dữ liệu cho website công khai. Mỗi nhóm dữ liệu gắn một cache tag;
// server action trong CMS gọi refreshSite(tag) (actions/common.ts) để trang cập nhật ngay sau khi lưu; ngoài ra tự làm mới mỗi 5 phút.
import { unstable_cache } from "next/cache";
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

/** Chạy truy vấn có cache; chưa cấu hình Supabase thì trả dữ liệu mẫu. */
function cached<T>(tag: string, key: string, demoValue: T, run: () => Promise<T>) {
  if (!isSupabaseConfigured) return async () => demoValue;
  return unstable_cache(
    async () => {
      try {
        return await run();
      } catch (error) {
        console.error(`[queries] ${key}:`, error);
        return demoValue instanceof Array ? ([] as T) : demoValue;
      }
    },
    [key],
    // Làm mới tối đa mỗi giờ để bài viết hẹn giờ đăng tự xuất hiện.
    { tags: [tag], revalidate: 300 },
  );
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
