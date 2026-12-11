-- Schema: bảng nội dung website An Yên
-- Schema riêng cho website Massage Khiếm Thị An Yên (Supabase dùng chung nhiều khách hàng)
create schema if not exists massage_anyen;
grant usage on schema massage_anyen to anon, authenticated, service_role;


-- ===== Kiểu dữ liệu =====
create type massage_anyen.user_role   as enum ('admin', 'editor');
create type massage_anyen.post_status as enum ('draft', 'published');

-- ===== Trigger updated_at =====
create or replace function massage_anyen.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ===== profiles =====
create table massage_anyen.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  role        massage_anyen.user_role not null default 'editor',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- KHÔNG tạo trigger trên auth.users: Supabase dùng chung nhiều khách hàng.
-- Tài khoản quản trị được thêm thủ công vào massage_anyen.profiles (xem README).

-- ===== site_settings (1 dòng) =====
create table massage_anyen.site_settings (
  id                 smallint primary key default 1 check (id = 1),
  spa_name           text not null default 'Massage Khiếm Thị An Yên',
  slogan             text,
  logo_path          text,
  -- Liên hệ
  phone              text default '0399260637',
  zalo_phone         text default '0399260637',
  email              text,
  facebook_url       text,
  messenger_url      text,
  -- Địa chỉ
  address            text,
  google_maps_url    text,
  map_embed_url      text,
  -- Giờ mở cửa: [{ "day": 1, "open": "09:00", "close": "22:00", "closed": false }, …] (day 1 = Thứ 2 … 7 = CN)
  opening_hours      jsonb not null default '[]'::jsonb,
  -- Banner trang chủ
  hero_image_path    text,
  hero_title         text,
  hero_subtitle      text,
  hero_primary_cta   text default 'Đặt lịch qua Zalo',
  hero_secondary_cta text default 'Xem bảng giá',
  hero_trust_line    text,
  -- Sứ mệnh + số liệu
  mission_text       text,
  stats              jsonb not null default '[]'::jsonb,   -- [{ "label": "Kỹ thuật viên", "value": "10+" }]
  -- SEO chung
  seo_title          text,
  seo_description    text,
  og_image_path      text,
  updated_at         timestamptz not null default now()
);
insert into massage_anyen.site_settings (id) values (1);

-- ===== Dịch vụ =====
create table massage_anyen.service_categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table massage_anyen.services (
  id                 uuid primary key default gen_random_uuid(),
  category_id        uuid references massage_anyen.service_categories(id) on delete set null,
  name               text not null,
  slug               text not null unique,
  thumbnail_path     text,
  short_description  text,
  content_html       text,
  benefits           text[] not null default '{}',
  suitable_for       text[] not null default '{}',
  process            jsonb  not null default '[]'::jsonb,  -- [{ "title": "...", "description": "..." }]
  durations          int[]  not null default '{60,90}',    -- phút
  contraindications  text,
  faqs               jsonb  not null default '[]'::jsonb,  -- [{ "question": "...", "answer": "..." }]
  is_featured        boolean not null default false,
  is_published       boolean not null default true,
  sort_order         int     not null default 0,
  seo_title          text,
  seo_description    text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index on massage_anyen.services (is_published, sort_order);

-- ===== Bảng giá (ảnh) =====
create table massage_anyen.price_lists (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  image_path    text not null,
  note          text,
  is_published  boolean not null default true,
  sort_order    int     not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ===== KTV =====
create table massage_anyen.therapists (
  id                 uuid primary key default gen_random_uuid(),
  full_name          text not null,
  avatar_path        text,
  years_experience   int check (years_experience >= 0),
  specialties        text[] not null default '{}',
  quote              text,
  story_html         text,
  certificate_paths  text[] not null default '{}',
  is_published       boolean not null default true,
  sort_order         int     not null default 0,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- ===== Đánh giá =====
create table massage_anyen.testimonials (
  id             uuid primary key default gen_random_uuid(),
  customer_name  text not null,
  rating         smallint not null default 5 check (rating between 1 and 5),
  content        text not null,
  is_published   boolean not null default true,
  sort_order     int     not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ===== Thư viện =====
create table massage_anyen.gallery_images (
  id            uuid primary key default gen_random_uuid(),
  image_path    text not null,
  caption       text,
  is_published  boolean not null default true,
  sort_order    int     not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table massage_anyen.gallery_videos (
  id              uuid primary key default gen_random_uuid(),
  video_url       text not null,          -- link Reel Facebook
  title           text,
  thumbnail_path  text,
  is_published    boolean not null default true,
  sort_order      int     not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ===== Blog =====
create table massage_anyen.post_categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table massage_anyen.posts (
  id               uuid primary key default gen_random_uuid(),
  category_id      uuid references massage_anyen.post_categories(id) on delete set null,
  author_id        uuid references massage_anyen.profiles(id) on delete set null,
  title            text not null,
  slug             text not null unique,
  excerpt          text,
  cover_path       text,
  content_html     text,
  status           massage_anyen.post_status not null default 'draft',
  published_at     timestamptz,
  seo_title        text,
  seo_description  text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index on massage_anyen.posts (status, published_at desc);

-- ===== Nhật ký =====
create table massage_anyen.activity_logs (
  id          bigint generated always as identity primary key,
  user_id     uuid references massage_anyen.profiles(id) on delete set null,
  action      text not null,      -- 'create' | 'update' | 'delete' | 'publish'
  entity      text not null,      -- 'services' | 'posts' | ...
  entity_id   text,
  summary     text,               -- "Đã cập nhật dịch vụ Massage Chân"
  created_at  timestamptz not null default now()
);

-- Gắn trigger updated_at cho mọi bảng có cột này
do $$
declare t text;
begin
  foreach t in array array['profiles','site_settings','service_categories','services','price_lists',
                           'therapists','testimonials','gallery_images','gallery_videos',
                           'post_categories','posts']
  loop
    execute format('create trigger set_updated_at before update on massage_anyen.%I
                    for each row execute function massage_anyen.set_updated_at()', t);
  end loop;
end $$;

-- ===== Quyền cho các role của PostgREST (RLS vẫn quyết định từng dòng) =====
grant select on all tables in schema massage_anyen to anon;
grant select, insert, update, delete on all tables in schema massage_anyen to authenticated, service_role;
grant usage, select on all sequences in schema massage_anyen to authenticated, service_role;
alter default privileges in schema massage_anyen grant select on tables to anon;
alter default privileges in schema massage_anyen grant select, insert, update, delete on tables to authenticated, service_role;
alter default privileges in schema massage_anyen grant usage, select on sequences to authenticated, service_role;
