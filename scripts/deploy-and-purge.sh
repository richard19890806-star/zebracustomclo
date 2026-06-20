#!/bin/bash
# Deploy script: build + restart + purge Cloudflare cache

set -e

echo "=== 1. Stop PM2 ==="
pm2 stop zebracustomclo || true

echo "=== 2. Build Next.js ==="
cd /var/www/zebracustomclo
npm run build

echo "=== 3. Clear Next.js cache ==="
rm -rf .next/cache

echo "=== 4. Restart PM2 ==="
pm2 start zebracustomclo || pm2 restart zebracustomclo
sleep 3

echo "=== 5. Verify server is up ==="
curl -s -o /dev/null -w "HTTP %{http_code}\n" http://localhost:3000

echo "=== 6. Purge Cloudflare cache ==="
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
if [ -f "${SCRIPT_DIR}/.cloudflare.env" ]; then
  source "${SCRIPT_DIR}/.cloudflare.env"
  if [ -n "$CF_ZONE_ID" ] && [ -n "$CF_API_TOKEN" ]; then
    curl -s -X POST "https://api.cloudflare.com/client/v4/zones/${CF_ZONE_ID}/purge_cache" \
      -H "Authorization: Bearer ${CF_API_TOKEN}" \
      -H "Content-Type: application/json" \
      -d '{"purge_everything":true}' | grep -o '"success":[^,]*'
  else
    echo "WARNING: Missing CF_ZONE_ID or CF_API_TOKEN in .cloudflare.env"
  fi
else
  echo "WARNING: .cloudflare.env not found, skipping cache purge"
fi

echo "=== Done! ==="
