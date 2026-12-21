#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../frontend"
case "${1:-}" in
  demo) target=dist-demo; script=build:demo; export VITE_API_MODE=mock ;;
  live) target=dist; script=build; export VITE_API_MODE=live VITE_API_BASE_URL=/api/v1 ;;
  *) echo "Usage: bash cloudflare/build.sh demo|live" >&2; exit 2 ;;
esac
npm ci --no-audit --no-fund
npm test
npm run "$script"
# Cloudflare serves the console routes directly. Never turn missing assets or APIs into HTML.
rm -f "$target/404.html"
if [[ "$target" == dist-demo ]]; then
  printf '%s\n' '/ /index.html 200' '/console /index.html 200' '/console/* /index.html 200' > "$target/_redirects"
  for bundle in graph trace review evidence; do
    test -s "$(echo "$target"/assets/"$bundle".json-*.gz)"
  done
else
  if compgen -G "$target/assets/*.gz" >/dev/null || compgen -G "$target/assets/mock-*.js" >/dev/null; then
    echo "Refusing to deploy demo data to the live app" >&2; exit 1
  fi
fi
cat > "$target/_headers" <<'HEADERS'
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: same-origin
  X-Frame-Options: DENY
/assets/*
  Cache-Control: public, max-age=31536000, immutable
HEADERS
