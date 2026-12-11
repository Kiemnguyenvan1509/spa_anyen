// Kiểu dữ liệu khớp với supabase/migrations/20261211000001_init_schema.sql

export type OpeningHour = {
  day: number; // 1 = Thứ 2 … 7 = Chủ nhật
  open: string; // "09:00"
  close: string; // "22:00"
  closed: boolean;
};

export type Stat = { label: string; value: string };

export type SiteSettings = {
  spa_name: string;
  slogan: string | null;
  logo_path: string | null;
  phone: string;
  zalo_phone: string;
  email: string | null;
  facebook_url: string | null;
  messenger_url: string | null;
  address: string | null;
  google_maps_url: string | null;
  map_embed_url: string | null;
  opening_hours: OpeningHour[];
  hero_image_path: string | null;
  hero_title: string | null;
  hero_subtitle: string | null;
  hero_primary_cta: string | null;
  hero_secondary_cta: string | null;
  hero_trust_line: string | null;
  mission_text: string | null;
  mission_image_path: string | null;
  stats: Stat[];
  seo_title: string | null;
  seo_description: string | null;
  og_image_path: string | null;
};

export type Category = { id: string; name: string; slug: string; sort_order: number };

export type ProcessStep = { title: string; description: string };
export type Faq = { question: string; answer: string };

export type Service = {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  thumbnail_path: string | null;
  short_description: string | null;
  content_html: string | null;
  benefits: string[];
  suitable_for: string[];
  process: ProcessStep[];
  durations: number[];
  contraindications: string | null;
  faqs: Faq[];
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
};

export type PriceList = {
  id: string;
  title: string;
  image_path: string;
  note: string | null;
  is_published: boolean;
  sort_order: number;
  updated_at: string;
};

export type Therapist = {
  id: string;
  full_name: string;
  avatar_path: string | null;
  years_experience: number | null;
  specialties: string[];
  quote: string | null;
  story_html: string | null;
  certificate_paths: string[];
  is_published: boolean;
  sort_order: number;
};

export type Testimonial = {
  id: string;
  customer_name: string;
  rating: number;
  content: string;
  is_published: boolean;
  sort_order: number;
};

export type GalleryImage = {
  id: string;
  image_path: string;
  caption: string | null;
  is_published: boolean;
  sort_order: number;
};

export type GalleryVideo = {
  id: string;
  video_url: string;
  title: string | null;
  thumbnail_path: string | null;
  is_published: boolean;
  sort_order: number;
};

export type PostStatus = "draft" | "published";

export type Post = {
  id: string;
  category_id: string | null;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_path: string | null;
  content_html: string | null;
  status: PostStatus;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  category?: { name: string; slug: string } | null;
};
