# Kế hoạch kỹ thuật – Website Massage Khiếm Thị An Yên

> Phạm vi: website công khai (tiếng Việt) + trang quản trị CMS cho chủ spa.
> Hạ tầng: VPS riêng, Supabase tự host (Postgres + Auth + Storage + Studio).
> Đặt lịch: chỉ qua Zalo (không có form đặt lịch, không lưu lịch hẹn).

---

## 1. Kiến trúc tổng quan

```
                    ┌────────────────────── VPS ──────────────────────┐
Khách truy cập ──▶  │  Caddy / Nginx (HTTPS, reverse proxy)            │
                    │     ├── massagekhiemthianyen.com  ─▶ Next.js app │  (website + /admin)
                    │     └── api.massagekhiemthianyen.com ─▶ Kong     │  (Supabase API: auth, rest, storage)
                    │                                                  │
                    │  Supabase (docker compose)                       │
                    │     Postgres · GoTrue (Auth) · PostgREST ·       │
                    │     Storage (+ imgproxy) · Studio (KHÔNG public) │
                    └──────────────────────────────────────────────────┘
```

- **Một ứng dụng Next.js duy nhất** chứa cả website công khai và CMS (`/admin`). Đỡ phải deploy hai app.
- **Trang công khai render tĩnh + cache.** Khi chủ spa bấm "Lưu" trong CMS, server action gọi `revalidateTag()`, trang cập nhật ngay mà không phải build lại.
- **Supabase Studio** chỉ dành cho lập trình viên. Không mở ra internet: truy cập qua SSH tunnel, hoặc giới hạn IP và đặt basic auth.
- Trước khi mua tên miền: chạy tạm bằng IP của VPS hoặc một subdomain miễn phí (ví dụ `sslip.io`).

## 2. Công nghệ

| Lớp | Lựa chọn | Ghi chú |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | `output: "standalone"` để chạy trong Docker |
| UI | **Tailwind CSS v4 + shadcn/ui** | shadcn dùng nhiều cho CMS (form, table, dialog) |
| Font | `next/font`: Lora (tiêu đề) + Be Vietnam Pro (nội dung) | Cả hai có subset `vietnamese` |
| Supabase client | `@supabase/supabase-js` + `@supabase/ssr` | Session lưu bằng cookie, chạy được trong Server Components |
| Form | react-hook-form + zod | Dùng chung schema zod cho client và server action |
| Soạn thảo nội dung | **Tiptap** | Lưu HTML, khi hiển thị thì lọc qua `sanitize-html` |
| Kéo thả sắp xếp | dnd-kit | Sắp thứ tự dịch vụ, ảnh, KTV |
| Thông báo | sonner (toast) | |
| Lightbox ảnh | yet-another-react-lightbox | Trang Thư viện, Bảng giá |
| Chất lượng code | ESLint, Prettier, `supabase gen types` | Sinh type TS từ database |
| Deploy | Docker + docker compose, Caddy | Caddy tự cấp HTTPS khi có tên miền |

## 3. Cấu trúc thư mục

```
massagekhiemthianyen.com/
├── docs/                         # tài liệu (file này, prompt Stitch…)
├── supabase/
│   ├── migrations/
│   │   ├── 20261211000001_init_schema.sql
│   │   ├── 20261211000002_rls_policies.sql
│   │   └── 20261211000003_storage.sql
│   └── seed.sql                  # dữ liệu mẫu: 6 dịch vụ, thông tin liên hệ…
├── public/                       # favicon, logo tĩnh, og-image mặc định
├── src/
│   ├── app/
│   │   ├── (site)/               # ===== WEBSITE CÔNG KHAI =====
│   │   │   ├── layout.tsx        # Header, Footer, nút Zalo/Gọi nổi
│   │   │   ├── page.tsx          # Trang chủ
│   │   │   ├── dich-vu/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── bang-gia/page.tsx
│   │   │   ├── doi-ngu-ktv/page.tsx
│   │   │   ├── thu-vien/page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   └── lien-he/page.tsx
│   │   ├── admin/                # ===== CMS =====
│   │   │   ├── dang-nhap/page.tsx
│   │   │   ├── quen-mat-khau/page.tsx
│   │   │   └── (dashboard)/
│   │   │       ├── layout.tsx    # Sidebar + topbar, kiểm tra quyền admin
│   │   │       ├── page.tsx      # Tổng quan
│   │   │       ├── dich-vu/      # page.tsx (list), moi/page.tsx, [id]/page.tsx
│   │   │       ├── bang-gia/
│   │   │       ├── ktv/
│   │   │       ├── danh-gia/
│   │   │       ├── thu-vien/
│   │   │       ├── bai-viet/     # list, moi, [id]
│   │   │       ├── banner/
│   │   │       ├── thong-tin/    # liên hệ, giờ mở cửa, SEO chung
│   │   │       └── tai-khoan/
│   │   ├── auth/callback/route.ts  # xử lý link đặt lại mật khẩu
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ui/                   # shadcn
│   │   ├── site/                 # Hero, ServiceCard, TherapistCard, ZaloButton,
│   │   │                         # FloatingContact, PriceListViewer, Gallery…
│   │   └── admin/                # Sidebar, DataTable, ImageUploader, RichTextEditor,
│   │                             # SortableList, PublishToggle, ConfirmDialog…
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── server.ts         # createServerClient (cookies)
│   │   │   ├── client.ts         # createBrowserClient
│   │   │   └── middleware.ts     # refresh session
│   │   ├── queries/              # ĐỌC dữ liệu cho website (có cache tag)
│   │   │   ├── settings.ts  services.ts  price-lists.ts  therapists.ts
│   │   │   ├── testimonials.ts  gallery.ts  posts.ts
│   │   ├── actions/              # GHI dữ liệu từ CMS (server actions)
│   │   │   ├── services.ts  price-lists.ts  therapists.ts  …
│   │   ├── validations/          # zod schema cho từng bảng
│   │   ├── storage.ts            # upload, xóa, lấy URL công khai
│   │   ├── slugify.ts            # bỏ dấu tiếng Việt → slug
│   │   ├── contact.ts            # zaloLink(), telLink(), messengerLink()
│   │   ├── sanitize.ts           # lọc HTML từ Tiptap
│   │   └── seo.ts                # build metadata, JSON-LD LocalBusiness
│   ├── types/database.types.ts   # sinh bằng `supabase gen types`
│   └── middleware.ts             # chặn /admin nếu chưa đăng nhập
├── Dockerfile
├── docker-compose.yml            # service web (Next.js) + Caddy
├── Caddyfile
├── .env.example
└── package.json
```

**Quy ước:**
- URL tiếng Việt không dấu (`/dich-vu`, `/bang-gia`…), tốt cho SEO trong nước.
- **Đọc** dữ liệu ở `lib/queries` (Server Components). **Ghi** dữ liệu ở `lib/actions` (server actions, luôn validate bằng zod, kiểm tra quyền rồi gọi `revalidateTag`).
- Không dùng `service_role` key trong app. CMS ghi bằng session của người đăng nhập, quyền do RLS quyết định.

## 4. Thiết kế database

### 4.1 Sơ đồ quan hệ

```
auth.users 1──1 profiles
service_categories 1──n services
post_categories    1──n posts      n──1 profiles (author)
site_settings      (1 dòng duy nhất)
price_lists, therapists, testimonials, gallery_images, gallery_videos  (bảng độc lập)
activity_logs      n──1 profiles
```

### 4.2 Các bảng

| Bảng | Mục đích | Cột chính |
|---|---|---|
| `profiles` | Tài khoản quản trị | `id` (= auth.users.id), `full_name`, `role` (`admin`/`editor`) |
| `site_settings` | Thông tin chung, liên hệ, giờ mở cửa, banner, SEO. **1 dòng** | xem SQL |
| `service_categories` | Massage / Trị liệu / Dân gian | `name`, `slug`, `sort_order` |
| `services` | 6 dịch vụ (có thể thêm) | `name`, `slug`, `thumbnail_path`, `short_description`, `content_html`, `benefits[]`, `suitable_for[]`, `process` (jsonb), `durations[]`, `contraindications`, `faqs` (jsonb), `is_featured`, `is_published`, `sort_order`, SEO |
| `price_lists` | Ảnh bảng giá | `title`, `image_path`, `note`, `is_published`, `sort_order` |
| `therapists` | Đội ngũ KTV | `full_name`, `avatar_path`, `years_experience`, `specialties[]`, `quote`, `story_html`, `certificate_paths[]`, `is_published`, `sort_order` |
| `testimonials` | Đánh giá khách | `customer_name`, `rating` (1–5), `content`, `is_published`, `sort_order` |
| `gallery_images` | Thư viện ảnh | `image_path`, `caption`, `is_published`, `sort_order` |
| `gallery_videos` | Reels Facebook | `video_url`, `title`, `thumbnail_path`, `is_published`, `sort_order` |
| `post_categories` | Danh mục blog | `name`, `slug`, `sort_order` |
| `posts` | Bài viết | `title`, `slug`, `excerpt`, `cover_path`, `content_html`, `status` (`draft`/`published`), `published_at`, `author_id`, SEO |
| `activity_logs` | "Cập nhật gần đây" ở Dashboard | `user_id`, `action`, `entity`, `entity_id`, `summary`, `created_at` |

Quy ước chung: khóa chính `uuid`, có `created_at`/`updated_at` (trigger tự cập nhật); ảnh lưu **đường dẫn trong Storage** (`*_path`), URL tạo ở tầng app.

### 4.3 SQL – Schema (`20261211000001_init_schema.sql`)

```sql
create extension if not exists unaccent;

-- ===== Kiểu dữ liệu =====
create type public.user_role   as enum ('admin', 'editor');
create type public.post_status as enum ('draft', 'published');

-- ===== Trigger updated_at =====
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ===== profiles =====
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  role        public.user_role not null default 'editor',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Tự tạo profile khi tạo user trong Studio
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger on_auth_user_created
  after insert on auth.users for each row execute function public.handle_new_user();

-- ===== site_settings (1 dòng) =====
create table public.site_settings (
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
insert into public.site_settings (id) values (1);

-- ===== Dịch vụ =====
create table public.service_categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.services (
  id                 uuid primary key default gen_random_uuid(),
  category_id        uuid references public.service_categories(id) on delete set null,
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
create index on public.services (is_published, sort_order);

-- ===== Bảng giá (ảnh) =====
create table public.price_lists (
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
create table public.therapists (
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
create table public.testimonials (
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
create table public.gallery_images (
  id            uuid primary key default gen_random_uuid(),
  image_path    text not null,
  caption       text,
  is_published  boolean not null default true,
  sort_order    int     not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table public.gallery_videos (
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
create table public.post_categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.posts (
  id               uuid primary key default gen_random_uuid(),
  category_id      uuid references public.post_categories(id) on delete set null,
  author_id        uuid references public.profiles(id) on delete set null,
  title            text not null,
  slug             text not null unique,
  excerpt          text,
  cover_path       text,
  content_html     text,
  status           public.post_status not null default 'draft',
  published_at     timestamptz,
  seo_title        text,
  seo_description  text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index on public.posts (status, published_at desc);

-- ===== Nhật ký =====
create table public.activity_logs (
  id          bigint generated always as identity primary key,
  user_id     uuid references public.profiles(id) on delete set null,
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
    execute format('create trigger set_updated_at before update on public.%I
                    for each row execute function public.set_updated_at()', t);
  end loop;
end $$;
```

### 4.4 SQL – Phân quyền RLS (`20261211000002_rls_policies.sql`)

Nguyên tắc:
- **Khách (anon):** chỉ **đọc** dữ liệu đang hiển thị (`is_published = true`, bài viết `published`).
- **Người đã đăng nhập có trong `profiles`:** đọc và ghi toàn bộ nội dung.
- **Chỉ `admin`:** quản lý `profiles` (phân quyền người khác).

```sql
create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid());
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Dùng security definer để policy trên chính bảng profiles không bị đệ quy
create or replace function public.my_role()
returns public.user_role language sql stable security definer set search_path = '' as $$
  select role from public.profiles where id = auth.uid();
$$;

-- Bật RLS cho tất cả bảng
alter table public.profiles           enable row level security;
alter table public.site_settings      enable row level security;
alter table public.service_categories enable row level security;
alter table public.services           enable row level security;
alter table public.price_lists        enable row level security;
alter table public.therapists         enable row level security;
alter table public.testimonials       enable row level security;
alter table public.gallery_images     enable row level security;
alter table public.gallery_videos     enable row level security;
alter table public.post_categories    enable row level security;
alter table public.posts              enable row level security;
alter table public.activity_logs      enable row level security;

-- ---- Đọc công khai ----
create policy "public read" on public.site_settings      for select using (true);
create policy "public read" on public.service_categories for select using (true);
create policy "public read" on public.post_categories    for select using (true);
create policy "public read" on public.services       for select using (is_published or public.is_staff());
create policy "public read" on public.price_lists    for select using (is_published or public.is_staff());
create policy "public read" on public.therapists     for select using (is_published or public.is_staff());
create policy "public read" on public.testimonials   for select using (is_published or public.is_staff());
create policy "public read" on public.gallery_images for select using (is_published or public.is_staff());
create policy "public read" on public.gallery_videos for select using (is_published or public.is_staff());
create policy "public read" on public.posts for select
  using ((status = 'published' and published_at <= now()) or public.is_staff());

-- ---- Ghi: nhân viên CMS ----
do $$
declare t text;
begin
  foreach t in array array['service_categories','services','price_lists','therapists','testimonials',
                           'gallery_images','gallery_videos','post_categories','posts']
  loop
    execute format('create policy "staff insert" on public.%I for insert to authenticated with check (public.is_staff())', t);
    execute format('create policy "staff update" on public.%I for update to authenticated using (public.is_staff()) with check (public.is_staff())', t);
    execute format('create policy "staff delete" on public.%I for delete to authenticated using (public.is_staff())', t);
  end loop;
end $$;

create policy "staff update" on public.site_settings
  for update to authenticated using (public.is_staff()) with check (public.is_staff());

-- ---- profiles ----
create policy "read own or admin" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
create policy "update own name" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid() and role = public.my_role());  -- không tự nâng quyền
create policy "admin manage" on public.profiles for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---- activity_logs ----
create policy "staff read"   on public.activity_logs for select to authenticated using (public.is_staff());
create policy "staff insert" on public.activity_logs for insert to authenticated
  with check (public.is_staff() and user_id = auth.uid());
```

### 4.5 SQL – Storage (`20261211000003_storage.sql`)

Một bucket công khai `media`, chia thư mục theo loại nội dung:

```
media/
├── site/          logo, ảnh banner, og-image
├── services/
├── price-lists/
├── therapists/    ảnh chân dung + chứng chỉ
├── gallery/
└── posts/         ảnh bìa + ảnh trong bài
```

```sql
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880,                    -- 5 MB
        array['image/jpeg','image/png','image/webp','image/avif']);

create policy "public read media"  on storage.objects for select using (bucket_id = 'media');
create policy "staff upload media" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_staff());
create policy "staff update media" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_staff());
create policy "staff delete media" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_staff());
```

- Tên file khi upload: `{thư-mục}/{uuid}.{ext}`, để tránh trùng tên và lỗi ký tự tiếng Việt.
- Trước khi upload, **nén và resize ảnh ở trình duyệt** (tối đa 1920px, WebP) bằng `browser-image-compression`. Ảnh chụp từ điện thoại của chủ spa thường 5–10 MB.
- Khi xóa hoặc thay ảnh trong CMS, server action xóa luôn file cũ trong Storage.
- Hiển thị bằng `next/image`, khai báo `remotePatterns` là domain API Supabase.

## 5. Luồng dữ liệu và cache

```
CMS (form) ──server action──▶ zod validate ──▶ Supabase (RLS kiểm tra quyền)
                                   │
                                   ├─▶ ghi activity_logs
                                   └─▶ revalidateTag('services')   ← trang công khai cập nhật ngay

Website (Server Component) ──▶ lib/queries/services.ts
                                   unstable_cache / fetch tag 'services'
```

Các cache tag: `settings`, `services`, `price-lists`, `therapists`, `testimonials`, `gallery`, `posts`.
`site_settings` dùng ở header và footer mọi trang, nên khi đổi thông tin liên hệ cần revalidate `layout`.

## 6. Xác thực và bảo mật

- **Tắt đăng ký công khai:** `GOTRUE_DISABLE_SIGNUP=true` trong `.env` của Supabase. Tài khoản chủ spa tạo trong Studio, rồi đặt `role = 'admin'` trong bảng `profiles`.
- `middleware.ts` refresh session và chuyển hướng `/admin/*` về `/admin/dang-nhap` nếu chưa đăng nhập. Layout `(dashboard)` kiểm tra lại `is_staff` ở server.
- **Supabase tự host phải đổi các giá trị mặc định:** `JWT_SECRET`, `ANON_KEY`, `SERVICE_ROLE_KEY`, `POSTGRES_PASSWORD`, `DASHBOARD_USERNAME/PASSWORD`. Cấu hình SMTP để gửi mail quên mật khẩu.
- App chỉ dùng `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Không đưa `service_role` key vào app.
- HTML từ Tiptap luôn qua `sanitize-html` trước khi render.
- Không mở cổng Postgres (5432) và Studio ra internet. Firewall (ufw) chỉ mở 22, 80, 443.

## 7. SEO

- `generateMetadata` cho mỗi trang, lấy SEO từ DB, có giá trị mặc định từ `site_settings`.
- JSON-LD: `LocalBusiness` / `HealthAndBeautyBusiness` (địa chỉ, giờ mở cửa, số điện thoại) ở layout; `Service` ở trang dịch vụ; `BlogPosting` ở bài viết.
- Sinh `sitemap.ts` động từ `services` và `posts`; thêm `robots.ts` (chặn `/admin`).
- Ảnh có `alt` tiếng Việt: trường `caption` hoặc tên dịch vụ.

## 8. Biến môi trường (`.env.example`)

```bash
NEXT_PUBLIC_SITE_URL=http://<ip-vps>:3000          # đổi thành https://massagekhiemthianyen.com khi có tên miền
NEXT_PUBLIC_SUPABASE_URL=http://<ip-vps>:8000      # Kong của Supabase tự host
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## 9. Deploy lên VPS

1. Supabase chạy bằng docker compose chính thức (đã có sẵn). Chạy các file migration bằng `psql` hoặc SQL Editor trong Studio.
2. Next.js build thành image Docker (`output: "standalone"`), chạy cạnh Supabase, nối chung docker network.
3. Caddy làm reverse proxy. Khi có tên miền: `massagekhiemthianyen.com` → web, `api.massagekhiemthianyen.com` → Kong, HTTPS tự động.
4. **Sao lưu:** cron chạy `pg_dump` hằng ngày, kèm backup thư mục volume Storage, giữ 7–14 bản. Nên đẩy thêm một bản ra ngoài VPS.
5. Sau khi lên tên miền: đổi link website trên Facebook (hiện đang trỏ tới tên miền cũ đã chết), khai báo Google Search Console và Google Business Profile.

## 10. Lộ trình thực hiện

| Giai đoạn | Việc | Kết quả |
|---|---|---|
| **0. Thiết kế** | Tạo giao diện bằng Google Stitch theo `prompt-google-stitch.md` | Mockup được khách duyệt |
| **1. Nền tảng** | Khởi tạo Next.js, Tailwind, shadcn, font; chạy migration; seed dữ liệu; kết nối Supabase; sinh types | App chạy, đọc được DB |
| **2. Website công khai** | Layout + Header/Footer + nút Zalo nổi → Trang chủ → Dịch vụ → Bảng giá → KTV → Thư viện → Blog → Liên hệ | Website đầy đủ với dữ liệu mẫu |
| **3. CMS** | Đăng nhập, middleware → Thông tin & banner → Dịch vụ → Bảng giá → KTV/Đánh giá → Thư viện → Bài viết → Dashboard | Chủ spa tự sửa được toàn bộ nội dung |
| **4. SEO & hoàn thiện** | Metadata, JSON-LD, sitemap; kiểm tra Lighthouse, độ truy cập; test trên điện thoại | Lighthouse ≥ 90 |
| **5. Deploy** | Docker, Caddy, backup; chạy thử bằng IP; nhập nội dung thật | Bàn giao, hướng dẫn chủ spa dùng CMS |
| **6. Tên miền** | Mua tên miền, trỏ DNS, HTTPS, cập nhật Facebook, Search Console | Website chính thức |
