#!/usr/bin/env bash
# Chạy TRÊN VPS (do plugin WebHook aaPanel "spa-anyen-deploy" gọi, hoặc chạy tay): lấy code mới nhất từ GitHub rồi build + khởi động lại.
# Bản cài đặt nằm ở /www/wwwroot/massage-anyen/auto-deploy.sh (copy từ file này, ngoài thư mục src).
# Build lỗi thì dừng lại, web vẫn chạy bản cũ (vps-build.sh chỉ thay thư mục app khi build xong).
set -euo pipefail
BASE=/www/wwwroot/massage-anyen
BRANCH=main
cd "$BASE/src"
git fetch --quiet origin "$BRANCH"
git reset --hard "origin/$BRANCH"
echo "Commit: $(git log -1 --format='%h %s (%an)')"
cp "$BASE/shared/.env.production" .env.production
chmod 600 .env.production
bash deploy/vps-build.sh
