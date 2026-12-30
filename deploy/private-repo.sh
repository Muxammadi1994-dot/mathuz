#!/usr/bin/env sh
# Prepares this server for a PRIVATE GitHub repository. Safe to run at any time and as often as needed: the site
# is not touched, nothing is deleted, and the repository address changes only after the new way was tested.
#   cd ~/mathuz && bash deploy/private-repo.sh
# 1st run: makes a read-only key for this server and prints it (add it on GitHub, the address is printed too).
# 2nd run: tests the key, switches `git pull` to it and says READY.
set -eu
cd "$(dirname "$0")/.."
KEY="$HOME/.ssh/mathuz_deploy" # the key deploy/update.sh uses when it exists
KNOWN="$HOME/.ssh/known_hosts"

url="$(git remote get-url origin)"
slug="$(printf '%s' "$url" | sed -e 's#^.*github\.com[:/]##' -e 's#^/##' -e 's#\.git$##')"
case "$slug" in
  */*) ;;
  *)
    echo "The repository address is not on GitHub: $url"
    exit 1
    ;;
esac

mkdir -p "$HOME/.ssh" && chmod 700 "$HOME/.ssh"
if [ ! -f "$KEY" ]; then
  # -N "" : no password, because updates run unattended; the key can only read this one repository
  ssh-keygen -q -t ed25519 -N "" -C "mathuz server (read only)" -f "$KEY"
  echo "== a key for this server was made: $KEY"
fi

# GitHub's published host key (docs.github.com, "GitHub's SSH key fingerprints":
# SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU), so an unattended update never stops at a yes/no question
if ! ssh-keygen -F github.com -f "$KNOWN" >/dev/null 2>&1; then
  echo "github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl" >> "$KNOWN"
fi

ssh_url="git@github.com:$slug.git"
if ! GIT_SSH_COMMAND="ssh -i $KEY -o IdentitiesOnly=yes -o BatchMode=yes" git ls-remote --heads "$ssh_url" >/dev/null 2>&1; then
  echo
  echo "== GitHub does not know this server's key yet. Add it once:"
  echo "   1. open https://github.com/$slug/settings/keys/new"
  echo "   2. Title: server"
  echo "   3. Key: the next line, all of it"
  echo
  cat "$KEY.pub"
  echo
  echo "   4. leave \"Allow write access\" OFF and press \"Add key\""
  echo "   5. run this script again"
  echo "NOT READY: keep the repository public for now."
  exit 1
fi
echo "== code: the key works"
if [ "$url" != "$ssh_url" ]; then
  git remote set-url origin "$ssh_url"
  echo "== code: updates now use the key (was: $url)"
fi

# the images have their own access: they must stay downloadable with this server's docker login
registry="$(sed -n 's/^[[:space:]]*MATHUZ_REGISTRY=//p' deploy/.env 2>/dev/null | tail -n 1 | tr -d "\"'")"
if [ -n "$registry" ]; then
  for image in mathuz-web mathuz-verifier; do
    if ! docker manifest inspect "${registry}${image}:latest" >/dev/null 2>&1; then
      echo "NOT READY: this server cannot download ${registry}${image}."
      echo "Log in again with a GitHub token (classic, only read:packages): docker login ghcr.io"
      exit 1
    fi
  done
  echo "== images: this server can download them"
fi
echo "READY: the repository can be made private now."
