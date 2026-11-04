#!/usr/bin/env sh
# Sends an alert to Telegram when TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are set in deploy/.env;
# otherwise (or when Telegram cannot be reached) only prints it. Never fails the calling script.
#   sh deploy/notify.sh "text"
cd "$(dirname "$0")/.." || exit 1
envval() { sed -n "s/^[[:space:]]*$1=//p" deploy/.env 2>/dev/null | tail -n 1 | sed -e "s/^[\"']//" -e "s/[\"']\$//"; }
msg="[OnlineMath $(hostname)] $*"
echo "$(date '+%F %T') $msg"
token="${TELEGRAM_BOT_TOKEN:-$(envval TELEGRAM_BOT_TOKEN)}"
chat="${TELEGRAM_CHAT_ID:-$(envval TELEGRAM_CHAT_ID)}"
if [ -n "$token" ] && [ -n "$chat" ]; then
  curl -fsS --max-time 20 -o /dev/null "https://api.telegram.org/bot$token/sendMessage" \
    --data-urlencode "chat_id=$chat" --data-urlencode "text=$msg" ||
    echo "$(date '+%F %T') (could not send the Telegram message)"
fi
exit 0
