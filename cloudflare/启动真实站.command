#!/bin/zsh
set -eu
here=${0:A:h}
case "$here" in
  "$HOME/Library/Mobile Documents"/*|"$HOME/Library/CloudStorage"/*|"$HOME/Library/Application Support/CloudDocs"/*) exit 1 ;;
esac
if ! command -v cloudflared >/dev/null && command -v brew >/dev/null; then
  export PATH="$(brew --prefix)/bin:$PATH"
fi
exec python3 "$here/manage.py" start
