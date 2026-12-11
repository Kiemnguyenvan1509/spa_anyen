# Tự động deploy mỗi khi push lên GitHub (webhook)

```
git push (nhánh main)
   └─▶ GitHub gửi webhook (có chữ ký HMAC bằng secret)
         └─▶ https://spakhiemthianyen.com/hooks/deploy  (Nginx)
               └─▶ webhook-server.cjs (PM2, 127.0.0.1:9010) kiểm tra chữ ký
                     └─▶ auto-deploy.sh: git fetch + reset về origin/main → vps-build.sh (npm ci, build, thay app, pm2 restart)
```

- Repo: `github.com/Kiemnguyenvan1509/spa_anyen`, nhánh `main`. Push nhánh khác **không** deploy.
- Build lỗi → dừng, web **vẫn chạy bản cũ** (thư mục `app` chỉ bị thay khi build xong). Web chỉ gián đoạn vài giây lúc PM2 khởi động lại.
- Push liên tiếp trong lúc đang build → chỉ build thêm **1 lần** nữa với code mới nhất.
- Nội dung khách sửa trong trang admin nằm trong Supabase, **không bị ảnh hưởng** khi deploy.

| File | Vai trò |
|---|---|
| `deploy/webhook-server.cjs` | Nhận webhook, kiểm tra chữ ký `X-Hub-Signature-256`, chỉ nhận `push` vào `main` |
| `deploy/auto-deploy.sh` | Lấy code mới, chép `.env.production`, gọi `vps-build.sh` |
| `deploy/vps-build.sh` | Build và chuyển sang bản mới |
| VPS `/www/massage-anyen/shared/` | `.env.production` và `webhook-secret` (chmod 600, **không** nằm trong git) |
| VPS `/www/massage-anyen/deploy.log` | Nhật ký mọi lần deploy |

---

## Bước 0. Đẩy code mới nhất lên GitHub
Các file `deploy/webhook-server.cjs`, `deploy/auto-deploy.sh`, `deploy/vps-build.sh` phải có trên GitHub trước:
```bash
git add -A && git commit -m "Thêm auto-deploy qua webhook" && git push origin main
```

## Bước 1. Cho VPS quyền đọc repo (Deploy key – chỉ đọc)
Terminal VPS (aaPanel → Terminal):
```bash
ssh-keygen -t ed25519 -f /root/.ssh/spa_anyen_deploy -N "" -C "vps-deploy spa_anyen"
cat >> /root/.ssh/config <<'EOF'
Host github-spa-anyen
    HostName github.com
    User git
    IdentityFile /root/.ssh/spa_anyen_deploy
    IdentitiesOnly yes
EOF
ssh-keyscan github.com >> /root/.ssh/known_hosts
cat /root/.ssh/spa_anyen_deploy.pub      # copy dòng này
```
GitHub → repo `spa_anyen` → **Settings → Deploy keys → Add deploy key**: dán khoá vừa copy, tên `VPS spakhiemthianyen`, **KHÔNG** tích *Allow write access* → Add key.

Kiểm tra: `ssh -T git@github-spa-anyen` → phải ra *"Hi Kiemnguyenvan1509/spa_anyen! You've successfully authenticated…"*.

## Bước 2. Chuyển thư mục source trên VPS sang git
```bash
cd /www/massage-anyen
mkdir -p shared && mv src/.env.production shared/ && chmod 600 shared/.env.production
mv src src.tar-old
git clone git@github-spa-anyen:Kiemnguyenvan1509/spa_anyen.git src
cp src/deploy/auto-deploy.sh src/deploy/webhook-server.cjs . && chmod 700 auto-deploy.sh
openssl rand -hex 32 > shared/webhook-secret && chmod 600 shared/webhook-secret
bash auto-deploy.sh 2>&1 | tail -5        # thử deploy bằng tay, cuối cùng phải ra "HTTP 200"
pm2 start webhook-server.cjs --name massage-anyen-webhook && pm2 save
```
Chạy được rồi thì xoá bản cũ: `rm -rf src.tar-old massage-anyen-src.tgz`.

## Bước 3. Mở đường dẫn webhook trên Nginx
aaPanel → Website → Proxy Project → `spakhiemthianyen.com` → **Config file**, thêm vào giữa `#SERVER-BLOCK START` và `#SERVER-BLOCK END` (cạnh khối Storage đã có):
```nginx
    # Webhook GitHub → auto-deploy
    location = /hooks/deploy {
        limit_except POST { deny all; }
        proxy_pass http://127.0.0.1:9010;
        client_max_body_size 5m;
    }
```
Save, rồi kiểm tra: `/www/server/nginx/sbin/nginx -t && /www/server/nginx/sbin/nginx -s reload`.
Thử: `curl -s -X POST https://spakhiemthianyen.com/hooks/deploy` → phải ra `Bad signature`.

## Bước 4. Tạo webhook trên GitHub
Lấy secret: `cat /www/massage-anyen/shared/webhook-secret`.

GitHub → repo → **Settings → Webhooks → Add webhook**:
| Ô | Giá trị |
|---|---|
| Payload URL | `https://spakhiemthianyen.com/hooks/deploy` |
| Content type | `application/json` |
| Secret | chuỗi vừa `cat` ở trên |
| SSL verification | Enable |
| Which events | **Just the push event** |
| Active | ✔ |

Bấm **Add webhook**. GitHub gửi ngay 1 sự kiện *ping*: vào tab **Recent Deliveries** phải thấy mã **200** và nội dung `pong`.

## Bước 5. Thử
Sửa nhỏ 1 dòng (ví dụ trong README), commit và `git push`. Trên VPS:
```bash
tail -f /www/massage-anyen/deploy.log
```
Thấy `BẮT ĐẦU deploy` → log build → `KẾT THÚC deploy (exit 0) THÀNH CÔNG` sau khoảng 1–3 phút.

---

## Vận hành
- **Xem lịch sử deploy:** `tail -100 /www/massage-anyen/deploy.log`; GitHub → Settings → Webhooks → Recent Deliveries.
- **Deploy lại bằng tay** (không cần push): `bash /www/massage-anyen/auto-deploy.sh`.
- **Quay lại bản trước** khi bản mới chạy nhưng có lỗi giao diện:
  `cd /www/massage-anyen && rm -rf app && mv app.old app && pm2 restart massage-anyen`
  (nên `git revert` commit lỗi rồi push, để lần deploy sau không đưa lỗi trở lại).
- **Đổi `.env.production`:** sửa `/www/massage-anyen/shared/.env.production` rồi chạy `bash /www/massage-anyen/auto-deploy.sh` (biến `NEXT_PUBLIC_*` được gắn lúc build).
- **Sửa chính `auto-deploy.sh` hoặc `webhook-server.cjs`:** 2 file này chạy từ bản copy ngoài `src`, nên sau khi push phải chép lại bằng tay:
  `cd /www/massage-anyen && cp src/deploy/auto-deploy.sh src/deploy/webhook-server.cjs . && pm2 restart massage-anyen-webhook`.
- **Đổi secret:** tạo secret mới (`openssl rand -hex 32 > shared/webhook-secret`), `pm2 restart massage-anyen-webhook`, rồi cập nhật ô Secret trên GitHub.

## Bảo mật
- Webhook chỉ chạy khi chữ ký HMAC-SHA256 khớp secret; người ngoài gọi URL sẽ nhận `401`.
- Server webhook chỉ lắng nghe `127.0.0.1`, đi ra ngoài qua Nginx/HTTPS.
- Deploy key chỉ có quyền **đọc** đúng 1 repo này.
- Không commit `.env.production`, `webhook-secret` (đã có trong `.gitignore` / nằm ngoài repo).
