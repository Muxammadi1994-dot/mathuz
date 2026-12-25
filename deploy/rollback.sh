#!/usr/bin/env sh
# Puts the previous app version back — the one deploy/update.sh remembered in deploy/.last-good before updating.
#   cd ~/mathuz && bash deploy/rollback.sh
# Only the app images change (web, worker, verifier); the database stays as it is (database changes of the newer
# version only add things, so the older app works with it). To also undo the data changes, restore the backup
# printed at the end — see docs/deploy.md ("Zaxiradan tiklash").
set -eu
cd "$(dirname "$0")/.."
C="docker compose -f deploy/docker-compose.yml --env-file deploy/.env"
envval() { sed -n "s/^[[:space:]]*$1=//p" deploy/.env 2>/dev/null | tail -n 1 | sed -e "s/^[\"']//" -e "s/[\"']\$//"; }
port="${WEB_PORT:-$(envval WEB_PORT)}"
LAST=deploy/.last-good

if [ ! -f "$LAST" ]; then
  echo "== no $LAST: nothing to go back to (deploy/update.sh writes it before every update)"
  exit 1
fi
echo "== going back to the version from $(sed -n 's/^saved //p' "$LAST") (commit $(sed -n 's/^commit //p' "$LAST"))"

n=0
voice=
while read -r kind svc id ref; do
  [ "$kind" = image ] || continue
  if ! docker image inspect "$id" > /dev/null 2>&1; then
    echo "== the saved $svc image $id is no longer on this server — cannot roll back"
    exit 1
  fi
  docker tag "$id" "$ref"
  echo "== $svc: $ref -> $id"
  [ "$svc" != voice ] || voice=voice
  n=$((n + 1))
done < "$LAST"
[ "$n" -gt 0 ] || {
  echo "== $LAST lists no images"
  exit 1
}

# --no-deps: no migrate/seed run — the database is already up to date
# shellcheck disable=SC2086 # empty when the voice was not running
$C up -d --no-build --no-deps web worker verifier $voice
echo "== waiting for the app to start"
for _ in 1 2 3 4 5 6 7 8 9 10 11 12; do
  sleep 10
  if curl -fsS --max-time 10 "http://localhost:${port:-3000}/api/health"; then
    echo
    echo "== $(date '+%F %T') ROLLBACK OK"
    backup="$(sed -n 's/^backup //p' "$LAST")"
    [ -z "$backup" ] || echo "== database backup taken before the failed update: $backup"
    echo "== the next deploy/update.sh downloads the newest version again"
    exit 0
  fi
done
$C ps -a --format '{{.Service}}: {{.Status}}'
echo "== the previous version did not answer on /api/health either"
exit 1
