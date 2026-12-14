#!/usr/bin/env bash
# Uploads the built site (out/) to S3 and clears CloudFront's cache. The
# hosting is in the barrister-booster repo, infra/site.
# Usage: BUCKET=… DISTRIBUTION_ID=… scripts/deploy-aws.sh
set -euo pipefail
: "${BUCKET:?}" "${DISTRIBUTION_ID:?}"
out="$(cd "$(dirname "$0")/.." && pwd)/out"
# --delete below would empty the live site if the build were missing.
[[ -f "$out/index.html" && -f "$out/404.html" && -d "$out/_next/static" ]] || { echo "No build in $out. Run npm run build first." >&2; exit 1; }

# Hashed files first, and never deleted, so a page that's already open still
# finds its own.
aws s3 cp "$out/_next/static" "s3://$BUCKET/_next/static" --recursive --only-show-errors \
  --cache-control "public, max-age=31536000, immutable"
# CNAME is for GitHub Pages only.
aws s3 sync "$out" "s3://$BUCKET" --delete --only-show-errors \
  --exclude "_next/static/*" --exclude CNAME --cache-control "no-cache"
aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*" \
  --query Invalidation.Status --output text
