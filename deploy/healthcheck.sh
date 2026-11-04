#!/usr/bin/env sh
# Checks the site every few minutes (cron) and sends a Telegram alert when something breaks or recovers
# (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID in deploy/.env; without them the problem is only written to the log).
# Cron (crontab -e):
#   */5 * * * * cd $HOME/mathuz && sh deploy/healthcheck.sh >> $HOME/mathuz-health.log 2>&1
# Quiet while everything is fine; an unchanged problem is repeated at most once an hour.
cd "$(dirname "$0")/.." || exit 1
envval() { sed -n "s/^[[:space:]]*$1=//p" deploy/.env 2>/dev/null | tail -n 1 | sed -e "s/^[\"']//" -e "s/[\"']\$//"; }
port="${WEB_PORT:-$(envval WEB_PORT)}"
url="${HEALTH_URL:-http://localhost:${port:-3000}/api/health}"
state_file=deploy/.health-state

check() {
  body="$(curl -sS --max-time 15 "$url" 2>&1)"
  code=$?
  body="$(printf '%s' "$body" | head -c 400)"
  if [ "$code" != 0 ]; then
    problem="site does not answer ($url): $body"
  elif printf '%s' "$body" | grep -q '^{"ok":true'; then
    problem=""
  elif printf '%s' "$body" | grep -q '"db":{"ok":true}'; then
    problem="site works, but a part is down: $body"
  else
    problem="site is down: $body"
  fi
  disk="$(df -P / | awk 'NR==2 {gsub("%", "", $5); print $5}')"
  if [ -n "$disk" ] && [ "$disk" -ge 90 ]; then
    problem="${problem:+$problem; }disk is ${disk}% full"
  fi
}

check
# one retry: a restart during an update takes a few seconds
if [ -n "$problem" ]; then
  sleep 30
  check
fi

now="$(date +%s)"
prev_state=ok
prev_time=0
if [ -f "$state_file" ]; then read -r prev_state prev_time < "$state_file" || true; fi

if [ -z "$problem" ]; then
  if [ "$prev_state" != ok ]; then sh deploy/notify.sh "OK again: the site works"; fi
  echo "ok $now" > "$state_file"
  exit 0
fi

if [ "$prev_state" = ok ] || [ $((now - ${prev_time:-0})) -ge 3600 ]; then
  sh deploy/notify.sh "PROBLEM: $problem"
  echo "bad $now" > "$state_file"
else
  echo "$(date '+%F %T') still: $problem"
fi
exit 1
