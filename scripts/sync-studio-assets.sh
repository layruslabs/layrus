#!/usr/bin/env bash
# Copy the self-contained brand assets into the web app's private studio folder.
# Run this after rebuilding the brand assets, then commit the copies:
#   pnpm sync:studio
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
source_dir="$(cd "$root/../brand/standalone" && pwd)"
dest_dir="$root/private/brand-assets"

if [ ! -d "$source_dir" ]; then
  echo "Brand assets not found at $source_dir" >&2
  exit 1
fi

mkdir -p "$dest_dir"
cp -f "$source_dir"/*.html "$dest_dir"/
echo "Synced $(find "$source_dir" -maxdepth 1 -name '*.html' | wc -l) assets into $dest_dir"
