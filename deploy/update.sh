#!/usr/bin/env sh
# Updates the server to the latest version: new code, prebuilt images from GitHub, restart, cleanup.
# Run it in the background so a dropped SSH connection does not stop it:
#   nohup deploy/update.sh > ~/onlinemath-update.log 2>&1 &
#   tail -f ~/onlinemath-update.log        (Ctrl+C only stops watching, not the update)
set -eu
cd "$(dirname "$0")/.."
C="docker compose -f deploy/docker-compose.yml --env-file deploy/.env"
echo "== $(date '+%F %T') update started"
if [ -f "$HOME/.ssh/mathuz_deploy" ]; then
  GIT_SSH_COMMAND="ssh -i $HOME/.ssh/mathuz_deploy" git pull --ff-only
else
  git pull --ff-only
fi
$C pull
$C up -d
# old image versions take gigabytes on a small disk
docker image prune -f >/dev/null
sleep 20
$C ps --format '{{.Service}}: {{.Status}}'
echo
curl -fsS "http://localhost:${WEB_PORT:-8080}/api/health" && echo && echo "== $(date '+%F %T') UPDATE OK"
