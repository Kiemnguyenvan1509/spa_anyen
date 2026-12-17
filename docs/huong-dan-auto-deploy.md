# Tự động deploy mỗi khi push lên GitHub (plugin WebHook aaPanel)

```
git push  ─▶  GitHub webhook  ─▶  https://157.10.200.113:25100/hook?access_key=…  (plugin WebHook aaPanel)
                                     └─▶ hook "spa-anyen-deploy" chạy /www/wwwroot/massage-anyen/auto-deploy.sh
                                           └─▶ git fetch + reset về origin/main → deploy/vps-build.sh (npm ci, build, thay app, pm2 restart)
```

- Quản lý và xem log: aaPanel → **App Store → WebHook** → dòng `spa-anyen-deploy` → **Log** / **Test** (chạy deploy ngay).
- Script của hook (có khoá `flock` để 2 lần push liền nhau không build chồng):
  ```bash
  #!/bin/bash
  echo "===== $(date '+%F %T') Deploy Spa An Yen ====="
  flock -n /tmp/massage-anyen-deploy.lock bash /www/wwwroot/massage-anyen/auto-deploy.sh || echo "Dang co lan deploy khac chay hoac deploy loi - xem cac dong phia tren"
  ```
- Build lỗi → dừng, web **vẫn chạy bản cũ** (thư mục `app` chỉ bị thay khi build xong). Web gián đoạn vài giây lúc PM2 khởi động lại.
- Push nhánh nào cũng kích hoạt, nhưng script luôn lấy code **nhánh `main`**.
- Nội dung khách sửa trong admin nằm trong Supabase, không bị ảnh hưởng khi deploy.

## GitHub
Repo `Kiemnguyenvan1509/spa_anyen` → **Settings → Webhooks**: Payload URL = địa chỉ lấy ở aaPanel (**View key**), Content type `application/json`, chỉ sự kiện **push**. Kiểm tra ở tab **Recent Deliveries** (mã 200).

> Địa chỉ có chứa `access_key`: ai có địa chỉ này đều kích hoạt được một lần deploy lại (không sửa được code). Không chia sẻ; lộ thì vào aaPanel xoá hook, tạo lại và cập nhật GitHub.

## Vận hành
- **Deploy tay:** bấm **Test** trong plugin, hoặc Terminal: `bash /www/wwwroot/massage-anyen/auto-deploy.sh 2>&1 | tail -5`.
- **Quay lại bản trước:** `cd /www/wwwroot/massage-anyen && rm -rf app && mv app.old app && pm2 restart massage-anyen` (rồi `git revert` commit lỗi và push).
- **Đổi `.env.production`:** sửa `/www/wwwroot/massage-anyen/shared/.env.production` rồi deploy lại (biến `NEXT_PUBLIC_*` được gắn lúc build).
- **Sửa `deploy/auto-deploy.sh`:** hook chạy bản copy ngoài `src`, nên sau khi push phải chép lại:
  `cp /www/wwwroot/massage-anyen/src/deploy/auto-deploy.sh /www/wwwroot/massage-anyen/`.
