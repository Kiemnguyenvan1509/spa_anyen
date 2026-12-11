-- Storage: bucket massage-media công khai, chỉ nhân viên CMS được upload/xoá
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('massage-anyen-media', 'massage-anyen-media', true, 5242880,                    -- 5 MB
        array['image/jpeg','image/png','image/webp','image/avif']);

create policy "massage_anyen: public read"  on storage.objects for select using (bucket_id = 'massage-anyen-media');
create policy "massage_anyen: staff upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'massage-anyen-media' and massage_anyen.is_staff());
create policy "massage_anyen: staff update" on storage.objects for update to authenticated
  using (bucket_id = 'massage-anyen-media' and massage_anyen.is_staff());
create policy "massage_anyen: staff delete" on storage.objects for delete to authenticated
  using (bucket_id = 'massage-anyen-media' and massage_anyen.is_staff());
