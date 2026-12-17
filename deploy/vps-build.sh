#!/usr/bin/env bash
# Chạy TRÊN VPS: build từ source và (khởi động lại) app bằng PM2.
#   Source: /www/wwwroot/massage-anyen/src  (có .env.production)
#   App chạy: /www/wwwroot/massage-anyen/app (bản standalone)
set -euo pipefail
BASE=/www/wwwroot/massage-anyen
cd "$BASE/src"
test -f .env.production || { echo "Thiếu $BASE/src/.env.production"; exit 1; }
npm ci --no-audit --no-fund
npm run build
rm -rf "$BASE/app.new" && mkdir -p "$BASE/app.new"
cp -r .next/standalone/. "$BASE/app.new/"
cp -r .next/static "$BASE/app.new/.next/static"
cp -r public "$BASE/app.new/public"
rm -rf "$BASE/app.old"; [ -d "$BASE/app" ] && mv "$BASE/app" "$BASE/app.old"
mv "$BASE/app.new" "$BASE/app"
cp deploy/ecosystem.config.cjs "$BASE/ecosystem.config.cjs"
if pm2 describe massage-anyen >/dev/null 2>&1; then
  pm2 restart massage-anyen --update-env
else
  pm2 start "$BASE/ecosystem.config.cjs"
fi
pm2 save
sleep 3
curl -s -o /dev/null -w "App tại 127.0.0.1:3010 trả về HTTP %{http_code}\n" http://127.0.0.1:3010/
