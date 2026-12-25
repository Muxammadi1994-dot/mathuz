#!/usr/bin/env sh
# Switches on the Uzbek voice (Gapiring, on this server's CPU): settings in deploy/.env, image, start. Run once,
# after a normal deploy/update.sh:
#   cd ~/mathuz && bash deploy/enable-voice.sh        (male voice: bash deploy/enable-voice.sh m1)
# Off again: bash deploy/enable-voice.sh off
# Only the voice settings change; the previous file is kept as deploy/.env.before-voice.
set -eu
cd "$(dirname "$0")/.."
F="${ENV_FILE:-deploy/.env}"
choice="${1:-f1}"
case "$choice" in f1 | m1 | off) ;; *)
  echo "usage: bash deploy/enable-voice.sh [f1|m1|off]"
  exit 1
  ;;
esac
[ -f "$F" ] || {
  echo "== no $F"
  exit 1
}
getval() { sed -n "s/^[[:space:]]*$1=//p" "$F" | tail -n 1 | sed -e "s/^[\"']//" -e "s/[\"']\$//"; }
# replaces every line of the key by one (values here have no special characters)
setval() {
  grep -v "^[[:space:]]*$1=" "$F" > "$F.tmp" || true
  echo "$1=$2" >> "$F.tmp"
  cat "$F.tmp" > "$F" # keeps the owner and permissions of the file
  rm -f "$F.tmp"
}
C="docker compose -f deploy/docker-compose.yml --env-file $F"
start() { # SKIP_START=1: only the settings (tests)
  [ "${SKIP_START:-}" = 1 ] || $C "$@"
}
umask 077
cp -p "$F" "$F.before-voice"

# other profiles (caddy, gpu) stay
others="$(getval COMPOSE_PROFILES | tr ',' '\n' | grep -v -x -e voice -e '' | paste -sd, - || true)"
if [ "$choice" = off ]; then
  setval COMPOSE_PROFILES "$others"
  setval TTS_PROVIDER web
  start --profile voice rm -sf voice || true
  start up -d --no-build --no-deps web worker
  echo "== the voice is off (lessons are read by the browser)"
  exit 0
fi

free_mb=$(awk '/MemAvailable/ {print int($2/1024)}' /proc/meminfo 2> /dev/null || echo 0)
echo "== free memory: ${free_mb} MB (the voice takes about 300 MB)"
if [ "${free_mb:-0}" -lt 600 ] && [ "${FORCE:-}" != 1 ]; then
  echo "== too little free memory: the voice could slow down this server and the other sites on it. Nothing changed."
  echo "   FORCE=1 overrides."
  exit 1
fi
setval COMPOSE_PROFILES "${others:+$others,}voice"
setval TTS_PROVIDER local
setval LOCAL_TTS_LANGS uz
setval LOCAL_TTS_VOICE "$choice"
[ -n "$(getval LOCAL_TTS_TOKEN)" ] || setval LOCAL_TTS_TOKEN "$(openssl rand -hex 24)"
echo "== downloading the voice (about 215 MB)"
if ! start pull --quiet voice && ! start pull --quiet voice; then
  cp -p "$F.before-voice" "$F"
  echo "== could not download the voice image (mathuz-tts). Nothing changed; try again later."
  exit 1
fi
start up -d --no-build --no-deps voice web worker
echo "== the Uzbek voice ($choice) is on"
