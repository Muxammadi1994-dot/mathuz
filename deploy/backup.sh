#!/usr/bin/env sh
# Daily database + uploaded files backup. Cron:  15 3 * * *  /opt/mathuz/deploy/backup.sh
# Restore: gunzip -c db-<date>.sql.gz | docker compose -f deploy/docker-compose.yml exec -T db psql -U mathuz mathuz
set -eu
cd "$(dirname "$0")"
DIR="${BACKUP_DIR:-/var/backups/mathuz}"
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%Y%m%d-%H%M)"
mkdir -p "$DIR"
docker compose -f docker-compose.yml --env-file .env exec -T db pg_dump -U mathuz --no-owner mathuz | gzip > "$DIR/db-$STAMP.sql.gz"
docker run --rm -v mathuz_appdata:/data:ro -v "$DIR":/backup busybox tar czf "/backup/files-$STAMP.tgz" -C /data .
find "$DIR" -type f -mtime +"$KEEP_DAYS" -delete
echo "backup ok: $DIR ($STAMP)"
