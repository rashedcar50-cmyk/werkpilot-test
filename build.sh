#!/bin/sh
# Rebuilds this test site from a WerkPilot checkout: sh build.sh /path/to/werkpilot
# Only the Supabase project differs: this site talks to WerkPilot-TEST, never to production.
set -e
SRC="$1"; [ -f "$SRC/index.html" ] || { echo "usage: sh build.sh /path/to/werkpilot"; exit 1; }
HERE="$(cd "$(dirname "$0")" && pwd)"
find "$HERE" -mindepth 1 -maxdepth 1 ! -name .git ! -name build.sh ! -name README.md ! -name .nojekyll ! -name supabase-config.test.js -exec rm -rf {} +
( cd "$SRC" && tar cf - --exclude=.git --exclude=.github --exclude=CNAME --exclude=supabase --exclude=tests --exclude=tools \
  --exclude=docs --exclude=reports --exclude='*.zip' --exclude=sitemap.xml --exclude=README.md --exclude=CLAUDE.md \
  --exclude=KEYS.md --exclude=ARCHITECTURE.md --exclude=node_modules --exclude=supabase-schema.sql --exclude=werkpilot.teiltool24.de . ) | ( cd "$HERE" && tar xf - )
cp "$HERE/supabase-config.test.js" "$HERE/supabase-config.js"
printf 'User-agent: *\nDisallow: /\n' > "$HERE/robots.txt"
sed -i 's#<head>#<head>\n<meta name="robots" content="noindex,nofollow">#; s#https://jljzobaggesefsdeslrf.supabase.co#https://stnobhrvehanvmtqirfg.supabase.co#g' "$HERE/index.html"
( cd "$SRC" && git rev-parse HEAD ) > "$HERE/SOURCE_COMMIT"
