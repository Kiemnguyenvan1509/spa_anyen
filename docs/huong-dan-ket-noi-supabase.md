# Hướng dẫn kết nối Supabase để chạy thử trên localhost

Trạng thái hiện tại (đã làm sẵn):

- Schema **`massage_anyen`**: 12 bảng, 43 policy, đã có thông tin spa + 6 dịch vụ.
- Bucket ảnh **`massage-anyen-media`** (công khai, tối đa 5MB/ảnh).
- Code đã trỏ sẵn tới schema này (`NEXT_PUBLIC_SUPABASE_SCHEMA=massage_anyen` trong `.env.local`).

Còn **2 bước** cần làm, và **1 bước** tạo tài khoản quản trị.

> **Thông tin thực tế trên VPS 157.10.200.113 (đã kiểm tra 11/12/2026):**
> - Supabase chạy bằng docker compose tên `sbshared` tại **`/opt/supabase-shared`** (không phải `~/supabase/docker`).
> - Gateway là **Envoy** (`sbshared-envoy`), chỉ mở `127.0.0.1:8100` → dùng SSH tunnel; API và Studio cùng ở `http://localhost:8100`.
> - **Bước 1 đã làm xong**: dòng 338 `.env` thành `PGRST_DB_SCHEMAS=public,graphql_public,massage_anyen`, bản cũ lưu ở `.env.bak-20261211-massage`, container `rest` đã được tạo lại.
> - Các khách hàng khác (vd. `miratylia`) kết nối thẳng Postgres bằng role riêng, không qua REST, nên không bị ảnh hưởng.

---

## Bước 1 – Cho API (PostgREST) nhìn thấy schema `massage_anyen`

Supabase chỉ mở qua API những schema được khai báo trong biến `PGRST_DB_SCHEMAS`. Chưa khai báo thì website sẽ báo lỗi kiểu *"The schema must be one of the following: …"*.

1. SSH vào VPS:
   ```bash
   ssh <user>@<ip-vps>
   ```
2. Vào thư mục chạy Supabase bằng docker (thường là `~/supabase/docker`, là nơi có file `docker-compose.yml` và `.env`):
   ```bash
   cd ~/supabase/docker
   ```
3. Xem dòng cấu hình hiện tại:
   ```bash
   grep -n "PGRST_DB_SCHEMAS" .env docker-compose.yml
   ```
   Thường bạn sẽ thấy dạng:
   ```
   PGRST_DB_SCHEMAS=public,storage,graphql_public,huyhoa,miratylia,phamkhiem
   ```
4. Mở `.env` và **thêm `,massage_anyen` vào cuối dòng đó** (không có dấu cách):
   ```bash
   nano .env
   ```
   ```
   PGRST_DB_SCHEMAS=public,storage,graphql_public,huyhoa,miratylia,phamkhiem,massage_anyen
   ```
   Lưu: `Ctrl+O`, `Enter`, thoát: `Ctrl+X`.

   > Nếu `grep` cho thấy giá trị được ghi thẳng trong `docker-compose.yml` (mục `rest:` → `environment:`) chứ không phải trong `.env`, thì sửa ở `docker-compose.yml`.
5. Tạo lại container `rest` để nhận cấu hình mới (`restart` thường **không** đọc lại `.env`):
   ```bash
   docker compose up -d --force-recreate rest
   ```
6. Kiểm tra ngay trên VPS (thay `<ANON_KEY>` bằng giá trị `ANON_KEY` trong file `.env`):
   ```bash
   curl -s "http://localhost:8000/rest/v1/site_settings?select=spa_name" \
     -H "apikey: <ANON_KEY>" \
     -H "Accept-Profile: massage_anyen"
   ```
   Kết quả đúng: `[{"spa_name":"Massage Khiếm Thị An Yên"}]`

   (Cổng `8000` là cổng Kong mặc định. Nếu bạn đổi cổng, xem `KONG_HTTP_PORT` trong `.env`.)

---

## Bước 2 – Điền `.env.local` trên máy để chạy localhost

File `.env.local` ở thư mục gốc dự án đã có sẵn, chỉ cần điền 2 dòng:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SUPABASE_SCHEMA=massage_anyen
```

### 2.1. `NEXT_PUBLIC_SUPABASE_URL` – địa chỉ API (Kong), KHÔNG phải địa chỉ Studio

Studio (`localhost:8100`) chỉ là giao diện quản trị; website cần địa chỉ **API**. Chọn 1 trong 3 cách:

| Trường hợp | Giá trị điền |
|---|---|
| API đã có tên miền/HTTPS (xem `API_EXTERNAL_URL` hoặc `SUPABASE_PUBLIC_URL` trong `.env` trên VPS) | `https://api.ten-mien-cua-ban` |
| Cổng 8000 của VPS mở ra ngoài | `http://<ip-vps>:8000` |
| Cổng 8000 chỉ mở nội bộ VPS (an toàn nhất) → dùng SSH tunnel như đang làm với Studio | `http://localhost:8000` |

Với cách thứ 3, mở thêm tunnel cho cổng 8000 (giữ cửa sổ này mở khi chạy thử). Nếu bạn đang mở Studio bằng lệnh `ssh -L 8100:…`, chỉ cần thêm `-L 8000:localhost:8000` vào cùng lệnh, ví dụ:
```powershell
ssh -L 8100:localhost:<cong-studio> -L 8000:localhost:8000 <user>@<ip-vps>
```

Kiểm tra từ máy bạn: mở `http://localhost:8000/rest/v1/` trên trình duyệt. Nếu thấy thông báo JSON (kể cả báo thiếu apikey) là đã thông.

### 2.2. `NEXT_PUBLIC_SUPABASE_ANON_KEY` – khóa công khai

Lấy **một trong hai** chỗ:
- Trên VPS: `grep ANON_KEY ~/supabase/docker/.env`
- Hoặc Studio → **Project Settings → API** → mục **anon / public**.

> ⚠️ Chỉ dùng **anon key**. Tuyệt đối **không** dùng `SERVICE_ROLE_KEY` cho website, vì key đó bỏ qua toàn bộ phân quyền.

### 2.3. Chạy lại

Next.js chỉ đọc `.env.local` lúc khởi động, nên phải tắt và chạy lại:
```powershell
npm run dev
```

**Cách biết đã kết nối thành công:** mở `http://localhost:3000`:
- Còn thấy mục **"Đội ngũ kỹ thuật viên"** và **"Khách hàng nói gì"** (tên Minh Tuấn, Thu Hà…) → vẫn đang chạy **dữ liệu mẫu** (chưa đọc được `.env.local`).
- Hai mục đó **biến mất** (vì database chưa có KTV/đánh giá) → website **đang đọc dữ liệu thật** từ Supabase ✅.
- Nếu trang lỗi, xem terminal đang chạy `npm run dev`: dòng `[queries] …` sẽ ghi lý do (sai URL, chưa mở schema ở Bước 1…).

---

## Bước 3 – Tạo tài khoản quản trị CMS

1. Studio → **Authentication → Users → Add user → Create new user**: nhập email + mật khẩu, **tích "Auto Confirm User"**.
2. Studio → **SQL Editor**, chạy (thay email):
   ```sql
   insert into massage_anyen.profiles (id, full_name, role)
   select id, 'Chủ spa', 'admin'
   from auth.users
   where email = 'email-cua-ban@gmail.com';
   ```
   Kết quả phải là `INSERT 0 1`. Nếu `INSERT 0 0` → email gõ sai hoặc user chưa được tạo.
3. Mở `http://localhost:3000/admin` → đăng nhập bằng email/mật khẩu vừa tạo.

> Vì Supabase dùng chung, user của các dự án khác vẫn đăng nhập được hệ thống Auth, nhưng **không vào được CMS An Yên** nếu không có dòng trong `massage_anyen.profiles`. Đó là lý do không dùng trigger tự tạo profile.

---

## Gặp lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách sửa |
|---|---|---|
| `The schema must be one of the following…` | Chưa làm Bước 1 | Thêm `massage_anyen` vào `PGRST_DB_SCHEMAS`, recreate `rest` |
| `permission denied for schema massage_anyen` | Thiếu quyền | Chạy lại 3 dòng `grant …` ở cuối `supabase/migrations/20261211000001_init_schema.sql` |
| Web vẫn hiện dữ liệu mẫu | Chưa điền/đọc `.env.local` | Kiểm tra 2 dòng đã điền, tắt và chạy lại `npm run dev` |
| `fetch failed` / `ECONNREFUSED` | Sai URL API hoặc tunnel cổng 8000 chưa mở | Xem mục 2.1 |
| Đăng nhập báo "chưa được cấp quyền" | Chưa insert vào `massage_anyen.profiles` | Làm lại Bước 3.2 |
| Upload ảnh lỗi | Ảnh > 5MB hoặc không phải JPG/PNG/WEBP | Nén ảnh rồi upload lại |
