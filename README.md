# Website Massage Khiếm Thị An Yên

Next.js 16 (App Router) + Tailwind CSS 4 + Supabase tự host. Giao diện theo thiết kế Google Stitch (`stitch_massage_khi_m_th_an_y_n_website/`), kế hoạch kỹ thuật ở `docs/ke-hoach-ky-thuat.md`.

Website thật: https://spakhiemthianyen.com — deploy: `docs/huong-dan-deploy.md`, tự deploy khi push GitHub: `docs/huong-dan-auto-deploy.md`.

## Chạy thử trên máy

```bash
npm install
npm run dev        # http://localhost:3000
```

Chưa có `.env.local` → website chạy bằng **dữ liệu mẫu** (`src/lib/data/demo.ts`), trang `/admin` bị khoá.

## Kết nối Supabase trên VPS

1. Trong SQL Editor của Supabase Studio, chạy lần lượt:
   - `supabase/migrations/20261211000001_init_schema.sql`
   - `supabase/migrations/20261211000002_rls_policies.sql`
   - `supabase/migrations/20261211000003_storage.sql`
   - `supabase/seed.sql` (thông tin spa + 6 dịch vụ)
   - Nội dung MẪU (ảnh Unsplash, khách thay qua CMS): `supabase/seed-demo-content.sql`, `supabase/seed-demo-content-2.sql`
     (bài giới thiệu dịch vụ, 4 KTV có chữ "(mẫu)", 16 ảnh thư viện, 8 bài blog)

   Mọi bảng nằm trong **schema `massage_anyen`** (Supabase dùng chung nhiều khách hàng). Bucket ảnh: `massage-anyen-media`.
2. Cho PostgREST thấy schema: trong `.env` của Supabase docker thêm `massage_anyen` vào `PGRST_DB_SCHEMAS`, rồi khởi động lại service `rest`.
3. Tạo tài khoản chủ spa: Studio → Authentication → Add user. Sau đó cấp quyền (không có trigger tự tạo, để user của dự án khác không vào được CMS):
   ```sql
   insert into massage_anyen.profiles (id, full_name, role)
   select id, 'Chủ spa', 'admin' from auth.users where email = 'email-cua-chu-spa';
   ```
4. Copy `.env.example` thành `.env.local`, điền `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Nên đặt `GOTRUE_DISABLE_SIGNUP=true` nếu các dự án khác không cần tự đăng ký.

## Cấu trúc chính

| Đường dẫn | Nội dung |
|---|---|
| `src/app/(site)/` | Website công khai: trang chủ, dịch vụ, bảng giá, KTV, thư viện, blog, liên hệ |
| `src/app/admin/` | CMS: đăng nhập, tổng quan, thông tin & banner, dịch vụ, bảng giá, tài khoản |
| `src/lib/queries.ts` | Đọc dữ liệu (có cache tag) |
| `src/lib/actions/` | Server actions ghi dữ liệu từ CMS (gọi `updateTag` để web cập nhật ngay) |
| `src/proxy.ts` | Làm mới phiên đăng nhập, chặn `/admin` |
| `supabase/` | Migration SQL + seed |

## Trạng thái

- [x] Website công khai đủ 7 trang + chi tiết dịch vụ/bài viết, sitemap, robots, JSON-LD
- [x] CMS: đăng nhập, tổng quan, Thông tin & Banner & giờ mở cửa, Dịch vụ (thêm/sửa/xoá/ẩn), Bảng giá (upload ảnh), đổi mật khẩu
- [ ] CMS: Đội ngũ KTV, Đánh giá khách hàng, Thư viện, Bài viết (trình soạn thảo)
- [ ] Dockerfile + Caddy để deploy lên VPS
