#!/usr/bin/env sh
# Updates the server to the latest version: new code, prebuilt images from GitHub, restart, cleanup.
# Run it in the background so a dropped SSH connection does not stop it:
#   cd ~/mathuz && nohup bash deploy/update.sh > ~/update.log 2>&1 &
#   tail -f ~/update.log        (Ctrl+C only stops watching, not the update)
# Every run is also appended to ~/mathuz-update.log (kept even if the command is started twice).
# Safe by design — whenever a step fails, the site keeps (or gets back) the previous version:
#   1. the running version is remembered (deploy/.last-good) and its images kept (tag :rollback)
#   2. new images are downloaded — on failure nothing changes
#   3. the database is backed up — on failure nothing changes
#   4. the new version starts; if it does not become healthy, deploy/rollback.sh puts the previous one back
set -eu
cd "$(dirname "$0")/.."
C="docker compose -f deploy/docker-compose.yml --env-file deploy/.env"

if [ "${MATHUZ_UPDATE_STAGE:-}" != 2 ] && [ -z "${MATHUZ_UPDATE_LOGGED:-}" ]; then
  # only one update at a time (the lock goes away by itself when the update ends, even if it is killed)
  if command -v flock >/dev/null 2>&1; then
    exec 9> "${TMPDIR:-/tmp}/mathuz-update.lock"
    if ! flock -n 9; then
      echo "== another update is still running — follow it with: tail -f ~/mathuz-update.log"
      exit 1
    fi
  fi
  # every update is also appended to its own log, so starting a second one cannot wipe the first one's output
  MATHUZ_UPDATE_LOGGED=1 sh deploy/update.sh "$@" 2>&1 | tee -a "$HOME/mathuz-update.log"
  exit 0
fi

if [ "${MATHUZ_UPDATE_STAGE:-}" != 2 ]; then
  echo "== $(date '+%F %T') update started"
  prev_commit="$(git rev-parse --short HEAD)"
  if [ -f "$HOME/.ssh/mathuz_deploy" ]; then
    GIT_SSH_COMMAND="ssh -i $HOME/.ssh/mathuz_deploy" git pull --ff-only
  else
    git pull --ff-only
  fi
  echo "== code: $(git log --oneline -1)"
  # continue with the just-pulled version of this script (it may have new steps)
  MATHUZ_UPDATE_STAGE=2 MATHUZ_PREV_COMMIT="$prev_commit" exec sh deploy/update.sh "$@"
fi

# a value from deploy/.env (the file is only read, never executed)
envval() { sed -n "s/^[[:space:]]*$1=//p" deploy/.env 2>/dev/null | tail -n 1 | sed -e "s/^[\"']//" -e "s/[\"']\$//"; }
# the app images of this server; the Uzbek voice only when it is switched on (COMPOSE_PROFILES=voice)
IMAGES="web verifier"
case ",${COMPOSE_PROFILES:-$(envval COMPOSE_PROFILES)}," in *,voice,*) IMAGES="$IMAGES voice" ;; esac
port="${WEB_PORT:-$(envval WEB_PORT)}"
health() { curl -fsS --max-time 10 "http://localhost:${port:-3000}/api/health"; }
fail() {
  echo "== $(date '+%F %T') $*"
  sh deploy/notify.sh "UPDATE FAILED: $*" >/dev/null
  exit 1
}

# 1. remember what runs now — only a healthy version is worth going back to
if [ -z "$($C ps -q web 2>/dev/null)" ]; then
  echo "== the site is not running yet: nothing to remember for a rollback"
elif health >/dev/null 2>&1; then
  tmp=deploy/.last-good.tmp
  {
    echo "# written by deploy/update.sh — the version deploy/rollback.sh goes back to"
    echo "saved $(date '+%F %T')"
    echo "commit ${MATHUZ_PREV_COMMIT:-unknown}"
  } > "$tmp"
  for svc in $IMAGES; do
    cid="$($C ps -q "$svc" 2>/dev/null | head -n 1)"
    [ -n "$cid" ] || continue
    id="$(docker inspect -f '{{.Image}}' "$cid")"
    ref="$(docker inspect -f '{{.Config.Image}}' "$cid")"
    echo "image $svc $id $ref" >> "$tmp"
    # a tagged image is not "dangling", so `docker image prune` below keeps it for a rollback
    docker tag "$id" "${ref%:*}:rollback"
  done
  mv "$tmp" deploy/.last-good
  echo "== current version remembered for a rollback (deploy/.last-good, commit ${MATHUZ_PREV_COMMIT:-?})"
else
  echo "== the running version is not healthy: keeping the older rollback point in deploy/.last-good"
fi

# 2. only our own images are pulled (from GitHub). postgres/caddy are already on the server, and Docker Hub
# is often unreachable from here — pulling them made the whole update fail.
# A slow or dropped download is retried; --quiet keeps the log readable.
# BUILD_ON_SERVER=1 (env or deploy/.env): build the images here from the pulled code instead — for when GitHub
# cannot build them (Actions minutes used up, outage). Slower (10–20 min) and not gated by CI.
build_here="${BUILD_ON_SERVER:-$(envval BUILD_ON_SERVER)}"
# building the web image needs ~4.5 GB of RAM: on a smaller server shared with other sites it pushes everything
# into swap and the whole machine (MindTown too) stops answering. Refuse unless there is room (or FORCE_BUILD=1).
if [ "$build_here" = 1 ] && [ "${FORCE_BUILD:-}" != 1 ]; then
  avail_mb=$(awk '/MemAvailable/ {print int($2/1024)}' /proc/meminfo 2>/dev/null || echo 0)
  if [ "${avail_mb:-0}" -lt 6000 ]; then
    fail "BUILD_ON_SERVER needs about 6 GB of free memory, only ${avail_mb} MB is free; building here would freeze the server (and the other sites on it). Build the images on GitHub instead (see docs/SERVER.md). FORCE_BUILD=1 overrides."
  fi
fi
ok=0
for attempt in 1 2 3 4 5; do
  if [ "$build_here" = 1 ]; then
    echo "== building app images on this server (attempt $attempt; takes 10–20 minutes)"
    if $C build web verifier; then
      ok=1
      break
    fi
  else
    echo "== pulling app images (attempt $attempt)"
    if $C pull --quiet web verifier; then
      ok=1
      break
    fi
  fi
  sleep $((attempt * 15))
done
[ "$ok" = 1 ] || fail "could not get the new images; the site keeps running the previous version"
# the voice is optional: without its new image the site is still updated (an older voice keeps running, or the
# browser reads the lessons). It is always downloaded, never built here.
case "$IMAGES" in *voice*)
  if ! $C pull --quiet voice && ! $C pull --quiet voice; then
    echo "== WARNING: could not download the voice image (mathuz-tts); going on without updating the voice"
    COMPOSE_PROFILES="$(echo "${COMPOSE_PROFILES:-$(envval COMPOSE_PROFILES)}" | tr ',' '\n' | grep -v -x voice | paste -sd, - || true)"
    export COMPOSE_PROFILES="${COMPOSE_PROFILES:-none}" # not empty: an empty value would fall back to deploy/.env
  fi
  ;;
esac

# 3. database backup before the new version migrates it
if [ "${SKIP_BACKUP:-}" = 1 ]; then
  echo "== SKIP_BACKUP=1: no database backup"
elif [ -z "$($C ps -q db 2>/dev/null)" ]; then
  echo "== the database is not running yet (first start): no backup needed"
else
  dir="${BACKUP_DIR:-$(envval BACKUP_DIR)}"
  dir="${dir:-/var/backups/mathuz}"
  if ! mkdir -p "$dir" 2>/dev/null || [ ! -w "$dir" ]; then dir="$HOME/mathuz-backups" && mkdir -p "$dir"; fi
  dump="$dir/pre-update-$(date +%Y%m%d-%H%M%S).sql.gz"
  echo "== database backup: $dump"
  # complete only with pg_dump's closing line (sh has no pipefail; a full disk also fails here)
  if $C exec -T db pg_dump -U mathuz --no-owner mathuz | gzip > "$dump" &&
    gunzip -c "$dump" | tail -n 5 | grep -q 'PostgreSQL database dump complete'; then
    echo "== database backup ok ($(du -h "$dump" | cut -f1))"
    if [ -f deploy/.last-good ]; then
      grep -v '^backup ' deploy/.last-good > deploy/.last-good.tmp || true
      echo "backup $dump" >> deploy/.last-good.tmp
      mv deploy/.last-good.tmp deploy/.last-good
    fi
    # the nightly backup.sh keeps its own copies; of these only the newest 5 are kept
    # shellcheck disable=SC2012 # file names are our own (no spaces)
    ls -1t "$dir"/pre-update-*.sql.gz 2>/dev/null | tail -n +6 | xargs -r rm -f
  else
    rm -f "$dump"
    fail "the database backup failed (disk full?); update stopped, the site keeps running the previous version"
  fi
fi

# 4. start the new version (migrate runs first; web/worker are only replaced if it succeeds)
rollback() {
  if [ -f deploy/.last-good ] && [ "${NO_AUTO_ROLLBACK:-}" != 1 ]; then
    echo "== going back to the previous version"
    sh deploy/rollback.sh || true
  fi
  fail "$1"
}
echo "== starting the new version"
if ! $C up -d --no-build; then
  $C logs --tail 40 migrate || true
  rollback "the new version did not start (database update failed? see the log above)"
fi
echo "== waiting for the database update (migrate + seed) and the app to start"
healthy=0
for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18; do
  sleep 10
  if health > /dev/null 2>&1; then
    healthy=1
    break
  fi
done
$C ps -a --format '{{.Service}}: {{.Status}}'
echo
if [ "$healthy" != 1 ]; then
  $C logs --tail 40 web || true
  rollback "the new version did not become healthy within 3 minutes (see the log above)"
fi

# old image versions take gigabytes on a small disk; the previous version stays (tag :rollback)
docker image prune -f > /dev/null || true
health && echo && echo "== $(date '+%F %T') UPDATE OK"
