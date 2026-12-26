#!/usr/bin/env sh
# Connects online payment: asks for the provider's keys (they are not shown and not logged), writes them to
# deploy/.env and restarts the site. Run it on the server, after a normal deploy/update.sh:
#   cd ~/mathuz && bash deploy/enable-payments.sh payme-test   (Payme's sandbox, with the test key)
#   cd ~/mathuz && bash deploy/enable-payments.sh payme        (real payments)
#   cd ~/mathuz && bash deploy/enable-payments.sh click
#   cd ~/mathuz && bash deploy/enable-payments.sh off          (both off; card transfers stay)
# From another computer use `ssh -t …`. The previous file is kept as deploy/.env.before-payments.
set -eu
cd "$(dirname "$0")/.."
F="${ENV_FILE:-deploy/.env}"
choice="${1:-}"
case "$choice" in payme | payme-test | click | off) ;; *)
  echo "usage: bash deploy/enable-payments.sh payme-test|payme|click|off"
  exit 1
  ;;
esac
[ -f "$F" ] || {
  echo "== no $F"
  exit 1
}
umask 077
tty_off() { [ ! -t 0 ] || stty -echo; }
tty_on() { [ ! -t 0 ] || stty echo; }
trap 'tty_on; rm -f "$F.tmp"' EXIT
trap 'exit 130' INT TERM

getval() { sed -n "s/^[[:space:]]*$1=//p" "$F" | tail -n 1 | sed -e "s/^[\"']//" -e "s/[\"']\$//"; }
# replaces every line of the key by one; single quotes keep $, # and % in keys as they are
setval() {
  grep -v "^[[:space:]]*$1=" "$F" > "$F.tmp" || true
  if [ -n "$2" ]; then printf "%s='%s'\n" "$1" "$2" >> "$F.tmp"; fi
  cat "$F.tmp" > "$F" # keeps the owner and permissions of the file
  rm -f "$F.tmp"
}
# ask VARIABLE "text" [secret]
ask() {
  printf '%s: ' "$2"
  [ "${3:-}" != secret ] || tty_off
  IFS= read -r answer || answer=''
  if [ "${3:-}" = secret ]; then
    tty_on
    echo
  fi
  answer="$(printf '%s' "$answer" | tr -d ' \r\t')"
  case "$answer" in
    '' | *\'* | *\\*)
      echo "== empty or not a valid value. Nothing changed."
      exit 1
      ;;
  esac
  eval "$1=\$answer"
}

case "$choice" in
  payme | payme-test)
    ask id "Payme: cash desk (merchant) ID"
    if [ "$choice" = payme-test ]; then ask key "Payme: TEST key (hidden)" secret; else ask key "Payme: key (hidden)" secret; fi
    ;;
  click)
    ask service "Click: service_id"
    ask id "Click: merchant_id"
    ask key "Click: secret key (hidden)" secret
    ;;
esac

cp -p "$F" "$F.before-payments"
case "$choice" in
  payme | payme-test)
    setval PAYME_MERCHANT_ID "$id"
    setval PAYME_KEY "$key"
    if [ "$choice" = payme-test ]; then setval PAYME_TEST true; else setval PAYME_TEST ''; fi
    ;;
  click)
    setval CLICK_SERVICE_ID "$service"
    setval CLICK_MERCHANT_ID "$id"
    setval CLICK_SECRET_KEY "$key"
    ;;
  off)
    for k in PAYME_MERCHANT_ID PAYME_KEY PAYME_TEST CLICK_SERVICE_ID CLICK_MERCHANT_ID CLICK_SECRET_KEY; do setval "$k" ''; done
    ;;
esac
# SKIP_START=1: only the settings (tests)
[ "${SKIP_START:-}" = 1 ] || docker compose -f deploy/docker-compose.yml --env-file "$F" up -d --no-build --no-deps web worker

if [ "$choice" = off ]; then
  echo "== online payment is off"
  exit 0
fi
url="$(getval NEXT_PUBLIC_APP_URL)"
echo "== PAYMENTS OK: $choice is on"
echo "   Address for the provider's account: ${url%/}/api/payments/${choice%-test}"
