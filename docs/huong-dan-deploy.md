# Hướng dẫn deploy lên VPS (aaPanel) – spakhiemthianyen.com

Kiến trúc: Nginx (aaPanel, *Proxy Project*) → Next.js chạy bằng PM2 ở `127.0.0.1:3010` → Supabase dùng chung ở `127.0.0.1:8100`.
Ảnh trong Storage được tải qua chính tên miền (`/storage/v1/object/public/massage-anyen-media/...`), không lộ cổng Supabase.

| Thành phần | Vị trí trên VPS |
|---|---|
| Source + `.env.production` | `/www/wwwroot/massage-anyen/src` (ngoài web root, `.env` chmod 600) |
| Bản đang chạy (standalone) | `/www/wwwroot/massage-anyen/app` (bản trước: `app.old`) |
| PM2 | app `massage-anyen`, file `/www/wwwroot/massage-anyen/ecosystem.config.cjs` |
| Nginx | `/www/server/panel/vhost/nginx/spakhiemthianyen.com.conf` (bản sao lưu: `/root/spakhiemthianyen.com.conf.bak`) |
| Log build | `/www/wwwroot/massage-anyen/build.log` |

> Build **trên VPS** (Linux), không build trên Windows: thư viện xử lý ảnh `sharp` phải đúng hệ điều hành.

## Trạng thái (11/12/2026)
- [x] Source đã upload, build thành công, PM2 chạy `massage-anyen` (đã `pm2 save`, `pm2-root` tự khởi động cùng VPS).
- [x] aaPanel → Website → **Proxy Project** `spakhiemthianyen.com` + `www` → `http://127.0.0.1:3010`.
- [x] `location` ảnh Storage (chỉ GET/HEAD) đặt trong aaPanel → site → Config file → tab **Customized Configuration Files** (file chính bị aaPanel khoá và có thể bị ghi đè). Nội dung: `deploy/nginx-spakhiemthianyen.conf`.
- [x] **DNS**: tên miền mua ở P.A Việt Nam, cần thêm bản ghi `A` `@` và `www` → `157.10.200.113`.
- [x] **SSL** (cấp 11/12/2026, hết hạn 11/03/2027, aaPanel tự gia hạn), Force HTTPS đã bật: khi DNS chạy, aaPanel → Website → Proxy Project → site → **SSL** → Let's Encrypt → tích 2 tên miền → Apply → bật **Force HTTPS**.
- [ ] Kiểm tra sau deploy (cuối file).

Kiểm tra DNS: `nslookup spakhiemthianyen.com 8.8.8.8` phải ra `157.10.200.113`.

> Lưu ý: lệnh `nginx` trong PATH là bản nginx hệ thống. Nginx của aaPanel là `/www/server/nginx/sbin/nginx` (`-t` để kiểm tra, `-s reload` để nạp lại).

## Cập nhật phiên bản mới
1. Trên máy dev, đóng gói source (không kèm `node_modules`, `.next`, `.git`, `.env.local`) thành `massage-anyen-src.tgz` có thư mục gốc `src/`, kèm `src/.env.production`:
   ```bash
   NEXT_PUBLIC_SITE_URL=https://spakhiemthianyen.com
   NEXT_PUBLIC_MEDIA_URL=https://spakhiemthianyen.com
   NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:8100
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<giống .env.local>
   NEXT_PUBLIC_SUPABASE_SCHEMA=massage_anyen
   ```
2. aaPanel → Files → `/www/wwwroot/massage-anyen/` → upload file `.tgz`.
3. Terminal:
   ```bash
   cd /www/wwwroot/massage-anyen && rm -rf src && tar -xzf massage-anyen-src.tgz && chmod 600 src/.env.production
   bash src/deploy/vps-build.sh > build.log 2>&1; tail -5 build.log
   ```
   Script `deploy/vps-build.sh` tự `npm ci`, build, thay thư mục `app`, khởi động lại PM2 và in mã HTTP của app.
4. Lỗi thì quay lại bản trước: `cd /www/wwwroot/massage-anyen && rm -rf app && mv app.old app && pm2 restart massage-anyen`.

## Kiểm tra sau deploy
- `https://spakhiemthianyen.com` mở được, có ổ khoá HTTPS, `www` cũng chạy.
- `/admin` → đăng nhập → sửa thử 1 dịch vụ → web cập nhật ngay; upload thử 1 ảnh → ảnh hiện qua tên miền.
- `/sitemap.xml`, `/robots.txt` đúng tên miền.
- Gắn link website lên Facebook fanpage; khai báo Google Search Console (gửi sitemap) và Google Business Profile.
