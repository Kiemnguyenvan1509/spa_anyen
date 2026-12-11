#!/usr/bin/env bash
# Chạy trên máy dev: build bản production và đóng gói để upload lên VPS.
# Yêu cầu: .env.production có NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_MEDIA_URL = https://<tên miền>,
#          NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:8100 (server gọi Supabase nội bộ trên VPS)
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
npm run build
rm -rf release && mkdir -p release/app
cp -r .next/standalone/. release/app/
cp -r .next/static release/app/.next/static
cp -r public release/app/public
cp deploy/ecosystem.config.cjs release/
tar -czf massage-anyen-release.tgz -C release .
echo "Đã tạo massage-anyen-release.tgz"
