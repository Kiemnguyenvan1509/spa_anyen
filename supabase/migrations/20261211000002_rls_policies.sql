-- Phân quyền RLS: khách chỉ đọc nội dung đang hiển thị, nhân viên CMS được ghi
create or replace function massage_anyen.is_staff()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from massage_anyen.profiles where id = auth.uid());
$$;

create or replace function massage_anyen.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from massage_anyen.profiles where id = auth.uid() and role = 'admin');
$$;

-- Dùng security definer để policy trên chính bảng profiles không bị đệ quy
create or replace function massage_anyen.my_role()
returns massage_anyen.user_role language sql stable security definer set search_path = '' as $$
  select role from massage_anyen.profiles where id = auth.uid();
$$;

-- Bật RLS cho tất cả bảng
alter table massage_anyen.profiles           enable row level security;
alter table massage_anyen.site_settings      enable row level security;
alter table massage_anyen.service_categories enable row level security;
alter table massage_anyen.services           enable row level security;
alter table massage_anyen.price_lists        enable row level security;
alter table massage_anyen.therapists         enable row level security;
alter table massage_anyen.testimonials       enable row level security;
alter table massage_anyen.gallery_images     enable row level security;
alter table massage_anyen.gallery_videos     enable row level security;
alter table massage_anyen.post_categories    enable row level security;
alter table massage_anyen.posts              enable row level security;
alter table massage_anyen.activity_logs      enable row level security;

-- ---- Đọc công khai ----
create policy "public read" on massage_anyen.site_settings      for select using (true);
create policy "public read" on massage_anyen.service_categories for select using (true);
create policy "public read" on massage_anyen.post_categories    for select using (true);
create policy "public read" on massage_anyen.services       for select using (is_published or massage_anyen.is_staff());
create policy "public read" on massage_anyen.price_lists    for select using (is_published or massage_anyen.is_staff());
create policy "public read" on massage_anyen.therapists     for select using (is_published or massage_anyen.is_staff());
create policy "public read" on massage_anyen.testimonials   for select using (is_published or massage_anyen.is_staff());
create policy "public read" on massage_anyen.gallery_images for select using (is_published or massage_anyen.is_staff());
create policy "public read" on massage_anyen.gallery_videos for select using (is_published or massage_anyen.is_staff());
create policy "public read" on massage_anyen.posts for select
  using ((status = 'published' and published_at <= now()) or massage_anyen.is_staff());

-- ---- Ghi: nhân viên CMS ----
do $$
declare t text;
begin
  foreach t in array array['service_categories','services','price_lists','therapists','testimonials',
                           'gallery_images','gallery_videos','post_categories','posts']
  loop
    execute format('create policy "staff insert" on massage_anyen.%I for insert to authenticated with check (massage_anyen.is_staff())', t);
    execute format('create policy "staff update" on massage_anyen.%I for update to authenticated using (massage_anyen.is_staff()) with check (massage_anyen.is_staff())', t);
    execute format('create policy "staff delete" on massage_anyen.%I for delete to authenticated using (massage_anyen.is_staff())', t);
  end loop;
end $$;

create policy "staff update" on massage_anyen.site_settings
  for update to authenticated using (massage_anyen.is_staff()) with check (massage_anyen.is_staff());

-- ---- profiles ----
create policy "read own or admin" on massage_anyen.profiles for select to authenticated
  using (id = auth.uid() or massage_anyen.is_admin());
create policy "update own name" on massage_anyen.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid() and role = massage_anyen.my_role());  -- không tự nâng quyền
create policy "admin manage" on massage_anyen.profiles for all to authenticated
  using (massage_anyen.is_admin()) with check (massage_anyen.is_admin());

-- ---- activity_logs ----
create policy "staff read"   on massage_anyen.activity_logs for select to authenticated using (massage_anyen.is_staff());
create policy "staff insert" on massage_anyen.activity_logs for insert to authenticated
  with check (massage_anyen.is_staff() and user_id = auth.uid());
