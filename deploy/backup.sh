#!/usr/bin/env sh
# Nightly backup: the database + uploaded files (books, the auth key; not the audio cache — it is re-generated).
# Cron (crontab -e):
#   15 3 * * * cd $HOME/mathuz && sh deploy/backup.sh >> $HOME/mathuz-backup.log 2>&1
# Settings (all optional) in deploy/.env:
#   BACKUP_DIR=/var/backups/mathuz      where the copies are kept (if not writable: ~/mathuz-backups)
#   KEEP_DAYS=14                        older copies are deleted (also off-site)
#   BACKUP_RCLONE_REMOTE=gdrive:mathuz  off-site copy with rclone (install + `rclone config` once on the server)
#   BACKUP_SCP_TARGET=user@host:/path   off-site copy to another server over SSH (key login must work)
#   BACKUP_SSH_KEY=/root/.ssh/backup    optional key for BACKUP_SCP_TARGET
# Restore: see docs/deploy.md ("Zaxiradan tiklash").
set -eu
cd "$(dirname "$0")"
C="docker compose -f docker-compose.yml --env-file .env"
envval() { sed -n "s/^[[:space:]]*$1=//p" .env 2>/dev/null | tail -n 1 | sed -e "s/^[\"']//" -e "s/[\"']\$//"; }
fail() {
  sh ./notify.sh "BACKUP FAILED: $*"
  exit 1
}

DIR="${BACKUP_DIR:-$(envval BACKUP_DIR)}"
DIR="${DIR:-/var/backups/mathuz}"
if ! mkdir -p "$DIR" 2>/dev/null || [ ! -w "$DIR" ]; then DIR="$HOME/mathuz-backups" && mkdir -p "$DIR"; fi
KEEP_DAYS="${KEEP_DAYS:-$(envval KEEP_DAYS)}"
KEEP_DAYS="${KEEP_DAYS:-14}"
RCLONE_REMOTE="${BACKUP_RCLONE_REMOTE:-$(envval BACKUP_RCLONE_REMOTE)}"
SCP_TARGET="${BACKUP_SCP_TARGET:-$(envval BACKUP_SCP_TARGET)}"
SSH_KEY="${BACKUP_SSH_KEY:-$(envval BACKUP_SSH_KEY)}"
STAMP="$(date +%Y%m%d-%H%M)"
DB_FILE="$DIR/db-$STAMP.sql.gz"
FILES_FILE="$DIR/files-$STAMP.tgz"

# database (a dump is complete only with pg_dump's closing line — sh has no pipefail)
if ! $C exec -T db pg_dump -U mathuz --no-owner mathuz | gzip > "$DB_FILE" ||
  ! gunzip -c "$DB_FILE" | tail -n 5 | grep -q 'PostgreSQL database dump complete'; then
  rm -f "$DB_FILE"
  fail "database dump did not complete"
fi

# files: postgres:16 is already on the server (Docker Hub is not reachable, so nothing may be pulled)
if ! docker run --rm --pull never --entrypoint tar -v mathuz_appdata:/data:ro -v "$DIR":/backup postgres:16 \
  czf "/backup/files-$STAMP.tgz" --exclude=./audio-cache -C /data .; then
  rm -f "$FILES_FILE"
  fail "files archive failed (database dump is fine: $DB_FILE)"
fi

find "$DIR" -maxdepth 1 -type f \( -name 'db-*.sql.gz' -o -name 'files-*.tgz' -o -name 'pre-update-*.sql.gz' \) \
  -mtime +"$KEEP_DAYS" -delete
echo "$(date '+%F %T') backup ok: $DB_FILE $(du -h "$DB_FILE" | cut -f1), $FILES_FILE $(du -h "$FILES_FILE" | cut -f1)"

# off-site copies (a disk failure would otherwise take the backups with it)
offsite_ok=1
if [ -n "$RCLONE_REMOTE" ]; then
  if command -v rclone >/dev/null 2>&1 &&
    rclone copy "$DB_FILE" "$RCLONE_REMOTE" && rclone copy "$FILES_FILE" "$RCLONE_REMOTE"; then
    rclone delete "$RCLONE_REMOTE" --min-age "${KEEP_DAYS}d" \
      --include 'db-*.sql.gz' --include 'files-*.tgz' || true
    echo "off-site copy ok: $RCLONE_REMOTE"
  else
    offsite_ok=0
    sh ./notify.sh "BACKUP: copy to $RCLONE_REMOTE failed (is rclone installed and configured?)"
  fi
fi
if [ -n "$SCP_TARGET" ]; then
  host="${SCP_TARGET%%:*}"
  path="${SCP_TARGET#*:}"
  [ "$path" != "$SCP_TARGET" ] || path=.
  set -- -o BatchMode=yes -o ConnectTimeout=20 -o StrictHostKeyChecking=accept-new
  if [ -n "$SSH_KEY" ]; then set -- "$@" -i "$SSH_KEY"; fi
  # shellcheck disable=SC2029 # the path is meant to be expanded here
  if ssh "$@" "$host" "mkdir -p '$path'" && scp -q "$@" "$DB_FILE" "$FILES_FILE" "$host:$path/"; then
    # shellcheck disable=SC2029
    ssh "$@" "$host" "find '$path' -maxdepth 1 -type f \\( -name 'db-*.sql.gz' -o -name 'files-*.tgz' \\) -mtime +$KEEP_DAYS -delete" || true
    echo "off-site copy ok: $SCP_TARGET"
  else
    offsite_ok=0
    sh ./notify.sh "BACKUP: copy to $SCP_TARGET failed (does SSH key login work?)"
  fi
fi
[ "$offsite_ok" = 1 ]
