#!/bin/zsh
set -eu
here=${0:A:h}
case "$here" in
  "$HOME/Library/Mobile Documents"/*|"$HOME/Library/CloudStorage"/*|"$HOME/Library/Application Support/CloudDocs"/*) exit 1 ;;
esac
exec /usr/bin/python3 "$here/manage.py" start
