# Hướng dẫn deploy lên VPS (aaPanel) với tên miền thật

**Mô hình:** Nginx (aaPanel, HTTPS) → Next.js chạy bằng PM2 ở `127.0.0.1:3010`.
Next.js gọi Supabase **nội bộ** qua `127.0.0.1:8100` (gateway Envoy của `sbshared`).
Ảnh Storage được Nginx chuyển tiếp qua chính tên miền: `https://<tên-miền>/storage/v1/object/public/massage-anyen-media/...`.

## 0. Điều kiện trước khi deploy
- [ ] Đã mua tên miền (hiện `massagekhiemthianyen.com` **chưa được đăng ký**).
- [ ] Trỏ DNS: bản ghi `A` cho `@` và `www` → `157.10.200.113`. Kiểm tra: `nslookup massagekhiemthianyen.com 8.8.8.8`.
- [x] VPS đã có Node.js v22.23.5 và PM2 7.1.2, cổng 3010 đang trống (kiểm tra 11/12/2026).

## 1. Tạo website trong aaPanel
aaPanel → Website → **Add site** → domain `massagekhiemthianyen.com` + `www.massagekhiemthianyen.com`, PHP: *Pure static*.
→ tab **SSL** → Let's Encrypt → tích cả 2 tên miền → Apply → bật **Force HTTPS**.

## 2. Build bản production (trên máy dev, khi đang mở SSH tunnel cổng 8100)
Tạo file `.env.production`:
```bash
NEXT_PUBLIC_SITE_URL=https://massagekhiemthianyen.com
NEXT_PUBLIC_MEDIA_URL=https://massagekhiemthianyen.com
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:8100
NEXT_PUBLIC_SUPABASE_ANON_KEY=<giống .env.local>
NEXT_PUBLIC_SUPABASE_SCHEMA=massage_anyen
```
Chạy (Git Bash): `bash deploy/build-release.sh` → tạo `massage-anyen-release.tgz`.

## 3. Upload & chạy trên VPS
1. aaPanel → Files → `/www/wwwroot/massagekhiemthianyen.com/` → upload `massage-anyen-release.tgz`.
2. Terminal:
   ```bash
   cd /www/wwwroot/massagekhiemthianyen.com
   rm -rf app && tar -xzf massage-anyen-release.tgz
   pm2 start ecosystem.config.cjs && pm2 save && pm2 startup
   curl -sI http://127.0.0.1:3010 | head -1     # phải ra HTTP/1.1 200
   ```

## 4. Cấu hình Nginx
aaPanel → Website → site → **Config**: dán nội dung `deploy/nginx-massagekhiemthianyen.conf` vào trong khối `server { ... }` của cổng 443 (thay cho `location /` mặc định) → Save.

## 5. Kiểm tra sau deploy
- `https://massagekhiemthianyen.com` mở được, có ổ khoá HTTPS, ảnh hiện đủ.
- `https://massagekhiemthianyen.com/admin` → đăng nhập → sửa thử 1 dịch vụ → web cập nhật ngay.
- `https://massagekhiemthianyen.com/sitemap.xml` liệt kê đủ trang.
- Đổi link website trên Facebook fanpage, khai báo Google Search Console + Google Business Profile.

## Cập nhật phiên bản sau này
Build lại `massage-anyen-release.tgz` → upload → `rm -rf app && tar -xzf ... && pm2 restart massage-anyen`.
