#!/usr/bin/env bash
# Backup website Massage Khiếm Thị An Yên (chạy TRÊN VPS bằng cron, quyền root).
# Mỗi lần chạy tạo 1 file: /www/backup/spa_anyen/massage-anyen-YYYYmmdd-HHMMSS.tar gồm:
#   db-massage_anyen.sql.gz      – toàn bộ schema massage_anyen (cấu trúc + dữ liệu + quyền)
#   storage-meta.sql.gz          – dòng storage.buckets / storage.objects của bucket massage-anyen-media
#   storage-massage-anyen-media.tar.gz – file ảnh thật trong bucket
#   config.tar.gz                – .env.production, webhook secret, PM2, cấu hình Nginx của site
#   INFO.txt                     – thời gian, commit đang chạy, dung lượng
# Chỉ đụng tới dữ liệu của An Yên, không backup schema của khách hàng khác trên Supabase dùng chung.
# Code không cần backup: nằm trên GitHub.
set -euo pipefail
umask 077

BACKUP_ROOT=${BACKUP_ROOT:-/www/backup/spa_anyen}
KEEP_DAYS=${KEEP_DAYS:-14}            # giữ backup trong bao nhiêu ngày
APP_BASE=/www/massage-anyen
SCHEMA=massage_anyen
BUCKET=massage-anyen-media
DB_CONTAINER=${DB_CONTAINER:-sbshared-db}
SITE=spakhiemthianyen.com

log() { echo "[$(date '+%F %T')] $*"; }

mkdir -p "$BACKUP_ROOT"
exec 9>"$BACKUP_ROOT/.massage-anyen.lock"
flock -n 9 || { log "Đang có tiến trình backup khác, bỏ qua."; exit 0; }

TS=$(date +%Y%m%d-%H%M%S)
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
log "=== Bắt đầu backup $TS"

# 1. Database: chỉ schema massage_anyen
docker exec "$DB_CONTAINER" pg_dump -U postgres -d postgres --schema="$SCHEMA" \
  | gzip -9 > "$WORK/db-$SCHEMA.sql.gz"
log "DB: $(du -h "$WORK/db-$SCHEMA.sql.gz" | cut -f1)"

# 2. Metadata Storage của bucket (để khôi phục ảnh đúng đường dẫn)
docker exec -i "$DB_CONTAINER" psql -U postgres -d postgres -v ON_ERROR_STOP=1 -At <<SQL | gzip -9 > "$WORK/storage-meta.sql.gz"
\pset tuples_only on
-- Chỉ lấy cột thường (bỏ cột generated như path_tokens), để file khôi phục chạy được trên mọi phiên bản Storage
select '-- storage.buckets';
select format('insert into storage.buckets (%s) select %s from json_populate_record(null::storage.buckets, %L) on conflict (id) do nothing;', c.cols, c.cols, row_to_json(b))
  from storage.buckets b,
       (select string_agg(quote_ident(column_name), ', ' order by ordinal_position) cols
          from information_schema.columns
         where table_schema = 'storage' and table_name = 'buckets' and is_generated = 'NEVER') c
 where b.id = '$BUCKET';
select '-- storage.objects';
select format('insert into storage.objects (%s) select %s from json_populate_record(null::storage.objects, %L) on conflict do nothing;', c.cols, c.cols, row_to_json(o))
  from storage.objects o,
       (select string_agg(quote_ident(column_name), ', ' order by ordinal_position) cols
          from information_schema.columns
         where table_schema = 'storage' and table_name = 'objects' and is_generated = 'NEVER') c
 where o.bucket_id = '$BUCKET';
SQL
OBJECTS=$(docker exec "$DB_CONTAINER" psql -U postgres -d postgres -At -c "select count(*) from storage.objects where bucket_id = '$BUCKET'")
log "Storage metadata: $OBJECTS file"

# 3. File ảnh trong bucket (Supabase Storage lưu trên ổ đĩa, thư mục mount /var/lib/storage)
STORAGE_CONTAINER=$(docker ps --format '{{.Names}}' | grep -E '^sbshared-storage' | head -1 || true)
STORAGE_SRC=""
if [ -n "$STORAGE_CONTAINER" ]; then
  STORAGE_SRC=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/var/lib/storage"}}{{.Source}}{{end}}{{end}}' "$STORAGE_CONTAINER")
fi
BUCKET_DIR=""
if [ -n "$STORAGE_SRC" ] && [ -d "$STORAGE_SRC" ]; then
  BUCKET_DIR=$(find "$STORAGE_SRC" -maxdepth 3 -type d -name "$BUCKET" | head -1)
fi
if [ -n "$BUCKET_DIR" ]; then
  tar -czf "$WORK/storage-$BUCKET.tar.gz" -C "$(dirname "$BUCKET_DIR")" "$BUCKET"
  log "Ảnh: $(du -h "$WORK/storage-$BUCKET.tar.gz" | cut -f1) từ $BUCKET_DIR"
elif [ "$OBJECTS" = "0" ]; then
  log "Ảnh: bucket chưa có file nào (đang dùng ảnh mẫu từ Unsplash)"
else
  log "CẢNH BÁO: có $OBJECTS file trong bucket nhưng không tìm thấy thư mục lưu ảnh – kiểm tra container storage"
fi

# 4. Cấu hình riêng của site
CONFIG_ITEMS=()
for f in "$APP_BASE/shared" "$APP_BASE/ecosystem.config.cjs" "$APP_BASE/auto-deploy.sh" "$APP_BASE/webhook-server.cjs"; do
  [ -e "$f" ] && CONFIG_ITEMS+=("$f")
done
while IFS= read -r f; do CONFIG_ITEMS+=("$f"); done < <(find /www/server/panel/vhost/nginx -path "*$SITE*" 2>/dev/null)
tar -czf "$WORK/config.tar.gz" --absolute-names "${CONFIG_ITEMS[@]}" 2>/dev/null || true
log "Cấu hình: ${#CONFIG_ITEMS[@]} mục"

# 5. Thông tin + đóng gói
{
  echo "Backup: $TS"
  echo "Commit đang chạy: $(git -C "$APP_BASE/src" log -1 --format='%h %s' 2>/dev/null || echo 'không rõ')"
  echo "Số file ảnh trong bucket: $OBJECTS"
  ls -la "$WORK"
} > "$WORK/INFO.txt"
for f in "$WORK"/*.gz; do gzip -t "$f"; done
OUT="$BACKUP_ROOT/massage-anyen-$TS.tar"
tar -cf "$OUT.part" -C "$WORK" .
mv "$OUT.part" "$OUT"
chmod 600 "$OUT"
log "Xong: $OUT ($(du -h "$OUT" | cut -f1))"

# 6. Xoá backup cũ hơn KEEP_DAYS ngày
DELETED=$(find "$BACKUP_ROOT" -maxdepth 1 -name 'massage-anyen-*.tar' -mtime +"$KEEP_DAYS" -print -delete | wc -l)
log "Đã xoá $DELETED backup cũ hơn $KEEP_DAYS ngày. Hiện có $(ls "$BACKUP_ROOT"/massage-anyen-*.tar | wc -l) bản."
