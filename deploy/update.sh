#!/usr/bin/env sh
# Updates the server to the latest version: new code, prebuilt images from GitHub, restart, cleanup.
# Run it in the background so a dropped SSH connection does not stop it:
#   nohup deploy/update.sh > ~/update.log 2>&1 &
#   tail -f ~/update.log        (Ctrl+C only stops watching, not the update)
set -eu
cd "$(dirname "$0")/.."
C="docker compose -f deploy/docker-compose.yml --env-file deploy/.env"
echo "== $(date '+%F %T') update started"
if [ -f "$HOME/.ssh/mathuz_deploy" ]; then
  GIT_SSH_COMMAND="ssh -i $HOME/.ssh/mathuz_deploy" git pull --ff-only
else
  git pull --ff-only
fi
echo "== code: $(git log --oneline -1)"

# Only our own images are pulled (from GitHub). postgres/caddy are already on the server, and Docker Hub
# is often unreachable from here — pulling them made the whole update fail.
# A slow or dropped download is retried; --quiet keeps the log readable.
ok=0
for attempt in 1 2 3 4 5; do
  echo "== pulling app images (attempt $attempt)"
  if $C pull --quiet web verifier; then ok=1; break; fi
  sleep $((attempt * 15))
done
if [ "$ok" != 1 ]; then
  echo "== could not download the new images; the site keeps running the previous version"
  exit 1
fi

$C up -d --no-build
# old image versions take gigabytes on a small disk
docker image prune -f >/dev/null
echo "== waiting for the database update (migrate + seed) and the app to start"
sleep 30
$C ps -a --format '{{.Service}}: {{.Status}}'
echo
curl -fsS "http://localhost:${WEB_PORT:-8080}/api/health" && echo && echo "== $(date '+%F %T') UPDATE OK"
